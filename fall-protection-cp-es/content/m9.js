/* ==========================================================================
   Module 9 — Capstone: one shift at Riverside (20 min · Storyline)
   One scored branching shift, ~10 decisions from the 6:30 huddle to the end
   of the day. Mistakes compound: a bad call opens a harder consequence node.
   Every choice carries score, area (m3–m8) and cite for the debrief scorecard.
   Max score: 100 (10 decisions × 10).
   ========================================================================== */
COURSE.addModule({
  id: 'm9', num: 9, title: 'Prueba final práctica: un turno en Riverside', minutes: 20,
  build: 'Storyline',
  tagline: 'Diez decisiones. Un turno. Todo lo que tienes.',
  hero: 'img_m9_hero',
  objectives: [
    'Aplicar decisiones de reconocimiento de peligros, selección de sistemas, inspección, rescate y paro del trabajo en un solo escenario continuo.'
  ],
  citations: ['29 CFR 1926.32(f)', '29 CFR 1926.501(b)(1), (b)(2), (b)(4), (b)(14)', '29 CFR 1926.502(d)(15), (d)(16), (d)(19), (d)(20), (d)(21), (d)(23)', '29 CFR 1926.502(f), (h)', '29 CFR 1926.503', 'ANSI/ASSP Z359.2'],
  lessons: [

    /* ------------------------------------------------------------------ */
    { id: 'm9-l1', title: 'El turno', minutes: 14, blocks: [
      { type: 'hero', kicker: 'Módulo 9 · Prueba final práctica', title: 'Un turno en Riverside',
        text: `Jueves. Un colado de losa en el Nivel 3, techadores en el borde después del almuerzo, un subcontratista de muro cortina en el Nivel 2. Tú eres la persona competente.`,
        media: 'img_m9_hero',
        narration: `Llegamos. Un turno completo en Riverside, desde la reunión de arranque de las seis y media hasta el final del día. Un colado en el Nivel 3, techadores en el borde después del almuerzo, una cuadrilla de muro cortina en el Nivel 2. Tú eres la persona competente. Nadie te va a decir de qué módulo viene cada pregunta.`,
        sb: { visual: 'Foto amplia: edificio de acero y concreto al amanecer, 4 pisos.', search: 'building under construction sunrise steel frame', build: 'Rise: Banner; bloque de prueba final de Storyline incrustado abajo.' } },

      { type: 'text', heading: 'Cómo funciona',
        body: [`Unas diez decisiones. Cada una tiene puntos. Una mala decisión no termina el turno; hace más difícil la siguiente, igual que en un día de verdad.`,
               `Al final recibes una tarjeta de resultados con cada decisión, la razón y el comprobante.`],
        narration: `Unas diez decisiones. Cada una con puntos. Una mala decisión no termina el turno. Hace más difícil la siguiente, igual que en un día de verdad. Cuando termines, vas a recibir una tarjeta de resultados con cada decisión que tomaste, por qué importaba y la cita que la respalda.` },

      { type: 'charintro', characters: ['ray', 'tasha', 'dee', 'marco'] },

      { type: 'scenario', id: 'm9-capstone', title: 'Prueba final práctica: un turno en Riverside', scored: true,
        intro: `Jueves en Riverside. Tú eres la persona competente. Toma las decisiones.`,
        start: 'd1',
        narration: `Seis y media de la mañana. El café está caliente, los camiones están programados y la cuadrilla te está mirando. Adelante.`,
        sb: { visual: 'Reutiliza escenas: scene-deck.svg (losa del N3), scene-shaft.svg (aberturas del N2), scene-roof.svg (techo). Etiqueta de hora del día en cada decisión; el conteo de puntos se oculta hasta el resumen.', search: 'construction site morning huddle; concrete deck pour; roofing crew', build: 'Storyline: una escena, ~16 diapositivas. Variable numérica CapScore (+puntos de la opción). Variables de texto Area_m3..m8 para el resumen. Las diapositivas de consecuencia (d2x, d5x) solo se alcanzan desde opciones malas/regulares. La diapositiva de resumen lista cada decisión con puntos, área y cita (resultados de Storyline + tabla personalizada).' },
        nodes: {
          d1: { speaker: 'tasha',
            text: `6:30 a. m., reunión de arranque. Hoy: colado del Nivel 3 en la sección norte, los techadores empiezan el perímetro después del almuerzo, subcontratista de muro cortina en el Nivel 2. Tienes dos minutos. ¿En qué los usas?`,
            choices: [
              { text: `Decir en voz alta la protección contra caídas de cada tarea, nombrar quién maneja la plataforma elevadora si hace falta un rescate, y pedirle a Dee que repita su punto de anclaje.`, next: 'd2', tone: 'good', score: 10, area: 'm8', cite: '1926.503(a)',
                fb: `Asignaciones concretas más repetición. Dos minutos que rinden todo el día.` },
              { text: `Repasar la secuencia del colado y terminar con “Cuídense allá arriba”.`, next: 'd2', tone: 'ok', score: 4, area: 'm8', cite: '1926.503(a)',
                fb: `El plan del colado sirve. “Cuídense” no es un plan de protección contra caídas.` },
              { text: `Saltártela. Vamos dos semanas atrasados.`, next: 'd2', tone: 'bad', score: 0, area: 'm8', cite: '1926.503(a)',
                fb: `La reunión de arranque es la herramienta de seguridad más barata de la obra. Saltártela te cuesta después.` }
            ] },

          d2: { speaker: 'tasha', art: 'assets/art/scene-deck.svg',
            text: `6:50 a. m. Losa del Nivel 3. Tienes diez minutos antes de que se instale la bomba. ¿Por dónde caminas primero?`,
            choices: [
              { text: `Los bordes y aberturas que cambiaron desde ayer: la sección norte donde quitaron la cimbra, y la ruta que va a seguir la manguera de la bomba sobre el barandal.`, next: 'd3', tone: 'good', score: 10, area: 'm3', cite: '1926.32(f)',
                fb: `Peligros existentes y previsibles. Miraste donde el trabajo de hoy va a cambiar la obra.` },
              { text: `Toda la losa, la misma ruta de todos los días.`, next: 'd3', tone: 'ok', score: 5, area: 'm3', cite: '1926.32(f)',
                fb: `Mejor que nada, pero una ruta fija pasa de largo lo que cambió.` },
              { text: `Saltártelo. Ya la recorriste ayer en la tarde.`, next: 'd2x', tone: 'bad', score: 0, area: 'm3', cite: '1926.32(f)',
                fb: `Las losas cambian de un día para otro. Y también la gente que quita barandales.` }
            ] },
          d2x: { speaker: 'dee', art: 'assets/art/scene-deck.svg',
            text: `7:20 a. m. Nadie te avisó que el operador de la bomba quitó una sección del barandal de cable para la manguera. Dee está jalando manguera a tres pies de un borde abierto de 28 pies.`,
            choices: [
              { text: `Parar ya el trabajo con la manguera. Volver a colgar el cable con una puerta para el paso de la manguera antes de reanudar.`, next: 'd3', tone: 'ok', score: 6, area: 'm4', cite: '1926.501(b)(1)',
                fb: `Buena recuperación. El recorrido lo habría detectado antes de que alguien quedara expuesto.` },
              { text: `Decirle a Dee que tenga cuidado cerca del borde.`, next: 'd3', tone: 'bad', score: 0, area: 'm4', cite: '1926.501(b)(1)',
                fb: `Tener cuidado no es un sistema. El borde sigue abierto.` }
            ] },

          d3: { speaker: 'ray', art: 'assets/art/scene-deck.svg',
            text: `7:30 a. m. La manguera tiene que cruzar el perímetro norte. Ray: “Baja el cable de ese lado y pon a uno en el borde de monitor de seguridad. Listo.”`,
            choices: [
              { text: `No. El monitoreo solo no está permitido en trabajo de losa. Mantén el borde protegido con una puerta para la manguera o un barandal por debajo de la manguera.`, next: 'd4', tone: 'good', score: 10, area: 'm4', cite: '1926.501(b)(1); 1926.502(h)',
                fb: `Correcto. Un monitor solo se permite en techado de poca pendiente en techos de 50 pies de ancho o menos, o dentro de un plan escrito de protección contra caídas.` },
              { text: `Bajar el cable y poner una línea de advertencia a 6 pies del borde.`, next: 'd4', tone: 'ok', score: 3, area: 'm4', cite: '1926.502(f)',
                fb: `Las líneas de advertencia son para techado de poca pendiente. En el borde de una losa, deja el barandal.` },
              { text: `Bajar el cable y que todos se amarren a la varilla.`, next: 'd4', tone: 'bad', score: 0, area: 'm4', cite: '1926.502(d)(15)',
                fb: `La varilla a tus pies no es un anclaje con capacidad certificada, y duplica la caída libre.` }
            ] },

          d4: { speaker: 'dee', art: 'assets/art/scene-deck.svg',
            text: `8:15 a. m. Dee está poniendo cimbra de borde en la sección norte, enganchada con una eslinga de 6 pies a un anclaje empotrado a sus pies. Hay 14 pies hasta la losa de abajo.`,
            choices: [
              { text: `Pasarla a la abrazadera de viga arriba de la cabeza con una SRL. El espacio libre requerido baja a unos 8.5 pies contra 14 disponibles.`, next: 'd5', tone: 'good', score: 10, area: 'm5', cite: '1926.502(d)(16)',
                fb: `A la altura de los pies con una eslinga de 6 pies necesita 17.5 pies: se pegaría. La SRL arriba de la cabeza corrige la caída libre y la distancia libre.` },
              { text: `Dejar el anclaje pero que le haga un nudo a la eslinga para acortarla.`, next: 'd5', tone: 'bad', score: 0, area: 'm5', cite: '1926.502(d)(16)',
                fb: `Los nudos debilitan la cinta y anulan el amortiguador. Nunca modifiques una eslinga.` },
              { text: `Es un anclaje certificado, así que está bien.`, next: 'd5', tone: 'bad', score: 0, area: 'm5', cite: '1926.502(d)(16)',
                fb: `Un anclaje certificado a sus pies todavía da una caída libre de 11 pies y un golpe contra la losa.` }
            ] },

          d5: { speaker: 'ray',
            text: `9:30 a. m. El arnés de Ray: la cinta descolorida y como gis, y el paquete amortiguador muestra la etiqueta de advertencia rota. Ray: “Ese arnés está bien. Es el de la suerte.”`,
            choices: [
              { text: `Etiquetarlo fuera de servicio ya y darle uno de repuesto de la caja de herramientas. Se le regresa al gerente de seguridad, no a la camioneta.`, next: 'd6', tone: 'good', score: 10, area: 'm6', cite: '1926.502(d)(19); 1926.502(d)(21)',
                fb: `Un amortiguador desplegado significa que ya detuvo una caída. Fuera de servicio hasta que una persona competente lo libere, y los amortiguadores no regresan.` },
              { text: `Decirle que consiga uno nuevo antes de que termine la semana.`, next: 'd5x', tone: 'ok', score: 2, area: 'm6', cite: '1926.502(d)(21)',
                fb: `El equipo defectuoso sale de servicio ahora, no el viernes.` },
              { text: `Ray lleva 28 años en esto. Es su decisión.`, next: 'd5x', tone: 'bad', score: 0, area: 'm6', cite: '1926.502(d)(21)',
                fb: `La inspección no es cosa de antigüedad. Es tuya.` }
            ] },
          d5x: { speaker: 'ray', art: 'assets/art/scene-deck.svg',
            text: `10:40 a. m. Ray está guiando una carga de la grúa en el borde del Nivel 3, amarrado con el arnés cuyo amortiguador ya se desplegó una vez.`,
            choices: [
              { text: `Parar el izaje. Cambiarle el arnés ya, y luego reanudar.`, next: 'd6', tone: 'ok', score: 5, area: 'm6', cite: '1926.502(d)(19)',
                fb: `Te recuperaste, a costa de una grúa parada. La próxima vez atrápalo en la inspección.` },
              { text: `Dejar que termine el izaje, y luego cambiarlo.`, next: 'd6', tone: 'bad', score: 0, area: 'm6', cite: '1926.502(d)(19)',
                fb: `Si se cae en los próximos diez minutos, va a quedar colgado de un sistema que ya no tiene nada que dar.` }
            ] },

          d6: { speaker: 'narrator', art: 'assets/art/scene-shaft.svg',
            text: `10:45 a. m. Nivel 2. Un trabajador del subcontratista de muro cortina se asoma por una abertura de ventana, el antepecho a 18 pulgadas del piso, 14 pies hasta el suelo, sin amarrarse. Su capataz: “No son tus muchachos, no es tu problema.”`,
            choices: [
              { text: `Retirarlo de la abertura ya. Llamar a su capataz y a Marco, y prestarles dos SRL y una abrazadera de viga hasta que lleguen las suyas.`, next: 'd7', tone: 'good', score: 10, area: 'm8', cite: '1926.501(b)(14); 1926.32(f)',
                fb: `Primero para la exposición, luego resuélvanlo juntos.` },
              { text: `Decirle a Marco a la hora del almuerzo.`, next: 'd7', tone: 'ok', score: 2, area: 'm8', cite: '1926.32(f)',
                fb: `Dos horas de exposición mientras esperas el almuerzo.` },
              { text: `Irte. Su programa, su problema.`, next: 'd7', tone: 'bad', score: 0, area: 'm8', cite: '1926.32(f)',
                fb: `Tu cuadrilla pasa junto a esa abertura, y es tu obra.` }
            ] },

          d7: { speaker: 'marco', art: 'assets/art/scene-roof.svg',
            text: `11:30 a. m. Los techadores empiezan el perímetro después del almuerzo. Marco: “El plan de rescate está en la carpeta. La plataforma elevadora está en el lote norte.”`,
            choices: [
              { text: `Ir hasta la plataforma: cargada, llaves en la caja de seguridad, operador asignado para esta tarde. Revisar el equipo de rescate en la escotilla del techo.`, next: 'd8a', tone: 'good', score: 10, area: 'm7', cite: '1926.502(d)(20)',
                fb: `Verificado en el área de trabajo, hoy, con nombres. Eso es un plan de verdad.` },
              { text: `Confirmar que el plan está firmado y en la carpeta.`, next: 'd8b', tone: 'ok', score: 2, area: 'm7', cite: '1926.502(d)(20)',
                fb: `Un plan firmado con una plataforma sin batería igual falla.` },
              { text: `Saltártelo. Los techadores tienen su propio plan.`, next: 'd8b', tone: 'bad', score: 0, area: 'm7', cite: '1926.502(d)(20)',
                fb: `¿Alguien revisó que su plan funcione en este techo?` }
            ] },

          d8a: { speaker: 'narrator', art: 'assets/art/scene-roof.svg',
            text: `1:05 p. m. Un techador que trabaja entre la línea de advertencia y el borde se tropieza y se cae. Su SRL lo detiene. Está colgado 8 pies abajo del borde del techo, consciente.`,
            choices: [
              { text: `Contacto de voz y correas de alivio. El operador asignado trae la plataforma. Alguien llama al 911 y espera a los paramédicos en la entrada.`, next: 'd9', tone: 'good', score: 10, area: 'm7', cite: '1926.502(d)(20)',
                fb: `La canastilla junto a él en el minuto 4. La revisión de las 11:30 valió la pena.` },
              { text: `Llamar al 911 y esperar a los bomberos.`, next: 'd9', tone: 'bad', score: 0, area: 'm7', cite: '1926.502(d)(20)',
                fb: `El 911 es una llamada. Tenías una plataforma lista y no la usaste.` }
            ] },
          d8b: { speaker: 'narrator', art: 'assets/art/scene-roof.svg',
            text: `1:05 p. m. Un techador se cae por el borde y su SRL lo detiene. Está colgado 8 pies abajo del borde del techo. La batería de la plataforma está muerta y nadie sabe dónde están las llaves.`,
            choices: [
              { text: `Contacto de voz y correas de alivio. Cambiar al equipo de rescate de la escotilla del techo. El 911 al mismo tiempo, alguien corriendo a la entrada.`, next: 'd9', tone: 'ok', score: 6, area: 'm7', cite: '1926.502(d)(20)',
                fb: `El plan de respaldo funcionó. Lo bajaron en el minuto 13 en vez del 7.` },
              { text: `Esperar a los bomberos.`, next: 'd9', tone: 'bad', score: 0, area: 'm7', cite: '1926.502(d)(20)',
                fb: `Se queda colgado 18 minutos. Llega al hospital pálido y casi sin responder.` }
            ] },

          d9: { speaker: 'marco', art: 'assets/art/scene-roof.svg',
            text: `2:30 p. m. El techador está con los paramédicos. Marco: “Está bien. Vamos atrasados. Regrésalos al borde.”`,
            choices: [
              { text: `Treinta minutos: la SRL que lo detuvo sale de servicio, revisamos la línea de advertencia donde se tropezó y la cuadrilla escucha lo que pasó. Luego regresan.`, next: 'd10', tone: 'good', score: 10, area: 'm8', cite: '1926.502(d)(19)',
                fb: `Una pausa corta y concreta con hora de término. Marco puede vivir con eso, y la cuadrilla aprende.` },
              { text: `Cerrar el techo el resto del día.`, next: 'd10', tone: 'ok', score: 5, area: 'm8', cite: '1926.32(f)',
                fb: `Seguro, pero no había nada que corregir que necesitara toda la tarde. Marco te va a pelear la próxima vez.` },
              { text: `Mandarlos de regreso ya con la misma SRL. Funcionó, ¿no?`, next: 'd10', tone: 'bad', score: 0, area: 'm6', cite: '1926.502(d)(19)',
                fb: `El equipo que detuvo una caída queda fuera de servicio hasta que una persona competente lo libere.` }
            ] },

          d10: { speaker: 'tasha', art: 'assets/art/scene-shaft.svg',
            text: `3:30 p. m. Mañana la cuadrilla de losa abre la siguiente sección en el Nivel 4, y quitan el barandal del cubo del elevador para los instaladores de rieles. ¿Qué haces hoy en la noche?`,
            choices: [
              { text: `Planearlo ya: protección de la abertura del cubo durante la instalación de rieles (puerta más PFAS para los instaladores), protección de borde de avance para la nueva sección, y explicar las dos en la reunión de arranque de mañana.`, next: 'endgood', tone: 'good', score: 10, area: 'm3', cite: '1926.32(f); 1926.501(b)(2); 1926.501(b)(4)',
                fb: `Peligros previsibles. Resolviste las exposiciones de mañana antes de que existan.` },
              { text: `Encargarte en la mañana.`, next: 'endok', tone: 'ok', score: 3, area: 'm3', cite: '1926.32(f)',
                fb: `En la mañana es cuando quitan el barandal del cubo. Vas a estar planeando mientras está abierto.` },
              { text: `Los del elevador se encargan de sus propias aberturas. No te toca.`, next: 'endbad', tone: 'bad', score: 0, area: 'm3', cite: '1926.501(b)(4)',
                fb: `Tu cuadrilla pasa junto a ese cubo todo el día.` }
            ] },

          endgood: { end: true, outcome: 'good', title: 'Se acabó el turno. Todos se fueron a casa.',
            text: `Los peligros de mañana quedaron planeados hoy. Revisa tu tarjeta de resultados: cada decisión, la razón y el comprobante. Lo que tenga menos de 10 es la parte del trabajo que hay que practicar la próxima semana.`, cite: '1926.32(f)' },
          endok: { end: true, outcome: 'ok', title: 'Se acabó el turno. Mañana empieza atrasado.',
            text: `Hoy todos se fueron a casa. Mañana empieza con un cubo abierto y sin plan. Revisa en tu tarjeta de resultados las decisiones que te costaron puntos.`, cite: '1926.32(f)' },
          endbad: { end: true, outcome: 'bad', title: 'Se acabó el turno. Mañana ya está expuesto.',
            text: `Los peligros previsibles son la mitad de la definición de tu trabajo. Revisa tu tarjeta de resultados y luego repite el turno.`, cite: '1926.32(f)' }
        } },

      { type: 'callout', variant: 'note', title: 'Cómo leer tu tarjeta de resultados',
        body: `90 o más: estás pensando como persona competente. 70–89: sólido, con una o dos fallas. Menos de 70: repítelo y luego vuelve a los módulos que marque tu tarjeta.`,
        narration: `Así se lee tu tarjeta de resultados. Noventa o más, estás pensando como persona competente. De setenta a ochenta y nueve, sólido con una o dos fallas. Menos de setenta, repítelo y regresa a los módulos que marque. No es ninguna vergüenza. Para eso está.` },

      { type: 'continue', label: 'Antes de irte' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm9-l2', title: 'Antes de irte', minutes: 6, blocks: [
      { type: 'quote', speaker: 'ray', mood: 'proud',
        text: `Veintiocho años y todavía aprendí algo. No le digan a nadie.`,
        narration: `Ray quería tener la última palabra. Claro que sí.` },

      { type: 'commitment', id: 'm9-commitment', title: 'Tu tarjeta de compromiso',
        prompt: `¿Qué es lo único que vas a hacer diferente el lunes?`,
        examples: [
          `Recorrer los bordes que cambiaron antes de cada colado, no la misma ruta de siempre.`,
          `Ningún barandal se quita en mi losa sin que yo sepa y sin que haya uno de reemplazo puesto.`,
          `Hacer la revisión de rescate en cada reunión de arranque: plataforma, llaves, equipo, nombres.`,
          `Solo anclajes arriba de la cabeza. Cálculo de distancia libre antes de que alguien se amarre a sus pies.`,
          `Decir “espérate” en vez de “ten cuidado”.`
        ],
        narration: `Una cosa. No diez. ¿Qué es lo único que vas a hacer diferente el lunes? Escríbelo con tus propias palabras. Guarda la tarjeta y ponla donde la veas: en la visera de la camioneta, en el casco, en la pantalla de bloqueo del teléfono.`,
        sb: { visual: 'Vista previa de la tarjeta con los colores de la marca, el texto del participante, nombre y fecha; se descarga como PNG.', search: 'n/a', build: 'Storyline: entrada de texto → variable Commitment; la capa de la tarjeta muestra la variable; alternativa en Rise: bloque de entrada de texto + plantilla descargable.' } },

      { type: 'text', heading: 'Lo que sigue: el examen final',
        body: [`40 preguntas sacadas de bancos aleatorios, casi todas escenarios de Riverside. Apruebas con 80% y las 8 preguntas críticas correctas. Tienes 3 intentos.`,
               `Si fallas una pregunta crítica, el curso vuelve a abrir el módulo correspondiente antes de tu siguiente intento.`],
        narration: `Lo que sigue es el examen final. Cuarenta preguntas, casi todas escenarios como los que has estado haciendo. Necesitas ochenta por ciento y las ocho preguntas críticas correctas. Las preguntas críticas son cosas como parar el trabajo, escoger el sistema, la resistencia del anclaje, la distancia libre de caída, el retiro de servicio y el plan de rescate. Tres intentos. Si fallas, el curso te regresa al módulo que necesitas antes del siguiente intento.` },

      { type: 'callout', variant: 'warning', title: 'El examen no es la meta final',
        body: `Aprobar te da un certificado de conocimientos. No eres persona competente designada hasta que tu gerente de seguridad firme la verificación en campo en una obra activa y tu empleador te dé la autoridad. <cite>1926.32(f)</cite>`,
        narration: `Importante. Aprobar el examen te da un certificado por la parte de conocimientos. No eres la persona competente hasta que tu gerente de seguridad te vea hacerlo en una obra de verdad, firme la verificación en campo, y tu empleador te dé la autoridad para corregir lo que encuentres.` },

      { type: 'checklist', id: 'm9-fieldprep', title: 'Prepárate para tu verificación en campo',
        items: [
          `Recorrer un área de trabajo activa y señalar los peligros de caída existentes y previsibles`,
          `Escoger un sistema que cumpla con la norma para dos tareas reales y explicar por qué`,
          `Inspeccionar un arnés, una eslinga o SRL, y un anclaje; etiquetar un artículo correctamente`,
          `Calcular la distancia libre de caída para un punto de anclaje real`,
          `Inspeccionar un tramo de barandal y una cubierta de hueco según las especificaciones`,
          `Repasar el plan de rescate de la obra y confirmar que el equipo está disponible`,
          `Tener una conversación para parar el trabajo (está bien hacerla como juego de roles con el gerente de seguridad)`,
          `Revisar que el registro de certificación de capacitación de un trabajador esté completo`
        ],
        narration: `Estas son las ocho cosas que tu gerente de seguridad te va a ver hacer. Marca las que podrías hacer mañana. Las que no puedas marcar son las que tienes que practicar esta semana.`,
        sb: { visual: 'Lista de verificación con el estilo del formato de verificación en campo.', search: 'safety manager clipboard site walk', build: 'Rise: Checklist; refleja la ayuda de trabajo de firma de verificación en campo.' } },

      { type: 'callout', variant: 'monday', title: 'Para el lunes',
        body: `Cumple tu compromiso una vez antes de las 10 a. m. Luego agenda tu recorrido de verificación en campo con el gerente de seguridad.`,
        narration: `El lunes. Haz lo de tu tarjeta de compromiso una vez antes de las diez de la mañana. Luego llámale a tu gerente de seguridad y agenda tu recorrido de verificación en campo. Nos vemos en el examen.` }
    ] }
  ]
});
