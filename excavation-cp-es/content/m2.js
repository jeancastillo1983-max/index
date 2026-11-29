/* ==========================================================================
   Module 2 — The competent person in the hole: authority and duty
   (30 min · Rise + Storyline)
   Objectives: apply the two-part definition (1926.650(b)); list the excavation
   competent person's duties under Subpart P; separate them from the RPE's and
   the operator's; use the authority when it's inconvenient.
   ========================================================================== */
COURSE.addModule({
  id: 'm2', num: 2, title: 'La persona competente en la zanja: autoridad y deber', minutes: 30,
  build: 'Rise + Storyline',
  tagline: 'Si no puedes pararlo, no eres la persona competente. Nada más eres la persona que se dio cuenta.',
  objectives: [
    'Aplicar la definición de dos partes de la persona competente en excavaciones.',
    'Enumerar los deberes de la persona competente según la Subparte P, y distinguirlos de los del ingeniero profesional registrado (PE) y de los de la cuadrilla.',
    'Usar tu autoridad para inspeccionar, sacar a los trabajadores y parar el trabajo aunque no sea buen momento.'
  ],
  citations: ['1926.650(b)', '1926.32(f)', '1926.651(k)(1)', '1926.651(k)(2)', '1926.651(c)(1)(i)', '1926.651(h)(2)', '1926.652(a)(1)', '1926.652(d)', 'Appendix A (c)'],
  jobAids: [{ title: 'Tarjeta de autoridad de la persona competente', file: 'jobaids/cp-authority-card.html',
              pdf: 'jobaids/pdf/cp-authority-card.pdf', desc: 'Tarjeta de bolsillo: lo que la persona competente en excavaciones tiene que hacer, y lo que tiene autoridad para parar.' }],
  lessons: [

    /* ------------------------------------------------------------------ */
    { id: 'm2-l1', title: 'Lo que de verdad significa el título', minutes: 10, blocks: [
      { type: 'hero', kicker: 'Módulo 2', title: 'Tu autoridad y tu deber',
        text: `Cinco personas en Riverside. Solo algunas son persona competente en excavaciones. Decide antes de que te diga la regla.`,
        narration: `En cualquier obra, todos creen saber quién es la persona competente. Casi siempre es el que más tierra ha sacado. Vamos a probarlo. Cinco personas en Riverside. Tú decides quién cumple la definición, antes de que te diga cuál es.`,
        sb: { visual: 'Capataz en el borde de una zanja con una tabla de notas; cuadrilla y excavadora atrás, todos con su equipo de protección completo.', search: 'construction supervisor trench inspection', build: 'Rise: bloque Banner.' } },

      { type: 'sort', id: 'm2-who-cp', title: '¿Quién es la persona competente?',
        prompt: `Lee cada persona. ¿Cumple la definición de OSHA de persona competente para este trabajo de excavación?`,
        buckets: [
          { id: 'yes', label: 'Cumple la definición' },
          { id: 'no', label: 'Le falta una parte' }
        ],
        items: [
          { text: `<b>Tasha</b>, líder de cuadrilla. Capacitada en suelos y sistemas de protección, detecta los peligros de la zanja de hoy y de mañana, designada por escrito con autoridad para parar el trabajo y sacar a la gente.`, bucket: 'yes', fb: `Las dos partes: puede identificar peligros existentes y previsibles, y tiene autorización para corregirlos de inmediato.` },
          { text: `<b>Ray</b>, capataz. 28 años, lee una pared de zanja de un vistazo, y manda a la cuadrilla, así que puede parar el trabajo y pedir la caja. A veces deja pasar la "arcilla buena".`, bucket: 'yes', fb: `Sorpresa: Ray cumple las dos partes. Por eso mismo el lateral sin protección también es problema suyo. Capacidad más autoridad es igual a deber.` },
          { text: `<b>Wes</b>, operador. 22 años, lee el suelo a través del cucharón mejor que nadie. No tiene autoridad sobre el trabajo de los tuberos ni sobre el sistema de protección.`, bucket: 'no', fb: `Gran ojo, sin autoridad. Lo que él te dice de la tierra vale oro, así que pregúntale. Pero él no puede ser el que decide.` },
          { text: `<b>Marco</b>, superintendente. Tiene autoridad sobre todo en la obra. Admite que nunca ha hecho una prueba del pulgar ni ha leído la placa de datos de una caja de zanja.`, bucket: 'no', fb: `Toda la autoridad, pero no la capacidad. Autoridad sin el ojo no alcanza.` },
          { text: `<b>Priya</b>, la ingeniera registrada que diseñó el apuntalamiento para la conexión en la calle. Viene una vez y no tiene voz en el trabajo diario de la cuadrilla.`, bucket: 'no', fb: `Priya diseña el sistema y lo sella. No está en la obra todos los días con autoridad para corregir peligros. Tú aplicas su diseño y lo inspeccionas.` }
        ],
        narration: `Lee cada una con cuidado. Una de estas te va a sorprender.`,
        sb: { visual: 'Cinco tarjetas de personajes que se arrastran a dos columnas.', search: 'construction workers portraits hard hat; engineer with plans', build: 'Storyline arrastrar y soltar: 5 elementos, 2 destinos; capa de retroalimentación por elemento; la tarjeta de Ray activa una capa de "giro".' } },

      { type: 'text', heading: 'La prueba de dos partes',
        body: [`Una persona competente es <b>capaz de identificar peligros existentes y previsibles</b> en el entorno o en las condiciones de trabajo, y tiene <b>autorización para tomar medidas correctivas inmediatas</b> para eliminarlos.`,
               `Las dos partes. Una tarjeta en la cartera no es ninguna de las dos.`],
        narration: `Aquí está. La Subparte P la define en dos partes. Uno: puedes identificar peligros existentes y previsibles. Dos: tienes autorización para tomar medidas correctivas inmediatas para eliminarlos. Necesitas las dos. Ray tiene las dos. Por eso "esta arcilla aguanta" no libra a Ray. Y a ti tampoco te va a librar.`,
        sb: { build: 'Rise: bloque Statement. Etiqueta de cita 1926.650(b) en la capa de retroalimentación de la clasificación.' } },

      { type: 'tabs',
        items: [
          { title: 'Existentes', body: [`Lo que está mal <b>ahorita</b>.`, `Material excavado en el labio. Sin escalera. Una grieta a dos pies del borde. Nina fuera de la caja.`] },
          { title: 'Previsibles', body: [`Lo que va a estar mal <b>más tarde hoy o mañana</b>.`, `La cara que se ablanda con la lluvia de esta noche. El camión que va a recular hasta el borde al mediodía. La caja que arrastran hacia adelante con la cuadrilla todavía atrás.`] },
          { title: 'Medidas correctivas inmediatas', body: [`Arréglalo <b>ya</b>, o saca a la gente hasta que esté arreglado.`, `Retira el material excavado, mete una escalera, pon la caja, para el camión. "Lo menciono el jueves" no es inmediato.`] }
        ],
        narration: `"Previsible" es la palabra que casi todos se saltan. Cualquiera ve una grieta. Una persona competente ve venir la lluvia y planea la inspección de mañana a las seis y media en torno a eso.`,
        sb: { build: 'Rise: bloque Tabs (3 pestañas).' } },

      { type: 'dialogue', title: 'Marco lo entiende, más o menos',
        lines: [
          { speaker: 'marco', text: `¿Entonces si te designo, puedes parar la conexión?` },
          { speaker: 'tasha', text: `Si encuentro señales de un derrumbe o una atmósfera peligrosa, saco a la gente hasta que se arregle. Esa es la parte de "medidas correctivas inmediatas".` },
          { speaker: 'marco', text: `¿Y si no te doy eso?` },
          { speaker: 'tasha', text: `Entonces no soy la persona competente. Nada más soy la persona que se dio cuenta.` }
        ],
        narration: `Entonces no soy la persona competente. Nada más soy la persona que se dio cuenta. Guárdate esa frase. La vas a necesitar al final de este módulo.`,
        sb: { build: 'Simulación de diálogo en Storyline, 4 líneas, botón Siguiente; estado de Marco "escéptico" → "pensativo".' } },

      { type: 'testout', id: 'm2-testout-duties', title: 'Probablemente ya sabes esto',
        text: `Si llevas años siendo la persona a la que todos acuden con las zanjas, contesta estas tres. Si aciertas las tres, te saltas la lección de los deberes.`,
        questions: [
          { question: `¿Cuándo tiene que inspeccionar la persona competente una excavación donde va a trabajar gente?`,
            options: [
              { text: `Todos los días antes de empezar, cuando haga falta durante el turno, y después de cada tormenta u otro evento que aumente el peligro`, correct: true },
              { text: `Una vez por semana, y después de cualquier derrumbe`, correct: false },
              { text: `Solo cuando el gerente de seguridad lo pide`, correct: false }
            ] },
          { question: `Durante tu inspección encuentras una grieta de tensión nueva y la cara empieza a desprenderse. ¿Qué pasa?`,
            options: [
              { text: `Los trabajadores siguen trabajando y tú lo vigilas`, correct: false },
              { text: `Los trabajadores expuestos salen del área peligrosa hasta que se tomen precauciones`, correct: true },
              { text: `Lo anotas para la reunión de arranque de mañana`, correct: false }
            ] },
          { question: `¿Quién tiene que diseñar el talud o el sistema de protección de una excavación de más de 20 pies de profundidad?`,
            options: [
              { text: `La persona competente`, correct: false },
              { text: `Un ingeniero profesional registrado`, correct: true },
              { text: `El operador de la excavadora`, correct: false }
            ] }
        ],
        skips: ['m2-l2'],
        narration: `Si ya llevas un buen tiempo siendo el de las zanjas en tu cuadrilla, tal vez ya sepas lo que sigue. Contesta tres preguntas. Si aciertas las tres, te adelantas.`,
        sb: { build: 'Storyline: prueba previa de 3 preguntas; si Score = 100, saltar la Lección 2 y marcarla como completada (Rise: bloque Continue + bloque de Storyline que fija la finalización).' } },

      { type: 'continue', label: 'Sigue: tus deberes, día por día' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm2-l2', title: 'Tus deberes, día por día', minutes: 10, blocks: [
      { type: 'mcq', id: 'm2-q-duties', multi: true,
        question: `Decide primero. Selecciona cada tarea que la Subparte P le da a la persona competente en excavaciones.`,
        options: [
          { text: `Inspeccionar la excavación, las áreas cercanas y los sistemas de protección todos los días, y después de la lluvia u otros eventos que aumenten el peligro`, correct: true, fb: `Sí. Antes de empezar, cuando haga falta, y después de cualquier cosa que lo empeore.` },
          { text: `Sacar a los trabajadores cuando haya señales de un posible derrumbe, falla del sistema o atmósfera peligrosa`, correct: true, fb: `Sí. Esa es la parte de la autoridad en acción.` },
          { text: `Clasificar el suelo con por lo menos una prueba visual y una manual`, correct: true, fb: `Sí. El Apéndice A le asigna la clasificación del suelo a la persona competente.` },
          { text: `Vigilar el equipo de desagüe`, correct: true, fb: `Sí. Si las bombas son las que mantienen la zanja trabajable, tú las vigilas.` },
          { text: `Diseñar el sistema de protección para una excavación de 22 pies de profundidad`, correct: false, fb: `Más de 20 pies: lo diseña un ingeniero profesional registrado.` },
          { text: `Escribir los datos tabulados del fabricante para la caja de zanja`, correct: false, fb: `Los da el fabricante, aprobados por un ingeniero. Tú los sigues y los tienes en la obra.` }
        ],
        explain: `La persona competente inspecciona, clasifica el suelo, vigila el desagüe, examina las piezas dañadas del sistema, diseña rampas sencillas para el personal, decide si una zanja de menos de 5 pies muestra señales de derrumbe, y saca a los trabajadores. La ingeniería le toca al ingeniero profesional registrado o al fabricante.`,
        cite: '1926.651(k); 1926.651(h)(2); Appendix A',
        narration: `Escoge todas las que creas que te tocan a ti.`,
        sb: { build: 'Storyline de selección múltiple, una sola capa de retroalimentación con el conjunto correcto.' } },

      { type: 'timeline', title: 'Un día de la persona competente en Riverside',
        items: [
          { label: '6:15', title: 'Antes de la reunión', body: `Revisa el clima y la lluvia de anoche. Saca los datos tabulados de la caja de zanja y el ticket de localización de las excavaciones de hoy.` },
          { label: '6:30', title: 'Reunión de arranque', body: `Las excavaciones de hoy, profundidades, suelo, protección, quién entra. Pregúntale a Wes cómo sintió el cucharón ayer.` },
          { label: '6:45', title: 'Inspección, antes de que nadie entre', body: `Paredes, bordes, material excavado, caja, escalera, agua, aire. Nadie entra hasta terminar. <cite>1926.651(k)(1)</cite>` },
          { label: 'Todo el turno', title: 'Cuando haga falta', body: `Cada vez que se mueve la caja, la excavación se hace más honda, recula un camión o cambia el suelo, vuelve a mirar.` },
          { label: '2:10', title: 'Evento que aumenta el peligro', body: `Un aguacero, una línea de agua que gotea, la vibración de una compactadora. Vuelve a inspeccionar antes de que la gente regrese.` },
          { label: '3:30', title: 'Fin del turno', body: `Recorre los bordes, pon barricadas o tapa lo que quede abierto, deja listo el plan de mañana.` }
        ],
        narration: `Así se ve un día. La parte que la gente se salta es "cuando haga falta". Cada vez que el hoyo cambia, vuelves a mirar. No porque lo diga una regla. Porque a la tierra no le importa lo que viste a las seis cuarenta y cinco.`,
        sb: { build: 'Rise: bloque Timeline (6 entradas).' } },

      { type: 'sort', id: 'm2-duties', title: '¿A quién le toca?',
        prompt: `Toca cada tarea y luego toca a quién le corresponde en una excavación de Riverside.`,
        buckets: [
          { id: 'cp', label: 'Persona competente', hint: 'Tasha' },
          { id: 'rpe', label: 'Ingeniero registrado o fabricante', hint: 'Diseño y datos tabulados' },
          { id: 'crew', label: 'Todos en la cuadrilla', hint: 'Operadores, tuberos, ayudantes' }
        ],
        items: [
          { text: `Clasificar el suelo de la conexión en la calle con una prueba visual y una manual`, bucket: 'cp', fb: `Tuya. Por lo menos una prueba visual y una manual, en cada depósito.` },
          { text: `Decidir si una zanja de zapata de 4½ pies muestra alguna señal de posible derrumbe`, bucket: 'cp', fb: `Tuya. Con menos de 5 pies, tu examen decide si hace falta protección.` },
          { text: `Inspeccionar el lateral después de la tormenta de anoche, antes de que nadie entre`, bucket: 'cp', fb: `Tuya. Después de cada tormenta u otro evento que aumente el peligro.` },
          { text: `Examinar una caja de zanja con un separador doblado y decidir si sigue en servicio`, bucket: 'cp', fb: `Te toca examinarla y retirarla. Si tienes duda, se queda fuera hasta que un ingeniero la apruebe.` },
          { text: `Diseñar el apuntalamiento para el pozo de una estación de bombeo de 22 pies de profundidad`, bucket: 'rpe', fb: `Más de 20 pies: lo diseña un ingeniero profesional registrado.` },
          { text: `Aprobar la placa de datos tabulados y el manual de la caja de zanja`, bucket: 'rpe', fb: `Son los datos del fabricante, aprobados por un ingeniero profesional registrado. Tú los sigues y los tienes en la obra.` },
          { text: `No pararse debajo del cucharón cargado de Wes`, bucket: 'crew', fb: `Todos. Y tú lo haces cumplir.` },
          { text: `Hablar cuando la pared se ve mal`, bucket: 'crew', fb: `Todos. Las mejores personas competentes hacen fácil que se lo digan.` }
        ],
        narration: `Algunas de estas son tuyas. Otras le tocan a un ingeniero o al fabricante. Otras le tocan a todos.`,
        sb: { visual: 'Ocho tarjetas de tareas; tres contenedores con avatares (Tasha, un ingeniero, la cuadrilla).', search: 'engineer plans construction trench box', build: 'Storyline arrastrar y soltar: 8 elementos, 3 destinos, retroalimentación por elemento.' } },

      { type: 'accordion', title: 'La letra chica que importa',
        items: [
          { title: 'Menos de 5 pies: tú decides', body: `Una zanja de menos de 5 pies no necesita sistema de protección solo si <b>tu examen</b> no encuentra ninguna señal de posible derrumbe. Poco profundo no quiere decir seguro. <cite>1926.652(a)(1)(ii)</cite>` },
          { title: 'Equipo dañado', body: `Caja doblada, puntal rajado, puntal hidráulico que gotea: tú lo examinas. Si tienes duda, queda fuera de servicio hasta que lo apruebe un ingeniero registrado. <cite>1926.652(d)</cite>` },
          { title: 'Rampas para personas', body: `Una rampa estructural que solo usan los trabajadores para entrar y salir la diseña una persona competente. Una rampa para equipo necesita una persona competente calificada en diseño estructural. <cite>1926.651(c)(1)(i)</cite>` },
          { title: 'Agua', body: `Si las bombas son las que mantienen la zanja trabajable, tú vigilas las bombas. <cite>1926.651(h)(2)</cite>` },
          { title: 'Registros escritos', body: `OSHA federal no exige una inspección diaria por escrito. Upchurch sí. Si no está por escrito, es tu palabra contra la pared.` }
        ],
        narration: `Ábrelos. El primero confunde a mucha gente. Menos de cinco pies no quiere decir sin protección. Quiere decir que tu examen decide.`,
        sb: { build: 'Rise: Accordion, 5 elementos.' } },

      { type: 'cards', mode: 'myth', title: '¿Mito o verdad de campo?',
        cards: [
          { front: `"Con menos de 5 pies, nunca necesitas protección."`, verdict: 'myth',
            back: `Con menos de 5 pies, la protección no se exige solo si la persona competente no ve ninguna señal de posible derrumbe. Grietas, arena o agua pueden cambiar eso.`, cite: '1926.652(a)(1)(ii)' },
          { front: `"La persona competente tiene que estar parada junto a la zanja todo el día."`, verdict: 'myth',
            back: `Inspeccionas antes del trabajo, cuando haga falta durante el turno, y después de eventos que aumenten el peligro. Tienes que estar disponible y mirando de verdad, no pegado a un solo lugar.`, cite: '1926.651(k)(1)' },
          { front: `"Si veo señales de derrumbe, puedo sacar a todos."`, verdict: 'truth',
            back: `No solo puedes: debes. Los trabajadores expuestos salen hasta que se tomen precauciones.`, cite: '1926.651(k)(2)' },
          { front: `"El operador decide dónde va el material excavado."`, verdict: 'myth',
            back: `El operador lo pone. Tú decides dónde se permite: a 2 pies del borde como mínimo o detrás de un dispositivo de contención.`, cite: '1926.651(j)(2)' }
        ],
        narration: `Decide cada una antes de voltearla.`,
        sb: { visual: 'Cuatro tarjetas que se voltean con sellos de MITO / VERDAD DE CAMPO.', search: 'trench inspection construction', build: 'Rise: bloque Flashcards (4 tarjetas).' } },

      { type: 'callout', variant: 'field-check', title: 'Revisión en campo',
        body: `En tu obra, ¿quién inspecciona las excavaciones antes de que entre la cuadrilla? ¿Está por escrito? Si preguntaras mañana, ¿te lo podrían enseñar?`,
        input: true,
        narration: `Piensa en tu propia obra. ¿Quién inspecciona antes de que entre la cuadrilla? ¿Está escrito en algún lado? ¿Te lo podrían enseñar mañana?` },

      { type: 'continue', label: 'Sigue: autoridad cuando no es buen momento' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm2-l3', title: 'Autoridad cuando no es buen momento', minutes: 10, blocks: [
      { type: 'text', heading: '6:20 a. m., el lote norte',
        body: `Llovió en la noche. El camión de tubería llega a las 7:00 y Marco quiere a la cuadrilla tendiendo tubo en cuanto llegue.`,
        narration: `Seis y veinte de la mañana. Llovió casi toda la noche. El camión de tubería llega a las siete, y Marco quiere a la cuadrilla en el lateral pluvial tendiendo tubo en cuanto llegue.`,
        sb: { visual: 'Obra mojada al amanecer, charcos en el borde de la zanja, llega el camión de tubería.', search: 'construction site rain morning trench', build: 'Rise: bloque de texto con imagen.' } },

      { type: 'scenario', id: 'm2-marco', title: '¿Saltarse la inspección?',
        intro: `Marco te llama antes de que llegues a la zanja.`,
        start: 'n1',
        nodes: {
          n1: { speaker: 'marco',
            text: `"Tasha, la caja está puesta y las paredes se veían muy bien ayer. Sáltate la revisión esta mañana. Mete a la cuadrilla de Nina para que estemos tendiendo tubo cuando llegue el camión."`,
            choices: [
              { text: `"Está bien. La caja está puesta, así que están protegidos."`, next: 'end_skip', tone: 'bad', fb: `La caja se puso antes de una noche de lluvia. El agua, una caja movida o material excavado que se resbaló no aparecen en lo que viste ayer.`, cite: '1926.651(k)(1)' },
              { text: `"Llovió toda la noche. Primero la reviso. Quince minutos, y tengo a la cuadrilla de Nina lista en el borde para no perder nada."`, next: 'n2', tone: 'good', fb: `Mantuviste tu posición y al mismo tiempo cuidaste su horario.`, cite: '1926.651(k)(1)' },
              { text: `"No tengo permitido saltármela. Háblalo con Jordan."`, next: 'n2b', tone: 'ok', fb: `Es cierto, pero pasárselo al gerente de seguridad suena a que no es tuyo. Hazlo tuyo.` }
            ] },
          n2: { speaker: 'tasha', art: 'assets/art/scene-lateral-rain.svg',
            text: `En la zanja: dos pulgadas de agua en el fondo, el montón de material excavado resbalado hacia el borde, y la caja unas pulgadas fuera de plomo. ¿Y ahora qué?`,
            choices: [
              { text: `Nadie entra. Saquen el agua con la bomba, que Wes retire el material excavado a 2 pies como mínimo, y vuelvan a acomodar la caja. Luego inspecciono otra vez.`, next: 'n3', tone: 'good', fb: `Fuera, arreglar, volver a inspeccionar, y luego adentro. En ese orden.`, cite: '1926.651(k)(2); 1926.651(h)(1); 1926.651(j)(2)' },
              { text: `Dejar que la cuadrilla de Nina entre a sacar el agua ellos mismos, ya que la caja sigue casi en su lugar.`, next: 'end_inside', tone: 'bad', fb: `Una caja movida en agua estancada es señal de una posible falla. La gente se queda afuera hasta que se arregle.`, cite: '1926.651(k)(2)' },
              { text: `Son solo dos pulgadas. Que trabajen y lo vigilo.`, next: 'end_inside', tone: 'bad', fb: `Los trabajadores no pueden estar en agua acumulada sin precauciones, y la caja se movió en la noche.`, cite: '1926.651(h)(1)' }
            ] },
          n2b: { speaker: 'marco',
            text: `"Jordan no llega hasta las nueve. Te lo estoy pidiendo a ti." Se queda esperando.`,
            choices: [
              { text: `"Entonces me toca a mí. Voy a revisarla ahorita. Quince minutos. Te llamo en cuanto puedan entrar."`, next: 'n2', tone: 'good', fb: `Eso es hacerlo tuyo. La misma respuesta, con tu autoridad.`, cite: '1926.650(b)' },
              { text: `"Bueno. Supongo que probablemente está bien."`, next: 'end_skip', tone: 'bad', fb: `"Probablemente está bien" es como una inspección que te saltas se vuelve costumbre.` }
            ] },
          n3: { speaker: 'marco',
            text: `Marco llega mientras Wes está moviendo el material excavado. "Esto me está costando una hora, Tasha." El camión de tubería va entrando.`,
            choices: [
              { text: `"Cuarenta minutos. La caja estaba fuera de plomo y tiene agua. Si esa pared se le hubiera venido encima a Nina, la conexión en la calle no se hace este año."`, next: 'end_good', tone: 'good', fb: `Los hechos, el tiempo que cuesta, y lo que cuesta no hacerlo, en el idioma de Marco.` },
              { text: `"Las reglas son las reglas, Marco."`, next: 'end_ok', tone: 'ok', fb: `Es cierto, y le pega como una pared. Marco necesita la razón en su idioma.` }
            ] },
          end_good: { end: true, outcome: 'good', title: 'Cuarenta minutos, y Marco aprende algo',
            text: `A las 7:45 ya estaban tendiendo tubo. Marco no dio las gracias. Pero en la reunión de la mañana siguiente preguntó: "¿Cómo se veía la zanja después de la lluvia?" Esa pregunta es tu autoridad funcionando.`,
            cite: '1926.651(k)(1)' },
          end_ok: { end: true, outcome: 'ok', title: 'Bien hecho, mal vendido',
            text: `La zanja se arregló y se inspeccionó. Marco se fue pensando que seguridad es el departamento del "no". La próxima vez va a llamar a Ray en lugar de a ti.` },
          end_inside: { end: true, outcome: 'bad', title: 'La cuadrilla entró',
            text: `No pasó nada. Pero la cuadrilla de Nina trabajó en agua, en una caja que se había movido, junto a un montón de material excavado que se había resbalado. Lo viste y los dejaste entrar. Para eso era la inspección.`,
            cite: '1926.651(k)(2)' },
          end_skip: { end: true, outcome: 'bad', title: 'La inspección de ayer',
            text: `La cuadrilla de Nina se metió en agua y en una caja que se había movido en la noche. Nadie lo sabía, porque nadie miró. Las inspecciones existen justo para las mañanas en que todos andan con prisa.`,
            cite: '1926.651(k)(1)' }
        },
        narration: `Tú decides. Marco quiere saltarse la revisión de la mañana. ¿Qué le dices?`,
        sb: { visual: 'Nodo de llamada telefónica, luego la escena de la zanja después de la lluvia (assets/art/scene-lateral-rain.svg), luego Marco en la obra.', search: 'construction superintendent phone; trench water rain', build: 'Ramificación en Storyline: 4 diapositivas de decisión, 4 finales. Variable Marco_Thread guardada para M8.' } },

      { type: 'accordion', title: 'Qué funcionó, y por qué',
        items: [
          { title: 'Mantén tu posición, cuida el horario', body: `"Primero la reviso" más "la cuadrilla va a estar lista en el borde". Marco oye que le estás cuidando la mañana.` },
          { title: 'Fuera, arreglar, volver a inspeccionar, y luego adentro', body: `Cuando encuentras señales de un problema, la gente se queda afuera hasta que se tomen precauciones, y revisas otra vez antes de que regresen. <cite>1926.651(k)(2)</cite>` },
          { title: 'Habla el idioma del jefe', body: `Los minutos que cuesta, contra lo que cuesta un derrumbe: la calle, el permiso, la obra. No "las reglas son las reglas".` },
          { title: 'Hazlo tuyo', body: `"Háblalo con Jordan" regala tu autoridad. La designación es tuya.` }
        ],
        narration: `Ábrelos. Fíjate que ninguno dice "habla más fuerte". Son los hechos, el arreglo y el costo, dichos como alguien a quien le toca.`,
        sb: { build: 'Rise: Accordion, 4 elementos.' } },

      { type: 'quote', speaker: 'marco', mood: 'calm',
        text: `Nada más dime cuánto tiempo y por qué. Una hora la puedo vender. Un funeral no.`,
        narration: `Marco, más tarde esa semana. Nada más dime cuánto tiempo y por qué. Una hora la puedo vender. Un funeral no. Esa es la clave con Marco. Llévale el tiempo y la razón.` },

      { type: 'reflect', id: 'm2-gut-authority',
        prompt: `Pregúntate: ¿qué tienes autoridad exactamente para parar en tu obra? ¿Quién te dio esa autoridad, y está por escrito?`,
        placeholder: `Solo tú ves esto. Si no estás seguro, esa es tu respuesta.`,
        narration: `Pregúntate. ¿Qué tienes permitido parar exactamente? ¿Quién lo dijo? Si no estás seguro, esa es tu respuesta, y es tu tarea para el lunes.`,
        sb: { build: 'Entrada de texto en Storyline (variable GutCheck_M2) o Knowledge Check abierto de Rise, sin calificación.' } },

      { type: 'download', title: 'Tarjeta de autoridad de la persona competente',
        desc: `Tarjeta de bolsillo: de un lado tus deberes según la Subparte P; del otro, lo que tienes autoridad para parar y a quién llamar. Llena los espacios con tu gerente de seguridad.`,
        file: 'jobaids/cp-authority-card.html', pdf: 'jobaids/pdf/cp-authority-card.pdf',
        narration: `Aquí está tu tarjeta de autoridad. Un lado son tus deberes. El otro lado está en blanco a propósito. Llénalo con tu gerente de seguridad.` },

      { type: 'callout', variant: 'monday', title: 'Para el lunes',
        body: `Siéntate con tu gerente de seguridad y llenen la parte de atrás de la tarjeta de autoridad: qué puedes parar, a quién llamas, y cuánto puedes gastar sin pedir permiso. Los dos la firman.`,
        narration: `El lunes, siéntate con tu gerente de seguridad. Llenen la parte de atrás de esa tarjeta: qué puedes parar, a quién llamas, cuánto puedes gastar sin pedir permiso. Los dos la firman. Así ya no eres nada más la persona que se dio cuenta.` }
    ] }
  ],

  kc: { title: 'Repaso de conocimientos: Módulo 2', questions: [
    { question: `Wes lee el suelo mejor que nadie en la obra, pero no tiene autoridad sobre los tuberos ni sobre el sistema de protección. ¿Es él la persona competente en excavaciones?`,
      options: [
        { text: `Sí. Lo que importa es la capacidad.`, correct: false, fb: `La capacidad es la mitad. La otra mitad es la autoridad para corregir peligros de inmediato.` },
        { text: `No. Tiene el ojo, pero no la autoridad para tomar medidas correctivas inmediatas.`, correct: true, fb: `Correcto. Pídele su opinión, pero la decisión no es suya.` },
        { text: `Sí, siempre que lleve más de 10 años haciéndolo.`, correct: false, fb: `No hay ninguna regla de años de servicio.` }
      ],
      explain: `Una persona competente puede identificar peligros existentes y previsibles Y tiene autorización para tomar medidas correctivas inmediatas para eliminarlos.`, cite: '1926.650(b)' },
    { question: `Llovió fuerte en la noche. Antes de que la cuadrilla entre al lateral pluvial a las 7:00, ¿qué tiene que pasar?`,
      options: [
        { text: `Nada nuevo. La inspección de ayer cubre hoy.`, correct: false, fb: `Las inspecciones diarias se hacen antes de empezar, y la lluvia es un evento que aumenta el peligro.` },
        { text: `La persona competente inspecciona la excavación, las áreas cercanas y el sistema de protección antes de que nadie entre.`, correct: true, fb: `Sí. Antes del trabajo, y después de cada tormenta.` },
        { text: `La cuadrilla revisa las paredes mientras trabaja.`, correct: false, fb: `La inspección le toca a la persona competente, y se hace antes de la exposición.` }
      ],
      explain: `Inspecciones diarias antes de empezar el trabajo y cuando haga falta durante el turno, y después de cada tormenta u otro evento que aumente el peligro.`, cite: '1926.651(k)(1)' },
    { question: `Una zanja de zapata tiene 4½ pies de profundidad, en relleno arenoso, con agua saliendo de una de las caras. ¿Qué aplica?`,
      options: [
        { text: `Con menos de 5 pies nunca se necesita protección.`, correct: false, fb: `Con menos de 5 pies, la protección se puede omitir solo si la persona competente no ve ninguna señal de posible derrumbe.` },
        { text: `El examen de la persona competente muestra señales de un posible derrumbe, así que la zanja necesita un sistema de protección.`, correct: true, fb: `Correcto. Arena con filtración es una señal fuerte.` },
        { text: `Solo se necesita una escalera.`, correct: false, fb: `Con menos de 4 pies no se exige escalera. Aquí el problema es el riesgo de derrumbe.` }
      ],
      explain: `Se exige protección a menos que la excavación sea en roca estable, o tenga menos de 5 pies de profundidad Y el examen de la persona competente no muestre ninguna señal de posible derrumbe.`, cite: '1926.652(a)(1)' },
    { question: `Una caja de zanja tiene un separador doblado. Tasha no está segura de que siga sirviendo. ¿Cuál es la regla?`,
      options: [
        { text: `Seguir usándola hasta terminar el trabajo y luego mandarla a revisar.`, correct: false, fb: `Las piezas dañadas no siguen en servicio a ojo de buen cubero.` },
        { text: `La persona competente la examina; si hay duda de que sirva, se retira de servicio hasta que la apruebe un ingeniero registrado.`, correct: true, fb: `Sí. Si hay duda, fuera.` },
        { text: `Decide el operador, porque él puso la caja.`, correct: false, fb: `Examinar las piezas dañadas del sistema de protección le toca a la persona competente.` }
      ],
      explain: `Los materiales o equipos dañados de los sistemas de protección los examina una persona competente; si hay duda, se retiran de servicio hasta que un ingeniero profesional registrado los evalúe y apruebe.`, cite: '1926.652(d)' }
  ] }
});
