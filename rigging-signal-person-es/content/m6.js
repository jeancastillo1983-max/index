/* ==========================================================================
   Module 6 — Control the lift zone (35 min · Storyline)
   Power lines (1926.1408–1411, Table A), swing radius (1926.1424), fall zone and
   keeping clear of the load (1926.1425), tag lines (1926.1417(w), 1408(b)(2)).
   Facts: docs/rigging-signal-person/facts-subpart-cc.md (osha.gov reg text, Nov 2026).
   ========================================================================== */
COURSE.addModule({
  id: 'm6', num: 6, title: 'Controla la zona de izaje', minutes: 35,
  build: 'Storyline',
  tagline: 'La carga va donde no hay gente. La pluma se queda donde no está la línea.',
  hero: 'img_m6_hero',
  objectives: [
    'Como persona competente designada, recorrer y armar la zona de izaje antes de la maniobra, decidir sobre los peligros existentes y previsibles, y detener el izaje cuando no sea seguro.',
    'Aplicar la regla de 20 pies para líneas eléctricas (líneas de hasta 350 kV) y las distancias de la Tabla A, y armar la prevención de invasión de la distancia mínima.',
    'Poner barricadas en el radio de giro de la superestructura giratoria y proteger a quien tenga que entrar.',
    'Mantener a todos fuera de la zona de caída de la carga, excepto a quienes enganchan, desenganchan, guían o hacen la conexión inicial, y aparejar la carga para protegerlos.',
    'Usar cabos guía para controlar la rotación de la carga, no conductores cerca de líneas eléctricas.'
  ],
  citations: ['29 CFR 1926.32(f)', '29 CFR 1926.1408', '29 CFR 1926.1408 Table A', '29 CFR 1926.1409', '29 CFR 1926.1410', '29 CFR 1926.1424(a)', '29 CFR 1926.1425', '29 CFR 1926.1417(w)', '29 CFR 1926.1417(y)'],
  jobAids: [
    { title: 'Lista de verificación antes del izaje', file: 'jobaids/pre-lift-checklist.html', pdf: 'jobaids/pdf/pre-lift-checklist.pdf',
      desc: 'Líneas eléctricas, radio de giro, zona de caída, cabos guía, señales y la parada: una hoja para la reunión antes del izaje.' }
  ],
  lessons: [

    /* ------------------------------------------------------------------ */
    { id: 'm6-l1', title: 'Respeta la línea', minutes: 12, blocks: [
      { type: 'hero', kicker: 'Módulo 6 · La zona de izaje', title: 'Respeta la línea',
        text: `River Road pasa por nuestro lado norte, con una línea de 13.8 kV en los postes. La zona de izaje me toca a mí armarla y a mí detenerla.`,
        media: 'img_power_lines_crane',
        narration: `Nuestra grúa está en el lote este. River Road pasa por el lado norte, y en esos postes hay una línea de distribución de trece punto ocho kilovoltios. Yo soy la persona competente designada, así que la zona de izaje es mía. Hoy vemos qué tan cerca es demasiado cerca, quién vigila y cuándo detengo el izaje.`,
        sb: { visual: 'Foto a sangre completa: pluma de grúa con líneas de distribución aéreas en el cuadro.', search: 'crane near power lines construction', build: 'Rise: Banner (imagen superpuesta) como apertura de la lección.' } },

      { type: 'mcq', id: 'm6-open-line',
        question: `Bev va a mover la pluma hacia River Road para el acero del techo. Al radio de trabajo máximo, el cable de carga podría quedar a unos 15 pies de la línea de 13.8 kV. ¿Cuál es la regla?`,
        options: [
          { text: `Está bien. 13.8 kV es una línea chica; con 10 pies basta y sin nadie vigilando.`, correct: false, fb: `Los 10 pies de la Tabla A solo son opción si sigues los pasos: conoces el voltaje y luego armas la prevención de invasión. No es "sin nadie vigilando".` },
          { text: `Todo lo que pueda acercarse a menos de 20 pies de una línea de hasta 350 kV te obliga a escoger: desenergizar y aterrizar, mantener 20 pies, o usar la distancia de la Tabla A con prevención de invasión.`, correct: true, fb: `Eso es. Primero va la revisión de los 20 pies. Luego escoges una opción y la armas antes de que se mueva el gancho.` },
          { text: `Las líneas eléctricas son problema de la compañía de luz. Se le llama si algo las toca.`, correct: false, fb: `Después del contacto ya es tarde. La planeación nos toca a nosotros, antes del izaje.` }
        ],
        explain: `Si el equipo, el cable de carga o la carga pueden acercarse a menos de 20 pies de una línea de hasta 350 kV, escoge: desenergizar y aterrizar (confirmado por la compañía de luz), mantener 20 pies, o usar la distancia de la Tabla A.`,
        cite: '1926.1408(a)(2)',
        narration: `Decide primero. El cable de carga podría quedar a quince pies de esa línea de trece punto ocho kilovoltios. ¿Cuál es la regla?` },

      { type: 'text', heading: 'Veinte pies abren la conversación',
        body: [`Si cualquier parte de la grúa, el cable de carga o la carga (los aparejos también) puede acercarse a menos de <b>20 pies</b> de una línea de hasta 350 kV, escoges una opción antes de empezar.`,
               `Para más de 350 kV hasta 1,000 kV, el límite es <b>50 pies</b>.`],
        narration: `Veinte pies es el límite para líneas de hasta trescientos cincuenta kilovoltios. Eso incluye los aparejos, no solo la pluma. Para líneas de más de trescientos cincuenta hasta mil kilovoltios, el límite es cincuenta pies.`,
        sb: { visual: 'Diagrama assets/art/dg-power-line.svg al lado.', build: 'Rise: Bloque de texto con imagen.' } },

      { type: 'art', src: 'assets/art/dg-power-line.svg', alt: 'Pluma de grúa cerca de una línea eléctrica aérea, con la zona de distancia mínima de 20 pies alrededor de la línea y un observador dedicado en el suelo vigilando el espacio.',
        caption: 'La zona de 20 pies rodea la línea en todas direcciones: arriba, abajo y a los lados.' },

      { type: 'table', title: 'Tabla A: distancia mínima cuando usas la Opción 3',
        headers: ['Voltaje de la línea (kV nominal, CA)', 'Distancia mínima'],
        rows: [['hasta 50', '10 pies'], ['más de 50 hasta 200', '15 pies'], ['más de 200 hasta 350', '20 pies'], ['más de 350 hasta 500', '25 pies'],
               ['más de 500 hasta 750', '35 pies'], ['más de 750 hasta 1,000', '45 pies'], ['más de 1,000', 'la fija la compañía de luz o un ingeniero registrado']],
        note: `Solo puedes usar la Tabla A cuando la compañía de luz te dio el voltaje. Mientras tanto, supón que la línea está energizada y usa 20 pies. <cite>1926.1408(a)(2)(iii)</cite> <cite>1926.1408(e)</cite>`,
        narration: `La Tabla A te deja trabajar a menos de veinte pies en líneas de menor voltaje, pero solo cuando la compañía de luz te da el voltaje. Hasta cincuenta kilovoltios son diez pies. Nuestra línea de River Road es de trece punto ocho kilovoltios, así que la Tabla A dice diez. Hasta que la compañía lo confirme, son veinte, y la línea está viva.`,
        sb: { visual: 'Tabla de dos columnas, estilo Upchurch.', build: 'Rise: Bloque de tabla.' } },

      { type: 'process', title: 'Prevención de invasión: lo que armamos para la Opción 2 o 3',
        steps: [
          { title: 'Reunión de planeación', body: `Yo la dirijo: Bev, el señalero y todos los del área repasan dónde está la línea y cómo nos mantenemos lejos.` },
          { title: 'Cabos guía no conductores', body: `Si usamos cabos guía, son no conductores. Nada de manila mojada, nada de cable de acero.` },
          { title: 'Línea de advertencia, barricada o letreros', body: `Línea de advertencia elevada, barricada o fila de letreros a 20 pies (o a la distancia de la Tabla A), con banderines para que Bev la vea.` },
          { title: 'Y al menos una medida más', body: `Alarma de proximidad, observador dedicado, dispositivo de advertencia de alcance, limitador de alcance o eslabón aislante.` }
        ],
        narration: `Cuando mantienes la distancia en vez de cortar la línea, se ponen cuatro cosas. Una reunión de planeación. Cabos guía no conductores. Una línea de advertencia con banderines, una barricada o letreros que el operador pueda ver. Y al menos una medida más: una alarma, un observador dedicado, un dispositivo que avise o limite el alcance, o un eslabón aislante.`,
        sb: { visual: 'Proceso de cuatro pasos con íconos (reunión, cabo guía, línea con banderines, observador/alarma).', build: 'Rise: Bloque de proceso.' } },

      { type: 'callout', variant: 'receipt', title: 'El observador es un puesto, no un mirón',
        body: `Un observador dedicado vigila el espacio y nada más, está en contacto continuo con el operador, usa una línea en el suelo o puntos de referencia, y debe cumplir los requisitos del señalero. Si Bev no ve la línea de advertencia, el observador es obligatorio.`,
        cite: '1926.1408(b)(3)–(4); 1926.1401 "dedicated spotter"',
        narration: `Un observador dedicado es un puesto de verdad. Vigila el espacio, nada más. Está en contacto con el operador, usa una línea pintada o puntos de referencia, y tiene que cumplir los mismos requisitos que un señalero.` },

      { type: 'scenario', id: 'm6-line', title: 'El izaje de acero junto a River Road',
        intro: `7:10 a. m. El primer izaje de Bev gira una viga de techo de 30 pies hacia el lado norte.`,
        start: 'n1',
        narration: `Siete y diez. El primer izaje del día gira hacia River Road. Tú eres Tasha, la persona competente. La zona es tuya. Toma las decisiones.`,
        sb: { visual: 'Storyline: lote este, grúa, postes de River Road al fondo; línea de advertencia con banderines sobre postes.', search: 'crane power line spotter', build: 'Storyline: 3 diapositivas de decisión, 3 capas de final. Variable LineScore.' },
        nodes: {
          n1: { speaker: 'ray',
            text: `Ray: "La compañía de luz no ha llamado con el voltaje. Es una linita de 13 kV, todo el mundo lo sabe. Son diez pies. Vámonos."`,
            choices: [
              { text: `Trátala como energizada a 20 pies hasta que la compañía de luz confirme. Pon la línea de advertencia con banderines a 20 pies y a Dee como observadora dedicada con radio directo a Bev.`, next: 'n2', tone: 'good',
                fb: `Bien. Sin voltaje confirmado, no hay Tabla A. Veinte pies, línea de advertencia más observador.`, cite: '1926.1408(a)(2), (b)(3)–(4), (e)' },
              { text: `Usa 10 pies. Ray tiene razón sobre el voltaje.`, next: 'bad1', tone: 'bad',
                fb: `Puede que tenga razón. Pero la Tabla A depende del voltaje que te da la compañía de luz, no de lo que todo el mundo sabe.`, cite: '1926.1408(a)(2)(iii)' },
              { text: `Sáltate la barricada; nada más dile a Bev que tenga cuidado.`, next: 'bad1', tone: 'bad',
                fb: `"Ten cuidado" no es una de las medidas. La línea de advertencia y una segunda medida sí lo son.` }
            ] },
          n2: { speaker: 'tasha',
            text: `La línea de advertencia está puesta. Dee está en el radio de observadora. Una ráfaga empuja la viga y empieza a girar hacia la calle. El cabo guía de Dee es de manila, mojado por la noche.`,
            choices: [
              { text: `Para. Cambia a un cabo guía seco y no conductor antes de seguir con el izaje.`, next: 'good', tone: 'good',
                fb: `Cerca de líneas eléctricas, los cabos guía deben ser no conductores. Una cuerda natural mojada no es algo que quieras en las manos cerca de 13.8 kV.`, cite: '1926.1408(b)(2)' },
              { text: `Sigue; Dee nada más tiene que agarrarlo más fuerte.`, next: 'ok1', tone: 'bad',
                fb: `Para controlar ese giro es justo el cabo guía, pero este es el tipo de cuerda equivocado cerca de una línea eléctrica.` }
            ] },
          bad1: { end: true, outcome: 'bad', title: 'Demasiado cerca, nadie vigilando',
            text: `A medio giro el cable de carga se va hacia la calle. Bev no puede calcular el espacio desde la cabina, y nadie lo está vigilando. Andre grita parar todo con 12 pies de sobra. Nadie se lastima, y el izaje se para una hora mientras armas lo que debió estar ahí desde el principio.`,
            cite: '1926.1408(b)' },
          ok1: { end: true, outcome: 'ok', title: 'Distancia bien, cuerda mal',
            text: `La viga aterriza. Luego veo la manila mojada y sé que la dejé pasar: cerca de una línea, los cabos guía son no conductores, siempre. Detengo el siguiente izaje hasta que pongan la cuerda correcta.`,
            cite: '1926.1408(b)(2)' },
          good: { end: true, outcome: 'good', title: 'Izaje limpio junto a la calle',
            text: `Cuatro minutos de retraso por un cabo guía de polipropileno seco. La compañía de luz llama a las 9: 13.8 kV, así que la Tabla A permite 10 pies. Aun así mantienes la línea a 20 por el resto del acero. A nadie le molesta.`,
            cite: '1926.1408 Table A' }
        } },

      { type: 'callout', variant: 'field-check', title: 'Revisión en campo',
        body: `Tú armas la zona. ¿Cuál es la línea aérea más cercana a tu grúa hoy? ¿Sabes su voltaje porque te lo dijo la compañía de luz, o porque lo adivinaste?`, input: true,
        narration: `Revisión en campo. ¿Cuál es la línea aérea más cercana a tu grúa hoy? ¿Sabes su voltaje porque te lo dijo la compañía de luz, o porque lo adivinaste?` },

      { type: 'continue' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm6-l2', title: 'Radio de giro, zona de caída, cabos guía', minutes: 12, blocks: [
      { type: 'poll', id: 'm6-poll-under',
        question: `Sé honesto: en el último mes, ¿has visto a alguien pasar debajo de una carga suspendida "nomás un segundo"?`,
        options: [{ label: 'Sí, más de una vez', pct: 58 }, { label: 'Una vez', pct: 27 }, { label: 'Nunca', pct: 15 }],
        note: 'Resultados ilustrativos de sesiones con cuadrillas de Upchurch; no es una estadística de encuesta.',
        narration: `Rápido y con honestidad. En el último mes, ¿has visto a alguien pasar debajo de una carga suspendida nomás un segundo?` },

      { type: 'text', heading: 'Dos zonas alrededor de cada izaje',
        body: [`<b>Radio de giro:</b> el área que barren la superestructura giratoria y el contrapeso. Aplasta a la gente contra lo que esté cerca.`,
               `<b>Zona de caída:</b> el área donde podrían caer la carga o los aparejos si se sueltan. La altura y el giro la hacen más grande que la huella de la carga.`],
        narration: `Cada izaje tiene dos zonas. El radio de giro es lo que barren el contrapeso y la superestructura cuando Bev gira. Prensa a la gente contra pilas de material y muros. La zona de caída es donde podrían caer la carga o los aparejos si se sueltan, y es más grande que la carga.` },

      { type: 'callout', variant: 'receipt', title: 'La zona es mía',
        body: `Como persona competente, recorro la zona antes de la reunión antes del izaje y la armo: barricadas, ruta, quién puede entrar. Busco lo que ya está <b>y lo que viene</b>, como la cuadrilla de la losa que regresa a las 10:30 o el viento de la tarde. Si no es seguro, detengo el izaje y lo arreglo.`,
        cite: '1926.32(f)',
        narration: `La zona es mi trabajo. La recorro antes de la reunión antes del izaje y la armo. Busco los peligros que ya están y los que puedo prever, como una cuadrilla que regresa o el viento que sube. Y tengo autoridad para corregirlo, y eso incluye detener el izaje.` },

      { type: 'art', src: 'assets/art/dg-swing-radius.svg', alt: 'Vista en planta de una grúa móvil con el radio de giro del contrapeso delimitado por una barricada; trabajadores afuera de la barricada.',
        caption: 'Pon barricada en el radio de giro del contrapeso. Si alguien tiene que entrar, Bev lo sabe antes de girar.' },

      { type: 'accordion', items: [
        { title: 'Radio de giro: lo que pide la regla', body: `Capacita a todos los que trabajan cerca de la grúa sobre las áreas de golpe y de aplastamiento. Marca los límites con líneas de control, líneas de advertencia, barandales o barreras. Letreros y marcas solo si las barreras no son factibles. <cite>1926.1424(a)(1)–(2)</cite>` },
        { title: '¿Alguien va a entrar? Primero avísale al operador', body: `Antes de que alguien entre a un área de peligro fuera de la vista de Bev, se le avisa al operador. Bev no gira hasta que una señal acordada de antemano diga que ya salieron. <cite>1926.1424(a)(3)</cite>` },
        { title: '¿Se traslapan dos grúas?', body: `Si el radio de trabajo de una grúa alcanza a otra, el contratista que controla la obra arma un sistema para coordinarlas. <cite>1926.1424(b)</cite>` }
      ],
        narration: `Las reglas del radio de giro son cortas. Capacita a la cuadrilla. Ponle barricada. Si alguien tiene que entrar donde Bev no lo ve, primero se le avisa, y no gira hasta que una señal acordada de antemano diga que ya salió.` },

      { type: 'art', src: 'assets/art/dg-fall-zone.svg', alt: 'Vista en elevación de una carga suspendida con la zona de caída sombreada abajo y alrededor; trabajadores afuera de la zona con cabos guía.',
        caption: 'La zona de caída: donde podrían caer la carga o los aparejos. Guíala desde afuera con un cabo guía.' },

      { type: 'text', heading: 'Quién puede estar en la zona de caída',
        body: [`Lleva las cargas por una ruta donde nadie quede debajo. Mientras la carga está suspendida, en la zona de caída solo pueden estar quienes la <b>enganchan, desenganchan o guían</b>, quienes hacen la <b>conexión inicial</b>, o quienes manejan un bote de concreto.`,
               `Para ellos: aparejada para que no se mueva, ganchos con pestillo de cierre automático, y aparejada por un <b>aparejador calificado</b>.`],
        narration: `Esta es la regla. Lleva la carga por donde nadie quede debajo. En la zona de caída solo pueden estar quienes la enganchan, la desenganchan o la guían, o quienes hacen la primera conexión. Y cuando están ahí, la carga está aparejada para que no se mueva, los ganchos tienen pestillos de cierre automático, y la aparejó un aparejador calificado.`,
        sb: { build: 'Rise: Bloque de texto; etiquetas de cita 1926.1425(a)–(c).' } },

      { type: 'callout', variant: 'receipt', title: 'El comprobante',
        body: `Ruta: <cite>1926.1425(a)</cite>. Excepciones de la zona de caída: <cite>1926.1425(b)</cite>. Condiciones para esos trabajadores: <cite>1926.1425(c)(1)–(3)</cite>. Al aterrizar una carga: solo la gente necesaria para recibirla. <cite>1926.1425(d)</cite>`,
        narration: `Los comprobantes están en la catorce veinticinco. La ruta, las excepciones, y las tres condiciones para cualquiera que tenga que estar ahí.` },

      { type: 'sort', id: 'm6-sort-zone', title: '¿Dentro o fuera de la zona de caída?',
        prompt: `Nico está conectando una viga de techo. ¿Quién puede estar en la zona de caída mientras cuelga?`,
        buckets: [{ id: 'in', label: 'Puede estar en la zona de caída', hint: 'hace el trabajo, con la carga aparejada para eso' }, { id: 'out', label: 'Se queda afuera', hint: 'mándalo por otra ruta' }],
        items: [
          { text: `Nico, haciendo la conexión inicial en la columna`, bucket: 'in', fb: `La conexión inicial es una excepción permitida, con aparejos de un aparejador calificado y ganchos con pestillo.` },
          { text: `Dee, sosteniendo el cabo guía a 15 pies`, bucket: 'out', fb: `El cabo guía le permite guiarla desde afuera de la zona de caída. Para eso es.` },
          { text: `Andre, haciendo señales`, bucket: 'out', fb: `El señalero necesita buena vista, no un lugar debajo de la carga.` },
          { text: `Un electricista que cruza hacia la oficina móvil`, bucket: 'out', fb: `Mándalo por otro lado, o detén el izaje. Nadie pasa por debajo.` },
          { text: `Tasha, desenganchando después de que la viga está atornillada y la grúa aflojó el cable`, bucket: 'in', fb: `Desenganchar es una excepción permitida.` },
          { text: `Ray, "nomás mirando" para asegurarse de que quede alineada`, bucket: 'out', fb: `Mirar no está en la lista. Que mire desde afuera.` }
        ],
        narration: `Nico está conectando una viga de techo. Clasifica quién puede estar en la zona de caída y quién se queda afuera.`,
        sb: { visual: 'Dos categorías; fichas con íconos de avatar.', build: 'Arrastrar y soltar en Storyline: 6 elementos, 2 zonas de destino, capa de retroalimentación por elemento.' } },

      { type: 'cards', title: 'Mito o verdad de campo: cabos guía', mode: 'myth',
        cards: [
          { front: `"El cabo guía es para dirigir la carga a su lugar."`, back: `Es para controlar la rotación y el balanceo para que nadie tenga que poner las manos en la carga. Úsalo cuando la rotación sería peligrosa.`, verdict: 'myth', cite: '1926.1417(w)' },
          { front: `"Enróllatelo en la mano para que no se te suelte."`, back: `Nunca lo enrolles. Si la carga se va, tú te vas con ella. Agárralo de forma que puedas soltarlo.`, verdict: 'myth' },
          { front: `"Cerca de una línea eléctrica, el cabo guía tiene que ser no conductor."`, back: `Sí. Cuerda seca y no conductora, siempre, cerca de líneas eléctricas.`, verdict: 'truth', cite: '1926.1408(b)(2)' },
          { front: `"Con cabo guía me puedo parar donde sea."`, back: `Párate fuera de la zona de caída, lejos de puntos de prensado, con una salida. El cabo es largo para que puedas estar lejos.`, verdict: 'myth', cite: '1926.1425(a)–(b)' }
        ],
        narration: `Mito o verdad de campo. Voltea cada tarjeta.` },

      { type: 'callout', variant: 'field-check', title: 'Revisión en campo',
        body: `En tu próximo izaje, recorre el suelo debajo de la ruta de la carga. ¿Tiene barricada o es puro "todo el mundo sabe"? Define una ruta y ponle barricada antes del almuerzo.`,
        narration: `Revisión en campo. En el próximo izaje, recorre el suelo debajo de la ruta de la carga. ¿Tiene barricada, o es puro todo el mundo sabe? Define una ruta y ponle barricada antes del almuerzo.` },

      { type: 'continue' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm6-l3', title: '"Nomás pásala por encima de ellos"', minutes: 11, blocks: [
      { type: 'hotspot', id: 'm6-hs-liftzone', scene: 'liftzone', title: 'Encuentra el peligro: el lote este a las 9:20',
        intro: `Izaje de acero en curso. Toca cada peligro que veas. Algunas cosas están bien hechas. Cuando termines, ordena los tres que detendrías primero.`,
        timeLimit: 90, minFind: 5, rank: true,
        hazards: ['worker-under-load', 'power-line-close', 'no-tag-line', 'damaged-sling', 'swing-radius-open', 'hook-latch-missing', 'two-signalers'],
        narration: `Nueve y veinte en el lote este. Hay un izaje de acero en el aire. Toca cada peligro. Algunas cosas están bien hechas. Luego ordena los tres que detendrías primero.`,
        sb: { visual: 'Escena ilustrada assets/art/scene-liftzone.svg (1600×900); regiones de content/scenes.js liftzone.', search: 'n/a (custom illustration)', build: 'Storyline: 7 zonas activas de peligro + 2 señuelos (barricade-good, signal-person-good). Variable HazFound. Temporizador flexible de 90 s. Capa de orden: arrastrar los 3 primeros; comparar con la gravedad.' } },

      { type: 'quote', speaker: 'ray', mood: 'pushback',
        text: `Va a estar arriba treinta segundos. Pásala por encima de ellos. Parar a la cuadrilla de la losa nos cuesta veinte minutos.`,
        narration: `Va a estar arriba treinta segundos. Pásala por encima de ellos. Parar a la cuadrilla de la losa nos cuesta veinte minutos.` },

      { type: 'scenario', id: 'm6-swing-over', title: 'Muro cortina sobre la cuadrilla de la losa',
        intro: `10:40 a. m. Paneles de muro cortina, de unas 1,100 libras cada uno, van al Nivel 3. La ruta más corta cruza la losa del Nivel 2, donde la cuadrilla de varilla está amarrando.`,
        start: 'n1',
        narration: `Diez cuarenta. Los paneles de muro cortina, de unas mil cien libras cada uno, van al Nivel tres. El giro más corto cruza la losa del Nivel dos, justo encima de la cuadrilla de varilla. Ray quiere pasarlos por encima de ellos. Tú eres la persona competente, y la zona es tuya.`,
        sb: { visual: 'Storyline: elevación de Riverside, grúa, panel en grapas de izaje, cuadrilla de varilla en la losa del N2.', search: 'curtain wall panel crane lift', build: 'Ramificación en Storyline: 4 nodos de decisión, 3 finales. Variable SwingScore.' },
        nodes: {
          n1: { speaker: 'ray',
            text: `Ray: "Va a estar arriba treinta segundos. Pásala por encima de ellos. No les va a pasar nada; Bev es la mejor operadora que tenemos."`,
            choices: [
              { text: `"Por encima de gente no. Primero veamos la ruta. Andre, ¿Bev puede darle la vuelta por el lado oeste?"`, next: 'n2', tone: 'good',
                fb: `Tu decisión como persona competente. Empieza por la ruta: si hay un camino que mantiene la carga lejos de la gente, úsalo.`, cite: '1926.1425(a)' },
              { text: `"Está bien, pero griten '¡cuidado arriba!' cuando pase."`, next: 'nearmiss', tone: 'bad',
                fb: `Un grito no saca a nadie de la zona de caída. Están amarrando varilla, con la cabeza agachada.` },
              { text: `Detén todo el izaje y aléjate de Ray.`, next: 'n2', tone: 'ok',
                fb: `Detener es tu autoridad, y aquí aplica. Pero detener sin una solución solo vuelve a empezar la discusión. Trae un plan.`, cite: '1926.32(f)' }
            ] },
          n2: { speaker: 'andre',
            text: `Andre: "La ruta oeste agrega unos cuarenta pies de giro y no pasa por la losa, salvo el último tramo. El último tramo es el área de la cuadrilla de varilla por diez minutos más."`,
            choices: [
              { text: `Pídele al capataz de varilla que saque a sus dos hombres del último tramo durante los tres izajes, unos diez minutos, y ponle barricada.`, next: 'n3', tone: 'good',
                fb: `Cambiar la ruta y despejar el último tramo. Así cuidas el programa y a la cuadrilla.`, cite: '1926.1425(a)–(b)' },
              { text: `Deja que los de varilla sigan trabajando en el último tramo; es nomás el último tramo.`, next: 'nearmiss', tone: 'bad',
                fb: `"Nomás el último tramo" sigue estando debajo de la carga.` }
            ] },
          n3: { speaker: 'marco',
            text: `Marco por radio: "¿Por qué está parada la cuadrilla de la losa?" Ray te mira.`,
            choices: [
              { text: `"Diez minutos por tres paneles. Si uno cae en la losa, perdemos el día y tal vez a una persona. Regresan después del tercero."`, next: 'good', tone: 'good',
                fb: `Argumento de programa, argumento de costo y un tiempo definido. A eso Marco le puede decir que sí.` },
              { text: `"Porque OSHA lo dice."`, next: 'ok', tone: 'ok',
                fb: `Es cierto, pero es tu argumento más débil. Empieza por el tiempo y el riesgo.` }
            ] },
          nearmiss: { end: true, outcome: 'bad', title: 'La grapa que no aguantó',
            text: `En el segundo panel, el perno de una grapa de izaje se sale y el panel cae dos pies hasta que lo detiene la otra grapa. Se balancea fuerte, a diez pies por encima de dos trabajadores de varilla que nunca voltearon. Nadie sale herido. El izaje se para el resto de la mañana mientras Jordan investiga.`,
            cite: '1926.1425(a)–(b)' },
          ok: { end: true, outcome: 'ok', title: 'Bien hecho, mal explicado',
            text: `Los paneles van por la ruta oeste y el tramo queda despejado. Marco refunfuña una hora porque nadie le dijo por qué valían la pena diez minutos. La próxima vez, empieza por el programa.` },
          good: { end: true, outcome: 'good', title: 'Diez minutos, tres paneles, nadie debajo',
            text: `Los paneles aterrizan limpios por la ruta oeste. La cuadrilla de varilla regresa al tramo a las 10:58. Ray gruñe: "Ta bueno. Ruta oeste la próxima vez." Eso es un sí de Ray.`,
            cite: '1926.1425(a)' }
        } },

      { type: 'callout', variant: 'monday', title: 'Para el lunes',
        body: `La zona es tuya. Recorre la ruta de tu próximo izaje antes de la reunión antes del izaje. Marca por dónde va a pasar la carga, señala el radio de giro, nombra a quién despeja la zona de caída, y dile a la cuadrilla que vas a detener el izaje si algo de eso falla. Usa la lista de verificación antes del izaje.`,
        narration: `Para el lunes. La zona es tuya. Recorre la ruta antes de la reunión antes del izaje. Marca por dónde va la carga, señala el radio de giro y nombra a quién despeja la zona de caída. Dile a la cuadrilla que vas a detener el izaje si algo de eso falla. La lista de verificación viene ahora.` },

      { type: 'download', title: 'Lista de verificación antes del izaje',
        desc: `Líneas eléctricas, radio de giro, zona de caída, cabos guía, señales y la parada en una sola hoja.`,
        file: 'jobaids/pre-lift-checklist.html', pdf: 'jobaids/pdf/pre-lift-checklist.pdf' },

      { type: 'video', media: 'vid_m6_powerline',
        caption: `Contacto de una grúa con una línea eléctrica aérea (video en inglés).`,
        watchFor: `Cuenta las medidas de este módulo que faltaban antes del contacto.`,
        sb: { visual: 'Video de YouTube incrustado con imagen de portada.', search: 'n/a (web video)', build: 'Rise: Multimedia > Insertar (Embed).' } }
    ] }
  ],

  kc: { title: 'Repaso de conocimientos: la zona de izaje', questions: [
    { question: `Estás armando la zona de izaje. La compañía de luz no te ha dicho el voltaje de una línea cerca del radio de trabajo de la grúa. ¿Qué distancia planeas?`,
      options: [
        { text: `20 pies, y tratas la línea como energizada`, correct: true, fb: `Sin voltaje confirmado no hay Tabla A. Veinte pies, y supón que está viva.` },
        { text: `10 pies, porque la mayoría de las líneas de distribución son de menos de 50 kV`, correct: false, fb: `La Tabla A necesita el voltaje que da la compañía de luz.` },
        { text: `Lo que le parezca cómodo al operador`, correct: false, fb: `La distancia la fija la regla, no la comodidad.` }
      ],
      explain: `Hasta 350 kV, mantén 20 pies a menos que hayas determinado el voltaje y uses la distancia de la Tabla A. Supón que las líneas están energizadas.`, cite: '1926.1408(a)(2), (e)' },
    { question: `Si usas la Opción 2 (mantener 20 pies), ¿qué conjunto de medidas se requiere?`,
      options: [
        { text: `Reunión de planeación, cabos guía no conductores, línea de advertencia/barricada/letreros visibles con banderines, y al menos uno de estos: alarma de proximidad, observador dedicado, advertencia de alcance, limitador de alcance, eslabón aislante`, correct: true, fb: `Ese es el conjunto completo de prevención de invasión.` },
        { text: `Solo un observador dedicado`, correct: false, fb: `El observador es una opción para la "medida más", no el conjunto completo.` },
        { text: `Solo un letrero de advertencia en la cabina`, correct: false, fb: `No basta por sí solo.` }
      ],
      explain: `Prevención de invasión: reunión, cabos guía no conductores, línea de advertencia/barricada/letreros, y al menos un dispositivo más o un observador.`, cite: '1926.1408(b)' },
    { question: `¿Quién puede estar en la zona de caída de una viga de techo suspendida? (Selecciona todas las que apliquen.)`, multi: true,
      options: [
        { text: `El conector que hace la conexión inicial`, correct: true, fb: `Excepción permitida.` },
        { text: `Un trabajador que desengancha la carga`, correct: true, fb: `Excepción permitida.` },
        { text: `El señalero, para ver mejor`, correct: false, fb: `Las señales se hacen desde fuera de la zona de caída.` },
        { text: `Un trabajador que cruza hacia la oficina móvil`, correct: false, fb: `Mándalo por otra ruta o detén el izaje.` }
      ],
      explain: `Solo quienes enganchan, desenganchan o guían la carga, hacen la conexión inicial o manejan un bote de concreto; con la carga aparejada por un aparejador calificado y pestillos de cierre automático.`, cite: '1926.1425(b)–(c)' },
    { question: `Dee tiene que ir detrás de la grúa a recoger un cabo guía, donde Bev no la ve. Como persona competente, ¿qué te aseguras de que pase primero?`,
      options: [
        { text: `Se le avisa a Bev, y no gira hasta que una señal acordada de antemano confirme que Dee ya salió`, correct: true, fb: `Esa es la protección del radio de giro.` },
        { text: `Dee se mueve rápido entre giros`, correct: false, fb: `Calcularle el tiempo al contrapeso es como la gente queda prensada.` },
        { text: `Nada; la barricada es suficiente`, correct: false, fb: `La barricada mantiene a la gente afuera. Para entrar, el operador tiene que saberlo.` }
      ],
      explain: `Antes de entrar a un área de peligro fuera de la vista, se le informa al operador; no hay giro hasta que un sistema acordado de antemano confirme que el trabajador está a salvo.`, cite: '1926.1424(a)(3)' }
  ] }
});
