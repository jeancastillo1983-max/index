/* ==========================================================================
   Module 7 — Daily inspection and changing conditions (35 min)
   Build: Storyline (after-the-storm hotspot, log review, remove-the-crew call) + Rise.
   Facts: docs/excavation-cp/BUILD-SPEC.md §7 (1926.651(k), (h); App. A).
   ========================================================================== */
COURSE.addModule({
  id: 'm7', num: 7, title: 'Inspección diaria y condiciones que cambian', minutes: 35,
  build: 'Storyline + Rise',
  tagline: 'La zanja que revisaste ayer no es la zanja que tienes enfrente.',
  objectives: [
    'Inspeccionar la excavación, las áreas cercanas y el sistema de protección antes de empezar el trabajo, cuando haga falta durante el turno y después de cada lluvia o de cualquier evento que aumente el peligro.',
    'Reconocer las señales de advertencia de un posible derrumbe o de una falla del sistema de protección.',
    'Sacar a los trabajadores expuestos cuando haya señales de un posible derrumbe y no dejarlos entrar hasta que se corrija.',
    'Llenar el registro diario de inspección de excavaciones de Upchurch para que demuestre lo que revisaste.'
  ],
  citations: ['1926.651(k)(1)', '1926.651(k)(2)', '1926.651(h)', '1926.651(j)(2)', '1926.652(g)', '1926 Subpart P App. A'],
  jobAids: [{
    title: 'Lista de verificación de la inspección diaria de excavaciones', file: 'jobaids/daily-excavation-inspection.html', pdf: 'jobaids/pdf/daily-excavation-inspection.pdf',
    desc: 'La inspección antes del trabajo, durante el turno y después de la lluvia en una sola página, con las señales para "sacarlos ya" y una línea para firmar.'
  }],

  lessons: [
    /* ------------------------------------------------------------------ */
    {
      id: 'm7-l1', title: 'Cuándo y qué inspeccionas', minutes: 10,
      blocks: [
        { type: 'hero', kicker: 'Módulo 7 · Inspección diaria', title: 'La zanja de ayer ya no existe',
          text: 'En la noche la tierra se seca, se agrieta, se empapa, se sacude y se desliza. La zanja que tienes enfrente esta mañana es una zanja nueva hasta que la revises.',
          narration: 'En la noche la tierra se seca, se agrieta, se empapa, se sacude y se desliza. La zanja que tienes enfrente esta mañana es una zanja nueva hasta que la revises.',
          sb: { visual: 'Foto: persona competente en el labio de una zanja apuntalada al amanecer, con portapapeles en la mano y todo su equipo de protección.', search: 'construction worker inspecting trench morning', build: 'Bloque Banner de Rise.' } },

        { type: 'dialogue', title: '6:40 a. m. — lateral pluvial, lote norte', lines: [
          { speaker: 'nina', text: 'La caja está donde la dejamos. Voy a bajar a terminar la junta.' },
          { speaker: 'tasha', text: 'Dame cinco minutos primero.' },
          { speaker: 'ray', text: 'La revisaste ayer a las tres. No pasó nada en la noche.' }
        ],
          narration: 'Seis y cuarenta en el lateral pluvial. Nina quiere bajar a terminar una junta. Ray dice que Tasha la revisó ayer a las tres, y que no pasó nada en la noche.',
          sb: { visual: 'Nina arriba de la escalera, Ray con su café, Tasha con el portapapeles; caja de zanja en una zanja de arcilla.', search: 'trench box pipe crew morning', build: 'Diapositiva de diálogo en Storyline, 3 estados de globo.' } },

        { type: 'mcq', id: 'm7-decide-morning',
          question: 'Nina está arriba de la escalera. Tasha inspeccionó la zanja ayer en la tarde. ¿Qué tiene que pasar antes de que Nina baje?',
          options: [
            { text: 'Nada nuevo. La inspección de ayer cubre el turno.', correct: false,
              fb: 'Las inspecciones son diarias y antes de empezar el trabajo. Lo de ayer en la tarde no te dice nada de las seis horas de oscuridad que pasaron.' },
            { text: 'Tasha inspecciona la zanja, el área alrededor y la caja antes de que nadie entre.', correct: true,
              fb: 'Correcto. Antes de empezar el trabajo, todos los días, la persona competente. Y luego otra vez cuando haga falta durante el turno.' },
            { text: 'Nina le echa un ojo desde la escalera y decide.', correct: false,
              fb: 'Los ojos de Nina ayudan, pero la inspección diaria le toca a la persona competente. No se la puedes pasar al primero que baje.' }
          ],
          explain: 'Una persona competente inspecciona la excavación, las áreas cercanas y los sistemas de protección todos los días, antes de empezar el trabajo y cuando haga falta durante el turno.',
          cite: '1926.651(k)(1)',
          narration: 'Nina está arriba de la escalera. ¿Qué tiene que pasar antes de que baje?' },

        { type: 'timeline', items: [
          { label: 'Antes del trabajo', title: 'Todos los días, antes de que alguien entre', body: 'La primera revisión del día. Nadie entra hasta que tú la hayas recorrido.' },
          { label: 'Durante el turno', title: 'Cuando haga falta', body: 'Cuando la zanja se hace más honda, se mueve la caja, se estaciona un camión cerca, cambia el clima o la tierra se ve distinta.' },
          { label: 'Después de la lluvia', title: 'Después de cada lluvia', body: 'El agua cambia el suelo rápido. Vuelve a inspeccionar antes de que entren otra vez, aunque la cuadrilla esté esperando en la troca.' },
          { label: 'Después de un evento', title: 'Cualquier cosa que aumente el peligro', body: 'Un deshielo, una fuente de vibración cerca, una fuga en una línea de agua, un desprendimiento, un casi accidente, una carga pesada cerca del borde.' }
        ],
          narration: 'Inspeccionas en cuatro momentos. Antes del trabajo, todos los días. Cuando haga falta durante el turno. Después de cada lluvia. Y después de cualquier cosa que empeore el peligro: un deshielo, vibración, una fuga, un desprendimiento, un casi accidente.',
          sb: { visual: 'Línea de tiempo horizontal, íconos de reloj, nube de lluvia para después de la lluvia.', search: 'n/a', build: 'Bloque Timeline de Rise (4 elementos).' } },

        { type: 'callout', variant: 'receipt', cite: '1926.651(k)(1)',
          body: 'Todos los días, antes de empezar el trabajo, cuando haga falta durante el turno y después de cada lluvia o de cualquier otro evento que aumente el peligro. Es obligatorio siempre que se pueda esperar razonablemente que haya trabajadores expuestos.',
          narration: 'El respaldo: todos los días, antes del trabajo, cuando haga falta, y después de cada lluvia o de cualquier otro evento que aumente el peligro. Aplica siempre que puedas esperar razonablemente que alguien esté expuesto.' },

        { type: 'accordion', items: [
          { title: 'La excavación', body: 'Paredes y caras: grietas, abombamientos, desprendimientos, descascarado, agua que se filtra, tierra que se ve distinta que ayer. El fondo: agua, partes blandas, levantamiento o ebullición.' },
          { title: 'Las áreas cercanas', body: 'De dos a tres veces la profundidad de la zanja hacia atrás del borde: grietas de tensión, material excavado y materiales a 2 pies como mínimo, equipo y tráfico, banquetas, cimientos, servicios públicos.' },
          { title: 'El sistema de protección', body: 'Caja o apuntalamiento donde debe estar, con capacidad para esta profundidad y este suelo, sin daños, sin moverse, huecos rellenados, escalera adentro. Los taludes todavía en el ángulo que cortaste.' },
          { title: 'El aire y el agua', body: 'Atmósfera probada donde se pueda poner mala. Bombas funcionando y vigiladas. Escurrimientos desviados lejos del borde.' }
        ],
          narration: 'Inspecciona tres lugares, más el aire y el agua. La excavación misma. Las áreas cercanas, bien atrás del borde. Y el sistema de protección. Luego revisa el aire y el agua.',
          sb: { visual: 'Cada panel con un pequeño ícono en corte: pared, superficie, caja, medidor de gases.', search: 'trench inspection', build: 'Acordeón de Rise (4 paneles).' } },

        { type: 'callout', variant: 'field-check', title: 'Revisión en campo',
          body: 'En tu última zanja, ¿el primero que entró lo hizo antes o después de que una persona competente la revisara esa mañana? Sé honesto.',
          input: true,
          narration: 'Revisión en campo. En tu última zanja, ¿el primero que entró lo hizo antes o después de que una persona competente la revisara esa mañana? Sé honesto contigo mismo.' }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'm7-l2', title: 'Después de la tormenta', minutes: 12,
      blocks: [
        { type: 'text', heading: 'Una pulgada de lluvia en la noche',
          body: ['El lateral pluvial tiene 7 pies de hondo en arcilla, con la caja adentro. Llovió fuerte de la medianoche a las cinco.',
                 'El agua ablanda la arcilla, abre grietas, le pone peso al material excavado y empuja las paredes. Una cara que aguantó toda la semana puede caerse la primera mañana calurosa.'],
          narration: 'El lateral pluvial tiene siete pies de hondo en arcilla, con la caja adentro. Llovió fuerte de la medianoche a las cinco. El agua ablanda la arcilla, abre grietas, le pone peso al material excavado y empuja las paredes. Una cara que aguantó toda la semana puede caerse la primera mañana calurosa.' },

        { type: 'quote', speaker: 'ray', mood: 'pushback',
          text: 'Llovió. Es arcilla. No va a pasar nada. Sácale el agua y mételos, que se nos va el día.',
          narration: 'Llovió. Es arcilla. No va a pasar nada. Sácale el agua y mételos, que se nos va el día.' },

        { type: 'hotspot', id: 'm7-rain', scene: 'lateral-rain', title: 'Encuentra el peligro: el lateral después de la tormenta',
          intro: 'La misma zanja del Módulo 4, la mañana después de la tormenta. Toca cada señal de que esta zanja no está lista para la gente. Algunas cosas están bien. Luego ordena las tres que atenderías primero.',
          timeLimit: 90, minFind: 4, rank: true,
          hazards: ['sloughing-face', 'crack-widened', 'water-in-box', 'bulging-wall', 'spoil-slid', 'box-shifted'],
          narration: 'La misma zanja, la mañana después de la tormenta. Toca cada señal de que esta zanja no está lista para la gente. Algunas cosas están bien. Luego ordena las tres que atenderías primero.',
          sb: { visual: 'Escena ilustrada assets/art/scene-lateral-rain.svg (1600×900). Regiones de content/scenes.js "lateral-rain". Distractores ladder-ok, pump-running-ok.', search: 'n/a (custom illustration)',
                build: 'Storyline: una diapositiva, 6 formas de zona activa + 2 distractores. Variable M7_RainFound (número). Temporizador suave de 90 s. Estado de encontrado + capa por qué/corrección/cita por cada peligro. Cuando M7_RainFound ≥ 4 o se acaba el tiempo: capa de ordenar (arrastrar las 3 principales).' } },

        { type: 'accordion', items: [
          { title: 'Grietas de tensión', body: 'Grietas paralelas al borde, casi siempre un poco atrás del labio. Una grieta que se abre quiere decir que la pared se está separando. Saca a la gente y luego corta en talud o apuntala.' },
          { title: 'Abombamiento', body: 'Una cara que empuja hacia la zanja. La tierra de atrás se está moviendo. Afuera ya.' },
          { title: 'Desprendimiento y descascarado', body: 'Pedazos o capas que se caen de la cara. Primero pedazos chicos, luego grandes.' },
          { title: 'Ebullición o levantamiento en el fondo', body: 'Agua y tierra que empujan desde abajo, o el piso que se levanta. El suelo está perdiendo soporte debajo de la caja o del apuntalamiento.' },
          { title: 'Agua que se filtra', body: 'Si el agua se filtra libremente de una cara, ese suelo es tipo C. Vuelve a clasificar antes de confiar en el talud o en la capacidad de la caja de ayer.' },
          { title: 'Material que se asienta, caja que se mueve', body: 'Material excavado que se hunde o se desliza hacia el borde; una caja que se ladeó o abrió un hueco. Las cargas cambiaron. Tu plan también.' }
        ],
          narration: 'Conoce las señales de advertencia. Grietas de tensión. Abombamiento. Desprendimiento y descascarado. Ebullición o levantamiento en el fondo. Agua que se filtra de una cara, que hace que ese suelo sea tipo C. Material excavado que se asienta y una caja que se movió.',
          sb: { visual: 'Una pequeña ilustración en corte por cada señal.', search: 'trench wall tension crack', build: 'Acordeón de Rise (6 paneles); alternativa en Storyline: gráfico con etiquetas sobre un corte de zanja.' } },

        { type: 'scenario', id: 'm7-remove', title: 'Sácalos',
          intro: '8:10 a. m. Diste el visto bueno a la zanja después de bombearla. Nina y Dee están en la caja colocando tubo. Vuelves a recorrer el labio.',
          start: 'n1',
          narration: 'Ocho y diez. Diste el visto bueno a la zanja después de bombearla. Nina y Dee están en la caja colocando tubo. Vuelves a recorrer el labio.',
          sb: { visual: 'Recorte de scene-lateral-rain.svg: grieta fina nueva a 3 pies del borde norte, junto al extremo de la caja.', search: 'trench crack edge', build: 'Ramificación en Storyline: 2 decisiones, 3 finales. Variable M7_Remove.' },
          nodes: {
            n1: { speaker: 'tasha', art: 'assets/art/scene-lateral-rain.svg',
              text: 'Se abrió una grieta nueva como a 3 pies del borde norte, a lo largo del extremo abierto de la caja. A las 7:30 no estaba. Nina: "Estamos dentro de la caja. Estamos bien."',
              choices: [
                { text: 'Sacar a las dos ahora, por la escalera de adentro de la caja. Nadie vuelve a entrar hasta que se corrija.', next: 'n2', tone: 'good',
                  fb: 'Correcto. Si hay señales de un posible derrumbe, los trabajadores expuestos salen. La caja ayuda, pero la grieta está en su extremo abierto y no sabes qué tan grande se va a hacer.', cite: '1926.651(k)(2)' },
                { text: 'Dejarlas en la caja y decirles que se alejen del extremo abierto.', next: 'endok', tone: 'ok',
                  fb: 'La caja protege a la gente que está adentro, si tiene la capacidad correcta y está bien colocada. Pero la grieta dice que el suelo de al lado se está moviendo. Primero afuera, luego decides.', cite: '1926.651(k)(2)' },
                { text: 'Marcar la grieta con pintura y revisarla otra vez a la hora de la comida.', next: 'endbad', tone: 'bad',
                  fb: 'Ver cómo crece una grieta con dos personas abajo no es un control. Sácalas.', cite: '1926.651(k)(2)' }
              ] },
            n2: { speaker: 'marco',
              text: 'Marco por el radio: "¿Cuánto tiempo? El inspector viene a las diez a ver la cama del tubo."',
              choices: [
                { text: '"Treinta minutos. Wes corta en talud el lado norte y mueve el material, yo vuelvo a inspeccionar y luego entran otra vez. Llegas a las diez."', next: 'endgood', tone: 'good',
                  fb: 'Corrección concreta, tiempo concreto, nueva inspección antes de volver a entrar. Con esa respuesta un superintendente puede trabajar.', cite: '1926.651(k)(1); 1926.651(k)(2)' },
                { text: '"No sé. A lo mejor el resto del día."', next: 'endok', tone: 'ok',
                  fb: 'Seguro, pero vago. Dale la corrección y el tiempo, y vas a tener su ayuda en vez de su resistencia.', cite: '1926.651(k)(2)' }
              ] },
            endgood: { end: true, outcome: 'good', title: 'Afuera, corregido, adentro otra vez',
              text: 'Se cortó en talud el lado norte, el material se movió a 4 pies del borde y la grieta se revisó otra vez y se anotó en el registro. Nina estaba de vuelta en la junta a las 8:45. El inspector no encontró nada que anotar.', cite: '1926.651(k)(2)' },
            endok: { end: true, outcome: 'ok', title: 'Nadie salió herido. Esta vez.',
              text: 'La grieta aguantó. Pero cuando la persona competente ve señales de un posible derrumbe, la gente expuesta sale hasta que se corrija. "Aléjense de ese extremo" es una esperanza, no una precaución.', cite: '1926.651(k)(2)' },
            endbad: { end: true, outcome: 'bad', title: 'La grieta no esperó a la comida',
              text: 'A las 10:20 el labio norte se deslizó hacia el extremo abierto de la caja. Nina estaba dentro de la caja y salió. El tubo quedó sepultado y se perdió el día. Primero afuera, siempre.', cite: '1926.651(k)(2)' }
          } },

        { type: 'callout', variant: 'receipt', cite: '1926.651(k)(2)',
          body: 'Cuando la persona competente encuentra señales de un posible derrumbe, de una falla del sistema de protección, de una atmósfera peligrosa o de otra condición peligrosa, se saca a los trabajadores expuestos hasta que se tomen las precauciones.',
          narration: 'El respaldo. Cuando encuentras señales de un posible derrumbe, de un sistema que está fallando, de aire malo o de otro peligro, la gente expuesta sale hasta que se corrija. No es una sugerencia. Es tu obligación.' },

        { type: 'callout', variant: 'tip', title: 'Agua que sí puedes controlar',
          body: ['Desvía los escurrimientos con un bordo o una cuneta antes de la lluvia, no después.',
                 'Si las bombas están funcionando, alguien las está vigilando. Una persona competente supervisa el desagüe.',
                 'Nadie trabaja en agua que se está acumulando sin las precauciones correctas.'],
          cite: '1926.651(h)',
          narration: 'Agua que sí puedes controlar. Desvía los escurrimientos con un bordo o una cuneta antes de que llueva. Si las bombas están funcionando, alguien las está vigilando. Y nadie trabaja en agua que se está acumulando sin las precauciones correctas.' }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'm7-l3', title: 'Encuentra los errores en el registro', minutes: 13,
      blocks: [
        { type: 'poll', id: 'm7-poll-paper',
          question: '¿OSHA te exige anotar por escrito tu inspección diaria de la excavación?',
          options: [
            { label: 'Sí, en un formulario de OSHA', pct: 41 },
            { label: 'Sí, en cualquier formulario', pct: 33 },
            { label: 'No', pct: 26 }
          ],
          note: 'Respuesta: no. La Subparte P exige la inspección, no el papeleo. Upchurch exige un registro escrito en cada excavación, todos los días, porque nadie cree en una inspección que no puedes demostrar.',
          narration: 'Encuesta rápida. ¿OSHA te exige anotar por escrito tu inspección diaria de la excavación?' },

        { type: 'text', heading: 'Por qué Upchurch la quiere por escrito',
          body: ['OSHA exige la inspección. Upchurch exige el registro. Muestra quién revisó, cuándo, qué encontró y qué hizo al respecto.',
                 'Si el registro no contesta esas cuatro preguntas, no protege a nadie, ni a ti.'],
          narration: 'OSHA exige la inspección. Upchurch exige el registro. Muestra quién revisó, cuándo, qué encontró y qué hizo al respecto. Si el registro no contesta esas cuatro preguntas, no protege a nadie, ni a ti.' },

        { type: 'checkreview', id: 'm7-log', title: 'Encuentra lo que está mal en el registro de esta semana',
          intro: 'Este es el registro diario de excavaciones de Riverside para el lateral pluvial y la conexión en la calle. Cinco entradas tienen un problema. Toca cada fila que no firmarías.',
          columns: ['Fecha / hora', 'Excavación', 'Profundidad', 'Suelo', 'Sistema de protección', 'Notas', 'Inspector'],
          rows: [
            { cells: ['Lun 6:35', 'Lateral pluvial', '6 pies', 'B (arcilla fisurada)', 'Escudo, capacidad 10 pies, tipo B', 'Material a 3 pies, escalera en la caja', 'Tasha (PC)'] },
            { cells: ['Mar 7:20', 'Lateral pluvial', '7 pies', 'B', 'Escudo, capacidad 10 pies, tipo B', 'Cuadrilla adentro desde las 6:45', 'Tasha (PC)'],
              error: { text: 'Se inspeccionó 35 minutos después de que entró la cuadrilla. La inspección va antes de empezar el trabajo, no después.', cite: '1926.651(k)(1)' } },
            { cells: ['Mar 1:15', 'Conexión en la calle', '9 pies', 'A', 'Escudo, capacidad 12 pies', 'Relleno viejo bajo el asfalto, carril de tráfico abierto', 'Tasha (PC)'],
              error: { text: 'Un relleno previamente removido con vibración de tráfico nunca es tipo A. Es tipo C hasta que una clasificación correcta diga otra cosa.', cite: '1926 Subpart P App. A (b)' } },
            { cells: ['Mié 6:30', 'Lateral pluvial', '7 pies', 'B', 'Escudo, capacidad 10 pies, tipo B', 'Material como a 1 pie del borde, OK', 'Tasha (PC)'],
              error: { text: 'Material a 1 pie del borde no está bien. Los materiales van a 2 pies como mínimo, o usas dispositivos de retención.', cite: '1926.651(j)(2)' } },
            { cells: ['Jue 6:30', 'Lateral pluvial', '7 pies', 'B', 'Escudo, capacidad 10 pies, tipo B', 'Seco, sin cambios. 1 pulg. de lluvia de 12 a 5 a. m.', 'Dee'],
              error: { text: 'Dos problemas: una aprendiz firmó la inspección de la persona competente, y después de una pulgada de lluvia, "sin cambios" sin notas sobre agua, grietas o suelo no es una inspección.', cite: '1926.651(k)(1)' } },
            { cells: ['Vie 6:40', 'Conexión en la calle', '11 pies', 'C', 'Escudo, capacidad 8 pies, tipo C', 'Escalera en la caja, atmósfera probada OK', 'Tasha (PC)'],
              error: { text: 'Un escudo con capacidad de 8 pies en una zanja de 11 pies. Los datos tabulados del fabricante fijan la profundidad. Consigue una caja con capacidad para esta profundidad y este suelo.', cite: '1926.652(c)(2); 1926.652(g)(1)(i)' } },
            { cells: ['Vie 6:50', 'Lateral pluvial', '7 pies', 'C (cara norte con filtración)', 'Escudo, capacidad 10 pies, tipo C', 'Reclasificado, bomba funcionando y vigilada', 'Tasha (PC)'] },
            { cells: ['Vie 11:30', 'Lateral pluvial', '7 pies', 'C', 'Escudo, capacidad 10 pies, tipo C', 'Reinspeccionado después de mover la caja; cuadrilla afuera durante el movimiento', 'Tasha (PC)'] }
          ],
          findCount: 5,
          narration: 'Este es el registro diario de excavaciones de Riverside para el lateral pluvial y la conexión en la calle. Cinco entradas tienen un problema. Toca cada fila que no firmarías.',
          sb: { visual: 'Registro estilo portapapeles en el formulario diario de excavaciones de Upchurch; las filas marcadas llevan una marca roja en el margen.', search: 'inspection log clipboard construction', build: 'Storyline: cada fila es un botón con estado Seleccionado; Enviar compara con las 5 filas con error (variables V/F R2, R3, R4, R5, R6). La capa de retroalimentación lista cada error no encontrado con su razón y cita. Alternativa en Rise: Labeled graphic sobre una imagen del registro.' } },

        { type: 'callout', variant: 'note', title: 'Cómo se ve una buena entrada',
          body: 'La hora, antes de empezar el trabajo. La profundidad. El tipo de suelo y por qué. El sistema y su capacidad. Lo que cambió. Lo que hiciste al respecto. Tu nombre como persona competente.',
          narration: 'Una buena entrada tiene la hora, antes de empezar el trabajo. La profundidad. El tipo de suelo y por qué. El sistema y su capacidad. Lo que cambió y lo que hiciste al respecto. Y tu nombre como persona competente.' },

        { type: 'callout', variant: 'monday', title: 'Para el lunes',
          body: 'Imprime la lista de verificación de la inspección diaria y tenla en el portapapeles de tu troca. Llénala antes de que alguien baje, todas las mañanas y después de cada lluvia. Fírmala tú.',
          narration: 'Para el lunes. Imprime la lista de verificación de la inspección diaria y tenla en el portapapeles de tu troca. Llénala antes de que alguien baje, todas las mañanas y después de cada lluvia. Fírmala tú.' },

        { type: 'download', title: 'Lista de verificación de la inspección diaria de excavaciones',
          desc: 'Revisiones antes del trabajo, durante el turno y después de la lluvia, las señales para sacarlos y una línea para firmar.',
          file: 'jobaids/daily-excavation-inspection.html', pdf: 'jobaids/pdf/daily-excavation-inspection.pdf' }
      ]
    }
  ],

  kc: {
    title: 'Repaso de conocimientos del Módulo 7',
    questions: [
      { id: 'm7-kc1', question: '¿Cuándo tiene que inspeccionar la persona competente una excavación donde va a trabajar gente?',
        options: [
          { text: 'Todos los días antes de empezar, cuando haga falta durante el turno y después de cada lluvia o evento que aumente el peligro', correct: true, fb: 'Correcto. Todas esas.' },
          { text: 'Una vez, cuando se abre la zanja', correct: false, fb: 'Las condiciones cambian todos los días. La inspección también.' },
          { text: 'Cada semana, y después de la lluvia', correct: false, fb: 'Cada semana es muy poco. Es todos los días, antes del trabajo.' }
        ],
        explain: 'Inspecciones diarias antes de empezar el trabajo, cuando haga falta durante el turno y después de cada lluvia o de cualquier otro evento que aumente el peligro.',
        cite: '1926.651(k)(1)' },
      { id: 'm7-kc2', question: 'A las 9 a. m. ves una grieta de tensión nueva a 3 pies del borde, junto a donde dos trabajadores están colocando tubo. ¿Qué haces primero?',
        options: [
          { text: 'Sacar a los trabajadores del área peligrosa', correct: true, fb: 'Correcto. Primero afuera, luego lo corriges.' },
          { text: 'Marcarla y vigilarla', correct: false, fb: 'Vigilarla no protege a nadie que esté abajo.' },
          { text: 'Llamar al gerente de seguridad y esperar instrucciones', correct: false, fb: 'Llama, sí, pero después de que salgan. Sacarlos es decisión tuya.' }
        ],
        explain: 'Cuando la persona competente encuentra señales de un posible derrumbe, se saca a los trabajadores expuestos hasta que se tomen las precauciones.',
        cite: '1926.651(k)(2)' },
      { id: 'm7-kc3', question: 'Durante la noche, el agua empezó a filtrarse libremente de la cara de una zanja que clasificaste como tipo B. ¿Qué cambia?',
        options: [
          { text: 'Nada. La clasificación se hace una sola vez.', correct: false, fb: 'La clasificación sigue a las condiciones. Vuelve a revisar cuando cambian.' },
          { text: 'Ese suelo ahora es tipo C, así que revisa otra vez el talud o la capacidad de la caja antes de que alguien entre', correct: true, fb: 'Correcto. El suelo con agua que se filtra libremente es tipo C.' },
          { text: 'Solo cambia el plan de bombeo', correct: false, fb: 'Bombear ayuda, pero el tipo de suelo y la protección también tienen que coincidir.' }
        ],
        explain: 'El suelo del que se filtra agua libremente es tipo C. Vuelve a clasificar cuando cambian las condiciones.',
        cite: '1926 Subpart P App. A (b)' },
      { id: 'm7-kc4', question: '¿Cuál afirmación sobre el registro escrito de la inspección es verdadera?',
        options: [
          { text: 'OSHA lo exige en un formulario federal específico', correct: false, fb: 'No existe un formulario federal.' },
          { text: 'OSHA exige la inspección; Upchurch exige el registro escrito', correct: true, fb: 'Correcto. El registro es política de la empresa, y demuestra que la inspección se hizo.' },
          { text: 'Nadie necesita registro si la zanja tiene menos de 5 pies', correct: false, fb: 'Upchurch registra cada excavación donde trabaja gente.' }
        ],
        explain: 'La Subparte P exige inspecciones diarias por una persona competente; no exige un registro escrito. La política de Upchurch sí lo exige.',
        cite: '1926.651(k)(1)' }
    ]
  }
});
