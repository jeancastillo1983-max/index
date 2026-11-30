/* ==========================================================================
   Module 4 — Inspecciona, etiqueta, capacita y para el trabajo (15 min · Storyline + Rise)
   Spanish edition of ladders-stairways/content/m4.js (v2, competent person level). Same ids, structure and citations.
   Voice: Tasha (newly designated competent person), first person, peer to peer ("tú").
   Facts: docs/ladders-stairways/BUILD-SPEC.md §7 (1926.1053(a)(18)–(24), (b)(15)–(18), 1926.1060, 1926.501(b)(4)).
   ========================================================================== */
COURSE.addModule({
  id: 'm4', num: 4, title: 'Inspecciona, etiqueta, capacita y para el trabajo', minutes: 15,
  build: 'Storyline + Rise',
  tagline: 'Tu inspección, tu etiqueta, tu registro de capacitación, tu decisión de parar.',
  hero: 'img_m4_hero',
  objectives: [
    'Como persona competente, inspeccionar las escaleras portátiles periódicamente y después de cualquier suceso que pueda afectar su uso seguro, y decidir: en servicio, o con la etiqueta "No usar" y retirada hasta que se repare a su diseño original.',
    'Revisar una escalera de gato contra la regla de los 24 pies de subida y proteger una escotilla de techo abierta.',
    'Dar la capacitación de escaleras de mano y escaleras fijas a la cuadrilla, como persona competente, en los cinco temas de 1926.1060, llevar el registro y volver a capacitar cuando haga falta.',
    'Usar tu autoridad para parar o corregir un acceso inseguro, incluso el de la cuadrilla de un subcontratista, cuando el programa aprieta.'
  ],
  citations: ['29 CFR 1926.32(f)', '29 CFR 1926.1053(b)(15)', '29 CFR 1926.1053(b)(16)–(18)', '29 CFR 1926.1053(a)(8)', '29 CFR 1926.1053(a)(12)', '29 CFR 1926.1053(a)(18)–(19)', '29 CFR 1926.1053(a)(24)',
              '29 CFR 1926.501(b)(4)', '29 CFR 1926.1060(a)–(b)', 'ANSI A14 duty ratings'],
  jobAids: [
    { title: 'Lista de inspección de escaleras de la persona competente + registro de etiquetado', file: 'jobaids/ladder-pre-use-inspection.html', pdf: 'jobaids/pdf/ladder-pre-use-inspection.pdf',
      desc: 'Tu inspección periódica y después de un suceso: cuándo retirar escaleras de tijera y de extensión, los cuatro pasos para etiquetar, una etiqueta "No usar" y el registro de inspección y etiquetado.' },
    { title: 'Registro de capacitación de la cuadrilla + charla de 10 minutos', file: 'jobaids/ladder-talk-training-record.html', pdf: 'jobaids/pdf/ladder-talk-training-record.pdf',
      desc: 'La charla que das como persona competente, con los cinco temas de 1926.1060, más el registro de capacitación y cuándo volver a capacitar.' },
    { title: 'Firma de la verificación en campo', file: 'jobaids/field-verification-signoff.html', pdf: 'jobaids/pdf/field-verification-signoff.pdf',
      desc: 'Las siete tareas de persona competente que tu gerente de seguridad observa en la obra antes de que te designen.' }
  ],

  lessons: [
    /* ------------------------------------------------------------------ */
    { id: 'm4-l1', title: 'Decide primero: tu inspección periódica', minutes: 6, blocks: [
      { type: 'hero', kicker: 'Módulo 4 · Inspecciona, etiqueta, capacita, para el trabajo', title: 'Tu inspección, tu decisión',
        text: 'Viernes, 6:50 a. m. Diez escaleras en el rack del nivel 1, y yo soy la persona competente que firma el registro. Sepáralas tú.',
        media: 'img_m4_hero',
        narration: 'Módulo cuatro. Viernes, diez para las siete. Mi inspección periódica del rack de escaleras en el vestíbulo del nivel 1. Diez escaleras, y las cuadrillas las recogen a las siete. Yo soy la persona competente, así que lo que yo firme, eso suben. Sepáralas tú primero.',
        sb: { visual: 'Foto de banner: escaleras en un rack de obra, o un trabajador inspeccionando una escalera (con EPP).', search: 'construction ladder inspection worker', build: 'Bloque de banner de Rise.' } },

      { type: 'sort', id: 'm4-sort-rack', title: 'Tu inspección periódica: ¿en servicio o con etiqueta?',
        prompt: 'Tú eres la persona competente. Toca cada escalera y luego toca tu decisión. Dos minutos, igual que yo.',
        buckets: [
          { id: 'in', label: 'En servicio', hint: 'Segura para subir hoy' },
          { id: 'out', label: 'Etiquetar y retirar', hint: '"No usar", fuera del rack' }
        ],
        items: [
          { text: 'Escalera de tijera de fibra de vidrio de 8 pies: etiqueta Tipo IA legible, los separadores traban, zapatas puestas', art: 'assets/art/equip-ladder-good.svg', bucket: 'in',
            fb: 'Lista para usarse. Etiqueta legible, clasificación adecuada para el trabajo, separadores que traban. Así se ve una escalera en servicio.' },
          { text: 'Escalera de extensión de 24 pies: un peldaño rajado de lado a lado cerca del larguero', art: 'assets/art/equip-ladder-broken-rung.svg', bucket: 'out',
            fb: 'Un peldaño roto es un defecto estructural. Ponle la etiqueta "No usar" y retírala ya. 1926.1053(b)(16).' },
          { text: 'Escalera de tijera de 6 pies: larguero delantero rajado a lo largo de la fibra', art: 'assets/art/equip-ladder-split-rail.svg', bucket: 'out',
            fb: 'El larguero rajado aparece con nombre en la regla. Etiquétala y retírala. La cinta no le devuelve el diseño. 1926.1053(b)(16).' },
          { text: 'Escalera de extensión de 20 pies: le falta una zapata giratoria, el larguero queda pelón', art: 'assets/art/equip-ladder-missing-foot.svg', bucket: 'out',
            fb: 'Una zapata que falta es una pieza defectuosa: la escalera se resbala en la losa. Etiquétala hasta que le pongan la pieza del fabricante.' },
          { text: 'Escalera de extensión de 16 pies: larguero doblado porque le pasaron por encima', art: 'assets/art/equip-ladder-bent-rail.svg', bucket: 'out',
            fb: 'Un larguero doblado no aguanta la carga de su clasificación. No lo enderezes. Etiquétala y retírala.' },
          { text: 'Escalera de tijera de 6 pies: remache del separador flojo, no traba abierta', art: 'assets/art/equip-step-loose-spreader.svg', bucket: 'out',
            fb: 'Una escalera de tijera necesita un separador o seguro que funcione. Si no traba, se cierra. 1926.1053(a)(8).' },
          { text: 'Escalera de tijera de 10 pies: la etiqueta de carga se borró, nadie sabe la clasificación', art: 'assets/art/equip-ladder-no-label.svg', bucket: 'out',
            fb: 'Sin etiqueta, no hay clasificación. No puedes probar que aguanta al trabajador más sus herramientas. Etiquétala; pide una etiqueta de reemplazo al fabricante.' },
          { text: 'Escalera de madera pintada de azul sólido, los dos largueros', art: 'assets/art/equip-ladder-paint.svg', bucket: 'out',
            fb: 'La pintura opaca esconde grietas y madera podrida. A las de madera solo se les ponen etiquetas en una cara. Etiquétala. 1926.1053(a)(12).' },
          { text: 'Escalera de tijera de 8 pies: pasta de tablaroca pegada en tres peldaños, por lo demás en buen estado', art: 'assets/art/equip-ladder-mud.svg', bucket: 'in',
            fb: 'Esta es la trampa. La pasta es un peligro de resbalón, no un defecto. Ráspala y vuelve a servicio. 1926.1053(b)(2).' },
          { text: 'Escalera de extensión de aluminio: uniones de los peldaños blancas y picadas por la corrosión', art: 'assets/art/equip-ladder-corroded.svg', bucket: 'out',
            fb: 'Las piezas corroídas están en la lista de defectos. Las uniones picadas fallan con carga. Etiquétala. 1926.1053(b)(16).' }
        ],
        narration: 'Tú eres la persona competente haciendo la inspección periódica. Toca cada escalera y luego toca tu decisión. En servicio, o etiquetar y retirar. Dos minutos, igual que yo.',
        sb: { visual: 'Diez ilustraciones de escaleras (assets/art/equip-*.svg, 400×300) como tarjetas; dos destinos con estilo de rack y de bote de etiquetas rojas.', search: 'ladder inspection damaged rung', build: 'Storyline arrastrar y soltar: 10 elementos, 2 destinos (En servicio / Etiquetar y retirar); capa de retroalimentación por elemento con cita. Alternativa en Rise: actividad de clasificación.' } },

      { type: 'callout', variant: 'note', title: 'La que engañó a casi todos',
        body: 'La pasta en los peldaños. Se ve peor que todas y es la única fea que regresa al rack, después de rasparla. La pintada se ve mejor que todas y es la que esconde grietas.',
        narration: 'La que engañó a casi todos: la de la pasta. Se ve peor que todas y es la única fea que regresa al rack, después de rasparla. La escalera de madera pintada se ve mejor que todas, y es la que esconde las grietas.' },

      { type: 'dialogue', title: 'Ray y el larguero rajado',
        lines: [
          { speaker: 'ray', text: 'No la etiquetes. Envuélvele el larguero con cinta gris y aguanta el resto de la obra.' },
          { speaker: 'tasha', text: 'La cinta no le devuelve la fuerza. Nomás le esconde la grieta al que sigue.' },
          { speaker: 'ray', text: 'Esa escalera de tijera es más vieja que Dee. Nunca me ha fallado.' },
          { speaker: 'tasha', text: 'Entonces ya cumplió. Le pongo la etiqueta, va a la camioneta, y tú sacas la nueva del tráiler.' }
        ],
        narration: 'No la etiquetes. Envuélvele el larguero con cinta gris y aguanta el resto de la obra. La cinta no le devuelve la fuerza. Nomás le esconde la grieta al que sigue. Esa escalera de tijera es más vieja que Dee. Nunca me ha fallado. Entonces ya cumplió. Le pongo la etiqueta, va a la camioneta, y tú sacas la nueva del tráiler.',
        sb: { visual: 'Avatares de Ray y Tasha junto al rack de escaleras; globos de diálogo.', search: 'older construction foreman; female construction worker', build: 'Diapositiva de diálogo en Storyline, clic para avanzar.' } },

      { type: 'process', title: 'Etiquetar y retirar: cuatro pasos, ahorita',
        steps: [
          { title: '1. Márcala', body: 'Ponle la etiqueta "No usar" o márcala para que cualquiera vea que está defectuosa. En el minuto que la encuentras, no a la hora del receso.' },
          { title: '2. Retírala', body: 'Fuera del rack, fuera del piso, fuera del alcance. Una escalera etiquetada recargada junto a la puerta termina prestada.' },
          { title: '3. Avísale a la persona competente', body: 'La persona competente la anota y decide: reparar o destruir. Las cuadrillas necesitan una de reemplazo antes de las 7:00.' },
          { title: '4. Repárala bien o destrúyela', body: 'Una reparación tiene que devolverle su diseño original. Si las piezas del fabricante no lo logran, córtala para que nunca regrese.' }
        ],
        narration: 'Etiquetar y retirar son cuatro pasos, y se hacen ahorita. Márcala. Retírala fuera del alcance. Avísale a la persona competente. Luego repárala a su diseño original con piezas del fabricante, o destrúyela para que nunca se cuele de vuelta al rack.',
        sb: { visual: 'Cuatro tarjetas de pasos; gráfico de etiqueta roja "NO USAR" en el paso 1.', search: 'do not use tag ladder', build: 'Bloque de proceso de Rise, 4 pasos.' } },

      { type: 'callout', variant: 'receipt', title: 'El comprobante', cite: '1926.1053(b)(16); (b)(18)',
        body: 'Las escaleras portátiles con defectos estructurales (peldaños rotos o que faltan, largueros rotos o rajados, piezas corroídas o defectuosas) se marcan o etiquetan "No usar" de inmediato y se retiran hasta repararlas. La reparación devuelve el diseño original.',
        narration: 'Las escaleras portátiles con defectos estructurales se etiquetan o marcan de inmediato y se retiran hasta que se reparen. Y la reparación tiene que devolverles su diseño original.' },

      { type: 'mcq', id: 'm4-mcq-occurrence',
        question: '10:20 a. m. Nate te habla por radio: una plataforma de tijera se echó en reversa contra la escalera de extensión de 24 pies del entrepiso. "Se ve bien. Mi muchacho ya se va a subir otra vez." ¿Cuál es tu decisión?',
        options: [
          { text: 'Paras la subida. Tú la inspeccionas ahorita, antes de que alguien la use, y anotas lo que encuentres', correct: true, fb: 'Correcto. Un golpe es exactamente el tipo de suceso que activa tu inspección. "Se ve bien" desde el otro lado del piso no es una inspección.' },
          { text: 'Está bien si el trabajador de Nate la revisa él mismo primero', correct: false, fb: 'Que el usuario la revise está bien, pero después de un suceso la inspecciona la persona competente.' },
          { text: 'Que terminen hoy; está en la lista de inspección del viernes', correct: false, fb: 'La regla dice periódicamente y después de cualquier suceso. El viernes es demasiado tarde para una escalera que acaba de golpear una plataforma.' }
        ],
        explain: 'Una persona competente inspecciona las escaleras en busca de defectos visibles periódicamente y después de cualquier suceso que pueda afectar su uso seguro. El golpe de un vehículo es ese suceso.',
        cite: '1926.1053(b)(15)',
        narration: 'Diez y veinte. Nate te habla por radio. Una plataforma de tijera se echó en reversa contra la escalera de extensión del entrepiso. Dice que se ve bien y que su trabajador ya se va a subir otra vez. ¿Cuál es tu decisión?',
        sb: { visual: 'Gráfico de llamada por radio con el avatar de Nate; escalera en el entrepiso con la plataforma al fondo.', build: 'Storyline: una sola opción, capas de retroalimentación por opción con cita.' } },

      { type: 'checkreview', id: 'm4-log-review', title: 'Encuentra lo que se le pasó al registro del mes pasado',
        intro: 'Este es el registro de escaleras de Riverside de la última inspección periódica. Tres entradas tienen un problema. Toca cada fila que tú no firmarías.',
        columns: ['Fecha', 'Escalera / ID', 'Inspeccionó', 'Resultado', 'Notas'],
        rows: [
          { cells: ['10/30/2026', 'Tijera S-04, 8 pies, Tipo IA', 'Tasha (PC)', 'Pasa', 'Separadores traban, zapatas bien'] },
          { cells: ['10/30/2026', 'Ext. E-02, 24 pies', 'Tasha (PC)', 'Pasa', 'Grieta chica en el 6.º peldaño, vigilar'],
            error: { text: 'Un peldaño rajado es un defecto estructural. "Vigilar" quiere decir que alguien la sube mañana. Etiquétala y retírala.', cite: '1926.1053(b)(16)' } },
          { cells: ['10/30/2026', 'Tijera S-09, 6 pies', 'Tasha (PC)', 'Retirada', 'Larguero rajado; etiquetada, destruida'] },
          { cells: ['10/30/2026', 'Ext. E-05, 20 pies, aluminio', 'Tasha (PC)', 'Pasa', 'Asignada a electricidad, tableros del nivel 4'],
            error: { text: 'Escalera buena, trabajo equivocado. Cerca de partes energizadas expuestas, los largueros tienen que ser no conductores. Cámbiala por una de fibra de vidrio.', cite: '1926.1053(b)(12)' } },
          { cells: ['10/30/2026', 'Tijera S-11, 10 pies', 'Tasha (PC)', 'Pasa', 'De vuelta en servicio después de que la atropelló la plataforma de tijera'],
            error: { text: 'Después de algo así, la persona competente la inspecciona antes de que regrese. Un "Pasa" sin hallazgos anotados no demuestra que se revisó.', cite: '1926.1053(b)(15)' } },
          { cells: ['10/30/2026', 'Tijera S-12, 6 pies', 'Tasha (PC)', 'Pasa', 'Se limpió la pasta de los peldaños'] }
        ],
        findCount: 3,
        narration: 'Este es el registro de escaleras de Riverside de la última inspección periódica. Tres entradas tienen un problema. Toca cada fila que tú no firmarías.',
        sb: { visual: 'Tabla estilo tabla con clip; las filas marcadas llevan una marca roja al margen.', build: 'Storyline: cada fila es un botón con estado Seleccionado; Enviar compara con las 3 filas con error; la capa de retroalimentación lista cada omisión con su razón y cita.' } },

      { type: 'callout', variant: 'tip', title: 'Tu inspección, por escrito',
        body: 'Los trabajadores revisan su escalera antes de subir. Tú inspeccionas periódicamente y después de cualquier cosa que la pueda afectar: una caída, un golpe de un vehículo, que se caiga de la camioneta. Anota cada escalera, cada hallazgo, cada etiqueta. Si no está por escrito, no puedes demostrar que pasó.',
        cite: '1926.1053(b)(15)',
        narration: 'Esta te toca a ti. Los trabajadores revisan su escalera antes de subir. Además, tú inspeccionas periódicamente, y después de cualquier cosa que pueda dañar la escalera: una caída, una plataforma que se le estrella, que se caiga de la camioneta. Anota cada escalera, cada hallazgo, cada etiqueta. Si no está por escrito, no puedes demostrar que pasó.' },

      { type: 'video', media: 'vid_m4', caption: 'De CPWR, el Centro de Investigación y Capacitación en Construcción (video en inglés).',
        watchFor: 'Pon atención a cuáles problemas de escaleras aparecen más en las caídas en construcción. La mayoría los detecta una revisión de 60 segundos.',
        narration: `Este es de CPWR, el centro de investigación de la construcción. Está en inglés. Pon atención a cuáles problemas de escaleras se repiten en las caídas en construcción. La mayoría los detecta una revisión de sesenta segundos.`,
        sb: { visual: 'Video de YouTube incrustado con póster de tarjeta de título de la marca.', search: 'n/a (web video)', build: 'Rise: Multimedia > Embed (YouTube). Storyline: Web Object.' } },
      { type: 'continue', label: 'Sube a la escotilla del techo' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm4-l2', title: 'La escalera de gato a la escotilla del techo', minutes: 2, blocks: [
      { type: 'quote', speaker: 'marco', mood: 'calm',
        text: 'El inspector del techo viene a las diez. La única forma de subir es la escalera de gato a la escotilla. Tú eres la persona competente: ¿necesito una jaula, o estamos bien?',
        narration: 'El inspector del techo viene a las diez. La única forma de subir es la escalera de gato a la escotilla. Tú eres la persona competente. ¿Necesito una jaula, o estamos bien?' },

      { type: 'labeled', src: 'assets/art/m4-roof-hatch.svg',
        alt: 'Vista en corte: una escalera de gato de acero desde el piso del nivel 4, unos 12 pies hasta una escotilla de techo abierta, con un barandal de escotilla en el techo y largueros que sobresalen por encima del nivel del techo.',
        markers: [
          { x: 50, y: 70, title: 'La subida: unos 12 pies', body: 'Menos de 24 pies de subida, y la parte de arriba no está a más de 24 pies sobre un nivel más bajo. Aquí no se exige jaula, pozo, dispositivo de seguridad ni SRL.' },
          { x: 50, y: 18, title: 'Largueros 42 pulgadas sobre el techo', body: 'Los largueros sobresalen 42 pulgadas arriba del nivel de acceso para que tengas de dónde agarrarte al subir y bajar. <cite>1926.1053(a)(24)</cite>' },
          { x: 75, y: 22, title: 'La escotilla abierta es un hueco', body: 'Abierta, es un hueco en el techo. Ponle un barandal de escotilla con puerta de cierre automático, o ciérrala en cuanto pases. <cite>1926.501(b)(4)</cite>' },
          { x: 30, y: 88, title: 'Despejado abajo', body: 'Mantén despejada el área al pie. Nadie guarda tubería conduit debajo de la escalera del techo. <cite>1926.1053(b)(9)</cite>' }
        ],
        caption: 'Toca cada marcador.',
        narration: 'Recorre la escalera del techo. Unos doce pies de subida. Largueros que sobresalen arriba del techo. Y la escotilla, que es la parte que a todos se les olvida.',
        sb: { visual: 'assets/art/m4-roof-hatch.svg con 4 marcadores.', search: 'fixed ladder roof hatch', build: 'Gráfico con etiquetas de Rise, 4 marcadores.' } },

      { type: 'callout', variant: 'receipt', title: 'La regla de los 24 pies', cite: '1926.1053(a)(18)–(19)',
        body: 'Cuando la subida total de una escalera de gato es de 24 pies o más, necesita un dispositivo de seguridad para escaleras, o una SRL con plataformas de descanso por lo menos cada 150 pies, o una jaula o pozo con tramos de no más de 50 pies. Las subidas más cortas cuya parte de arriba está a más de 24 pies sobre un nivel más bajo también necesitan protección.',
        narration: 'Esta es la regla. Cuando la subida de una escalera de gato es de veinticuatro pies o más, lleva un dispositivo de seguridad para escaleras, o una línea de vida autorretráctil con plataformas de descanso, o una jaula o pozo con tramos de no más de cincuenta pies. Y fíjate en la segunda parte: una subida corta cuya parte de arriba queda a más de veinticuatro pies sobre un nivel más bajo también necesita protección.' },

      { type: 'mcq', id: 'm4-mcq-hatch',
        question: 'La subida de la escalera del techo es de unos 12 pies. Marco y el inspector suben a las 10:00. ¿Qué le dices a Marco, y qué revisas antes de que suban?',
        options: [
          { text: 'Instalar una jaula en la escalera antes de que alguien la use', correct: false, fb: 'Una subida de 12 pies no activa la regla de los 24 pies. El riesgo más grande está arriba.' },
          { text: 'Que la escotilla abierta esté protegida con barandal y puerta, o que la cierren detrás de ellos', correct: true, fb: 'Correcto. Una escotilla abierta es un hueco en el techo. Protégela o ciérrala. 1926.501(b)(4).' },
          { text: 'Nada: las escaleras de gato las inspecciona el dueño del edificio', correct: false, fb: 'Durante la construcción, la escalera y la escotilla son nuestras. Revisa las dos.' }
        ],
        explain: 'La regla de los 24 pies para escaleras de gato no se activa a los 12 pies. La escotilla de techo abierta sigue siendo un hueco que necesita barandal o cubierta.',
        cite: '1926.1053(a)(19); 1926.501(b)(4)',
        narration: 'Subida de doce pies. El inspector y Marco suben a las diez. ¿Qué es lo primero que revisas?' },

      { type: 'continue', label: 'Capacita a la cuadrilla' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm4-l3', title: 'Capacita a la cuadrilla y lleva el registro', minutes: 4, blocks: [
      { type: 'text', heading: 'Quien capacita tiene que ser una persona competente. Ese eres tú.',
        body: ['Todos los que usan escaleras de mano y escaleras fijas reciben capacitación, y la Subparte X dice que quien capacita es una persona competente. No el video de seguridad, no la oficina del subcontratista.',
               'Tú la das, tú los ves hacerlo y tú llevas el registro: nombre, fecha, temas cubiertos, lo que observaste y tu firma.'],
        cite: '1926.1060(a)(1)',
        narration: 'Esta parte es tuya. Todos los que usan escaleras de mano y escaleras fijas en esta obra reciben capacitación, y la regla dice que quien capacita es una persona competente. No un video, no la oficina del subcontratista. Tú la das, tú los ves hacerlo y tú llevas el registro. Nombre, fecha, los temas, lo que los viste hacer, y tu firma.' },

      { type: 'accordion', title: 'Los cinco temas, en palabras sencillas',
        items: [
          { title: '1. Los peligros de caída de aquí', body: 'Nuestras escaleras fijas, nuestras escaleras de mano, nuestras aberturas: las bandejas de la escalera 2, el entrepiso, la escotilla del techo. Nada genérico.' },
          { title: '2. La protección contra caídas que usamos', body: 'Cómo se ponen, se mantienen y se quitan las barandas de escalera, los barandales de los descansos y el barandal de la escotilla, y quién lo hace.' },
          { title: '3. Armar, usar, colocar, cargar', body: 'Escoger la escalera, 1:4, 3 pies por encima, asegurada, apoyo parejo, de frente, siempre una mano, nada que te quite el equilibrio.' },
          { title: '4. Clasificación de carga', body: 'La clasificación de carga cubre al trabajador, el EPP, las herramientas y el material. Política de Upchurch: Tipo I o mejor en nuestras obras; Tipo IA para quien cargue material.' },
          { title: '5. Las reglas mismas', body: 'Subparte X: lo que dice la norma, y que es lo mínimo, no la meta.' }
        ],
        cite: '1926.1060(a)(1)(i)–(v)',
        narration: 'Cinco temas. Los peligros de caída de esta obra. La protección contra caídas que usamos y cómo se pone y se quita. Cómo escoger, colocar, usar y cargar una escalera. La clasificación de carga. Y la norma misma.',
        sb: { build: 'Acordeón de Rise, 5 filas.' } },

      { type: 'scenario', id: 'm4-crewtalk', title: 'La charla con la cuadrilla: 6:40 a. m., vestíbulo del nivel 1', scored: true,
        intro: 'Tú eres la persona competente y estás capacitando a Dee y a Jules, la persona que Nate acaba de contratar. Ray está junto al café. Toma las decisiones.',
        start: 'c1',
        narration: 'Seis cuarenta de la mañana. Tú eres la persona competente y estás capacitando a Dee y a Jules, la persona que Nate acaba de contratar, en escaleras de mano y escaleras fijas. Ray está junto al café, escuchando. Toma las decisiones.',
        sb: { visual: 'Fondo: assets/art/m4-talk.svg (Tasha y la cuadrilla en el rack de escaleras). Avatares según quién habla en cada nodo.', search: 'toolbox talk construction crew ladder', build: 'Storyline: 4 diapositivas de decisión + 3 de final. Variable numérica TalkScore (+ puntos de cada opción). La diapositiva de repaso lista cada decisión con puntos, área y cita.' },
        nodes: {
          c1: { speaker: 'ray', art: 'assets/art/m4-talk.svg',
            text: '"Tasha, ya saben subir una escalera. Firma la hoja y vámonos a trabajar."',
            choices: [
              { text: 'Corto pero en serio: "Diez minutos. Quiero ver a cada uno armar una. Luego son tuyos."', next: 'c2', tone: 'good', score: 10, area: 'Capacitación', cite: '1926.1060(a)',
                fb: 'Mantuviste a Ray de tu lado y la capacitación fue de verdad. Diez minutos valen más que una firma.' },
              { text: 'Firmas la hoja por los dos; ya los corregirás en el piso después.', next: 'c2x', tone: 'bad', score: 0, area: 'Capacitación', cite: '1926.1060(a)(1)',
                fb: 'Una hoja firmada sin capacitación es un registro de nada. Y Jules empezó hoy.' },
              { text: 'Les das la tarjeta del plan de acceso para que la lean en el receso.', next: 'c2', tone: 'ok', score: 4, area: 'Capacitación', cite: '1926.1060(a)(1)',
                fb: 'La tarjeta ayuda. Pero no es capacitación de una persona competente.' }
            ] },
          c2x: { speaker: 'tasha',
            text: '8:15. Jules está en la tapa superior de una escalera de tijera de 6 pies en el nivel 2, estirándose por un alambre de colgar. Nadie le dijo a Jules que el escalón de arriba no se pisa. ¿Y ahora?',
            choices: [
              { text: 'Bajas a Jules, la cambias por una de 8 pies y das los diez minutos ahorita, ahí mismo.', next: 'c3', tone: 'ok', score: 5, area: 'Capacitación', cite: '1926.1053(b)(13)',
                fb: 'Buena recuperación. La capacitación sí se dio, una hora tarde y después de un casi accidente.' },
              { text: 'Le gritas que tenga cuidado y sigues caminando.', next: 'c3', tone: 'bad', score: 0, area: 'Capacitación', cite: '1926.1053(b)(13)',
                fb: '"Ten cuidado" no corrige nada. Haz que baje y consigue la escalera correcta.' }
            ] },
          c2: { speaker: 'tasha',
            text: 'Le das a Jules una escalera de extensión de 20 pies para el entrepiso. ¿Qué le pides a Jules que te muestre?',
            choices: [
              { text: 'Que la ponga a 1:4, largueros 3 pies por encima del descanso, amarre arriba, revise las zapatas y suba de frente con una mano siempre puesta.', next: 'c3', tone: 'good', score: 10, area: 'Uso y colocación', cite: '1926.1053(b)(1); (b)(5)(i)',
                fb: 'Verlos hacerlo es como sabes. Colocación, amarre y subida en una sola demostración.' },
              { text: 'Le preguntas a Jules si ya ha usado una escalera de extensión.', next: 'c3', tone: 'ok', score: 4, area: 'Uso y colocación', cite: '1926.1060(a)(1)(iii)',
                fb: 'Un "sí" no te dice nada. Pídele que te lo muestre.' },
              { text: 'Le explicas la regla 1:4 y te saltas la demostración; lo demás lo aprenderá con la práctica.', next: 'c3', tone: 'ok', score: 3, area: 'Uso y colocación', cite: '1926.1060(a)(1)(iii)',
                fb: 'Media lección. La colocación y la subida se aprenden haciéndolas.' }
            ] },
          c3: { speaker: 'dee',
            text: '"Yo subo la caja de conexiones en una mano. ¿Eso está mal?"',
            choices: [
              { text: '"Sí. Con una cuerda de izar o una bolsa de herramientas en el cinturón. Las dos manos libres para subir, siempre una mano puesta."', next: 'c4', tone: 'good', score: 10, area: 'Subir', cite: '1926.1053(b)(21)–(22)',
                fb: 'Respuesta clara, solución que se puede hacer. Nada de cargas que te quiten el equilibrio.' },
              { text: '"Solo si está pesada."', next: 'c4', tone: 'ok', score: 3, area: 'Subir', cite: '1926.1053(b)(22)',
                fb: 'El peso no es la única prueba. Cualquier cosa que te ocupe una mano o te quite el equilibrio es el problema.' },
              { text: '"Todos lo hacen. Nomás sube despacio."', next: 'c4', tone: 'bad', score: 0, area: 'Subir', cite: '1926.1053(b)(21)–(22)',
                fb: 'Así fue como Dee lo aprendió en primer lugar: viendo a la cuadrilla.' }
            ] },
          c4: { speaker: 'tasha',
            text: 'Dos semanas después, la cuadrilla de Nate pasa a trabajar en la escalera 2 y empieza a usar una escalera de plataforma con ruedas. Jules otra vez está en el escalón de arriba de una escalera de tijera. ¿Qué haces?',
            choices: [
              { text: 'Volver a capacitar: equipo nuevo, área nueva, y Jules te demostró que la lección no se le quedó. Actualizas el registro.', next: 'endgood', tone: 'good', score: 10, area: 'Volver a capacitar', cite: '1926.1060(b)',
                fb: 'Correcto. Vuelve a capacitar cuando haga falta para que el conocimiento se mantenga. Tanto el equipo nuevo como un error en la práctica son motivos para hacerlo.' },
              { text: 'Levantarle un reporte a Jules; ya había recibido la capacitación.', next: 'endok', tone: 'ok', score: 3, area: 'Volver a capacitar', cite: '1926.1060(b)',
                fb: 'La disciplina no enseña. Volver a capacitar es obligatorio cuando demuestran que lo necesitan.' },
              { text: 'Nada. La capacitación se da una sola vez.', next: 'endbad', tone: 'bad', score: 0, area: 'Volver a capacitar', cite: '1926.1060(b)',
                fb: 'Volver a capacitar es parte de la regla, no un extra.' }
            ] },
          endgood: { end: true, outcome: 'good', title: 'Capacitados, con demostración y registro.',
            text: 'Diez minutos, una demostración, un registro, y volver a capacitar cuando hubo un error. Revisa tu tabla de puntos y luego llena el registro de capacitación de verdad.', cite: '1926.1060' },
          endok: { end: true, outcome: 'ok', title: 'Capacitados, casi.',
            text: 'La charla se dio, pero quedó un hueco abierto. Revisa en la tabla de puntos las decisiones que te costaron.', cite: '1926.1060' },
          endbad: { end: true, outcome: 'bad', title: 'Una firma, no una capacitación.',
            text: 'La cuadrilla aprendió de escaleras como Dee: copiando. Revisa la tabla de puntos y repite la charla.', cite: '1926.1060' }
        } },

      { type: 'callout', variant: 'tip', title: 'Vuelve a capacitar cuando…',
        body: 'Alguien te demuestra que no lo trae (escalón de arriba, carga en una mano, escalera de tijera recargada). Cambia la obra o el equipo (escalera nueva, escalera de plataforma, escalera de gato). Llega una cuadrilla nueva de un subcontratista. Volver a capacitar es "cuando sea necesario": tú decides y lo anotas en el registro.',
        cite: '1926.1060(b)',
        narration: 'Vuelve a capacitar cuando alguien te demuestre que no lo trae, cuando cambie la obra o el equipo, o cuando llegue una cuadrilla nueva de un subcontratista. La regla dice cuando sea necesario. Eso lo hace tu decisión, y tu registro.' },

      { type: 'toolbox', id: 'm4-toolbox', title: 'Arma tu charla de escaleras: diez minutos el lunes',
        stories: [
          { id: 'topcap', label: 'Jules en la tapa superior', text: 'En su primera mañana, Jules, la persona que Nate acaba de contratar, estaba en la tapa superior de una escalera de tijera de 6 pies, estirándose por un alambre de colgar. Nadie le había dicho que los dos de arriba no se pisan. Había una de 8 pies en el rack todo el tiempo.' },
          { id: 'pans', label: 'Dee en las bandejas vacías', text: 'Dee subió postes por la escalera 2 antes de que rellenaran las bandejas. La punta del pie se le atoró en el borde de una bandeja, los postes se fueron para un lado, Dee para el otro, y la baranda de ese lado estaba quitada por una entrega. Se agarró de la zanca.' },
          { id: 'panel', label: 'Rosa y la escalera de aluminio', text: 'Alguien puso una escalera de extensión de aluminio junto a un tablero abierto en el nivel 4. Rosa la paró antes de que alguien subiera. Para eso mismo hay de fibra de vidrio en el tráiler.' }
        ],
        hazards: [
          { id: 'setup', label: 'Armar la escalera de extensión', text: 'Uno hacia afuera por cada cuatro hacia arriba, largueros 3 pies por encima del descanso, amarrada arriba, zapatas en piso firme y parejo, nada estacionado en la base ni frente a una puerta.' },
          { id: 'step', label: 'Reglas de la escalera de tijera', text: 'Bien abierta, separadores trabados. Nunca en la tapa superior ni en el escalón de arriba, nunca cerrada y recargada. Si te estás estirando, consigue una más alta.' },
          { id: 'stairs', label: 'Escaleras y bandejas', text: 'Nada de pasar por bandejas sin rellenar, a menos que cada bandeja tenga madera ajustada hasta arriba. Cuatro peraltes o 30 pulgadas llevan baranda de escalera en cada lado abierto y un pasamanos.' },
          { id: 'inspect', label: 'Inspeccionar y etiquetar', text: 'Revísala antes de subir. Peldaño rajado, larguero rajado, zapata que falta, separador flojo: ponle la etiqueta No usar, retírala y avísame.' }
        ],
        commitments: [
          { id: 'c1', label: 'Enséñame, no me digas', text: 'Desde hoy: nadie nuevo sube hasta que arme una escalera enfrente de mí.' },
          { id: 'c2', label: 'Las dos manos libres', text: 'Desde hoy: el material sube con cuerda de izar o en bolsa de cinturón. Las manos son para la escalera.' },
          { id: 'c3', label: 'Etiquétala en el momento', text: 'Desde hoy: una escalera mala lleva la etiqueta No usar en el minuto que se encuentra, y se va a la camioneta.' },
          { id: 'c4', label: 'Escalera correcta, altura correcta', text: 'Desde hoy: si te estás estirando desde el escalón de arriba, para y trae la escalera más alta. Yo me encargo de que haya una.' }
        ],
        narration: 'Última herramienta. Diez minutos, tres partes: una historia, un peligro y un compromiso. Escoge uno de cada uno y la herramienta te escribe la charla. Léela en voz alta una vez antes de darla.',
        sb: { visual: 'Tres columnas de botones de opción; el guion aparece en una tabla con clip con botón para copiar.', search: 'toolbox talk construction crew', build: 'Storyline: tres grupos de una sola opción → variables de texto Story, Hazard, Commitment; la capa del guion las une. Alternativa en Rise: descargar la plantilla de la charla.' } },

      { type: 'commitment', id: 'm4-commitment', title: 'Tu tarjeta de compromiso',
        prompt: '¿Qué costumbre con escaleras de mano o escaleras fijas vas a cambiar, o a exigir, el lunes?',
        examples: [
          'Nadie nuevo sube hasta que arme una escalera enfrente de mí.',
          'En mi piso no se recarga una escalera de tijera contra la pared. Nunca.',
          'Etiquetar las escaleras malas en el momento, y tener de repuesto en el tráiler.',
          'El material sube con cuerda de izar, no en mi mano.',
          'Recorrer las escaleras cada mañana: barandas, pasamanos, descansos, bandejas.'
        ],
        narration: 'Una cosa. ¿Qué costumbre con escaleras vas a cambiar, o a exigir, el lunes? Escríbela con tus palabras y guarda la tarjeta donde la veas.',
        sb: { visual: 'Vista previa de la tarjeta con los colores de la marca, el texto del participante, nombre y fecha; se descarga como PNG.', build: 'Storyline: entrada de texto → variable Commitment; la capa de la tarjeta la muestra. Alternativa en Rise: entrada de texto + descarga de plantilla.' } },

      { type: 'continue', label: 'Cuando el programa aprieta' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm4-l4', title: 'Para el trabajo cuando el programa aprieta', minutes: 3, blocks: [
      { type: 'text', heading: 'Autoridad que usas, o autoridad que pierdes',
        body: ['Una persona competente detecta los peligros existentes y previsibles y tiene la autoridad para tomar medidas correctivas inmediatas. Inmediatas quiere decir mientras la gente está expuesta, no en la próxima junta.',
               'Parar el trabajo es la herramienta. Ofrecer la forma segura más rápida de volver a arrancar es la habilidad.'],
        cite: '1926.32(f)',
        narration: 'Esta es la definición con la que te designaron. Una persona competente detecta los peligros existentes y previsibles, y tiene la autoridad para tomar medidas correctivas inmediatas. Inmediatas quiere decir mientras la gente está expuesta, no en la próxima junta. Parar el trabajo es la herramienta. Ofrecer la forma segura más rápida de volver a arrancar es la habilidad.' },

      { type: 'scenario', id: 'm4-stopwork', title: '2:30 p. m.: la cuenta de las placas',
        intro: 'Marco necesita el nivel 3 colgado para el lunes, para el recorrido del dueño. La cuadrilla de Nate va atrasada. Subes a la escalera 2.',
        start: 's1',
        narration: 'Dos y media. Marco necesita el nivel 3 colgado para el lunes, para el recorrido del dueño, y la cuadrilla de Nate va atrasada. Subes a la escalera 2.',
        sb: { visual: 'Ilustración de la escalera 2 (assets/art/scene-stair.svg) de fondo; avatares de Nate y Marco según el nodo.', search: 'construction foreman stop work', build: 'Storyline: 2 diapositivas de decisión + 3 de final; capas de retroalimentación con cita.' },
        nodes: {
          s1: { speaker: 'nate', art: 'assets/art/scene-stair.svg',
            text: 'Cuatro trabajadores de Nate están subiendo placas de tablaroca por la escalera 2. Las bandejas están vacías y la baranda de escalera del lado abierto está quitada. Nate: "Dos horas y terminamos. No me hagas esto."',
            choices: [
              { text: 'Paras la carga ahorita. Ofreces la solución: madera en las bandejas y la baranda otra vez puesta, unos 40 minutos con mi cuadrilla ayudando. Luego terminan.', next: 's2', tone: 'good',
                fb: 'Paraste la exposición y le diste a Nate una hora para volver a arrancar. Eso es una medida correctiva inmediata, no un sermón.', cite: '1926.32(f); 1926.1052(b)(1); 1926.1052(c)(1)' },
              { text: 'Dejas que terminen las dos horas, pero les dices que no se acerquen al lado abierto.', next: 'endbad', tone: 'bad',
                fb: 'Dos horas más de gente cargando placas sobre bandejas vacías junto a un lado abierto. "No se acerquen" no es una baranda.', cite: '1926.1052(b)(1)' },
              { text: 'Le dices a Nate que es su cuadrilla y su decisión, y lo reportas al gerente de seguridad.', next: 'endbad', tone: 'bad',
                fb: 'Es tu obra y tu designación. La cuadrilla de un subcontratista en tu escalera es decisión tuya.', cite: '1926.32(f)' }
            ] },
          s2: { speaker: 'marco',
            text: 'Marco te llama: "Nate dice que cerraste la escalera 2. No podemos perder la tarde."',
            choices: [
              { text: '"Cuarenta minutos, no la tarde. Madera en las bandejas, la baranda otra vez puesta, y luego cargan. Si alguien se cae en esa escalera, perdemos la semana."', next: 'endgood', tone: 'good',
                fb: 'El argumento correcto para Marco: una parada corta y planeada contra un accidente que para la obra.', cite: '1926.32(f)' },
              { text: 'Te echas para atrás: "Está bien, que terminen, nomás esta vez."', next: 'endok', tone: 'ok',
                fb: 'Una vez es como empiezan las cien veces. Sostén la parada y dale a Marco la hora.', cite: '1926.1052(b)(1)' }
            ] },
          endgood: { end: true, outcome: 'good', title: 'Parado, corregido, otra vez en marcha.',
            text: 'Cuarenta minutos después las bandejas tienen madera y la baranda está puesta. La cuadrilla de Nate termina a las seis. Anotas la parada y la corrección.', cite: '1926.32(f)' },
          endok: { end: true, outcome: 'ok', title: 'Parado, y luego cedido.',
            text: 'Lo encontraste y lo dijiste, pero cediste bajo presión. La próxima vez, dale primero a Marco la hora para volver a arrancar.', cite: '1926.32(f)' },
          endbad: { end: true, outcome: 'bad', title: 'Visto, y se quedó igual.',
            text: 'Nada cambió en esa escalera. La persona competente lo vio y la cuadrilla siguió subiendo. Repítelo y usa tu autoridad.', cite: '1926.32(f)' }
        } },

      { type: 'callout', variant: 'monday', title: 'Para el lunes',
        body: 'Haz tu inspección periódica del rack de escaleras y llena el registro. Da la charla de diez minutos en la reunión de las 6:30, ve a cada persona armar una escalera y llena los registros de capacitación. Trae contigo la hoja de verificación en campo para que tu gerente de seguridad firme las tareas conforme las haces.',
        narration: 'Para el lunes: haz tu inspección periódica del rack y llena el registro. Da la charla de diez minutos en la reunión de arranque, ve a cada persona armar una, y llena los registros de capacitación. Y trae contigo la hoja de verificación en campo, para que tu gerente de seguridad firme las tareas conforme las haces.' },

      { type: 'download', title: 'Lista de inspección de escaleras de la persona competente + registro de etiquetado', desc: 'Inspección periódica y después de un suceso, cuándo retirar, los cuatro pasos para etiquetar, una etiqueta "No usar" y el registro.',
        file: 'jobaids/ladder-pre-use-inspection.html', pdf: 'jobaids/pdf/ladder-pre-use-inspection.pdf',
        narration: 'Descarga la lista de inspección y el registro de etiquetado.' },
      { type: 'download', title: 'Registro de capacitación de la cuadrilla + charla de 10 minutos', desc: 'La charla con los cinco temas de 1926.1060, el registro de capacitación y cuándo volver a capacitar.',
        file: 'jobaids/ladder-talk-training-record.html', pdf: 'jobaids/pdf/ladder-talk-training-record.pdf',
        narration: 'Descarga el guion de la charla y el registro de capacitación.' },
      { type: 'download', title: 'Firma de la verificación en campo', desc: 'Las siete tareas de persona competente que tu gerente de seguridad observa en la obra antes de que te designen.',
        file: 'jobaids/field-verification-signoff.html', pdf: 'jobaids/pdf/field-verification-signoff.pdf',
        narration: 'Descarga la hoja de firma de la verificación en campo.' },

      { type: 'text', heading: 'Lo que sigue: el examen, y luego la designación',
        body: ['Quince preguntas, unos diez minutos. Necesitas 80% para pasar, y las tres preguntas críticas tienen que estar bien. Tienes tres intentos.',
               'Después, tu gerente de seguridad te observa hacer las tareas de persona competente en una obra activa y firma la verificación en campo. Solo entonces te designan, con la autoridad de tu empleador para tomar medidas correctivas inmediatas.'],
        cite: '1926.32(f)',
        narration: 'Ese es el curso. Sigue el examen: quince preguntas, unos diez minutos. Necesitas ochenta por ciento, y las tres preguntas críticas tienen que estar bien. Tienes tres intentos. Después, tu gerente de seguridad te observa hacer las tareas de persona competente en una obra activa y firma la verificación en campo. Solo entonces te designan, con la autoridad de tu empleador para tomar medidas correctivas inmediatas.' }
    ] }
  ],

  kc: {
    title: 'Repaso de conocimientos del módulo 4',
    questions: [
      { id: 'm4-kc1', question: 'En tu recorrido de las 7:10 encuentras una escalera de tijera de 6 pies con un larguero rajado, en uso en el nivel 2. Como persona competente, ¿qué haces?',
        options: [
          { text: 'Haces que el trabajador baje, le pones la etiqueta "No usar", la retiras, la anotas y le consigues una escalera en buen estado', correct: true, fb: 'Correcto. Márcala o etiquétala de inmediato y retírala hasta que se repare, y mantén a la cuadrilla trabajando con una buena.' },
          { text: 'Le pones cinta al larguero y una nota de que la usen con cuidado', correct: false, fb: 'La cinta no le devuelve el diseño, y "con cuidado" no corrige nada.' },
          { text: 'La dejas para la inspección del final del día', correct: false, fb: 'Las escaleras defectuosas se etiquetan y retiran de inmediato, no al final del día.' }
        ],
        explain: 'Las escaleras portátiles con defectos estructurales se marcan o etiquetan "No usar" de inmediato y se retiran de servicio hasta que se reparen a su diseño original.',
        cite: '1926.1053(b)(16); (b)(18)' },
      { id: 'm4-kc2', question: 'En tu inspección periódica, una escalera de tijera tiene pasta de tablaroca seca en tres peldaños y ningún otro daño. ¿Cuál es tu decisión?',
        options: [
          { text: 'Etiquetarla: está defectuosa', correct: false, fb: 'La pasta no es un defecto estructural. Es un peligro de resbalón que se puede quitar.' },
          { text: 'Limpiar los peldaños, y se queda en servicio', correct: true, fb: 'Correcto. Las escaleras se mantienen libres de peligros de resbalón.' },
          { text: 'Usarla así; la pasta agarra mejor', correct: false, fb: 'La pasta seca se descarapela y se pone resbalosa. Límpiala.' }
        ],
        explain: 'Las escaleras se mantienen libres de aceite, grasa y otros peligros de resbalón. Límpiala y déjala en servicio.',
        cite: '1926.1053(b)(2)' },
      { id: 'm4-kc3', question: 'Nate dice que sus trabajadores nuevos vieron un video de escaleras en la oficina del subcontratista, así que ya están capacitados. ¿Qué exige la Subparte X?',
        options: [
          { text: 'El video basta si el subcontratista guarda la hoja de asistencia', correct: false, fb: 'Un video no es capacitación de una persona competente sobre los peligros de nuestra obra.' },
          { text: 'Capacitación de una persona competente en los cinco temas, incluidos los peligros de esta obra, con un registro', correct: true, fb: 'Correcto. Capacitación de una persona competente, en los cinco temas, y volver a capacitar cuando sea necesario. Guarda el registro.' },
          { text: 'Solo el fabricante de la escalera puede capacitar sobre escaleras', correct: false, fb: 'Las instrucciones del fabricante ayudan, pero capacita una persona competente.' }
        ],
        explain: 'Cada empleado recibe capacitación de una persona competente sobre los peligros de caída, la protección que se usa, el uso de escaleras de mano y fijas, la capacidad de carga y las normas de la Subparte X; y se le vuelve a capacitar cuando sea necesario.',
        cite: '1926.1060(a)(1); (b)' },
      { id: 'm4-kc4', question: 'Están instalando una escalera de gato de 26 pies por fuera, hasta el cuarto de máquinas del techo. ¿Con cuál de estas opciones la puedes aprobar?',
        options: [
          { text: 'Un dispositivo de seguridad para escaleras instalado en la escalera', correct: true, fb: 'Correcto. Es una de las tres opciones a partir de 24 pies de subida.' },
          { text: 'Nada: las escaleras de gato nunca necesitan protección contra caídas', correct: false, fb: 'A partir de 24 pies de subida, sí la necesitan.' },
          { text: 'Un letrero que diga a los que suben que usen tres puntos de contacto', correct: false, fb: 'Un letrero no es un sistema. Dispositivo de seguridad para escaleras, SRL con plataformas de descanso, o jaula o pozo.' }
        ],
        explain: 'Las escaleras de gato con una subida total de 24 pies o más necesitan un dispositivo de seguridad para escaleras, una SRL con plataformas de descanso a intervalos de ≤ 150 pies, o una jaula o pozo con tramos de ≤ 50 pies.',
        cite: '1926.1053(a)(19)' }
    ]
  }
});
