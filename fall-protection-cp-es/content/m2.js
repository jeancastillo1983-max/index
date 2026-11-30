/* ==========================================================================
   Module 2 — The competent person: your authority and your duty
   (30 min · Rise + Storyline)
   Objectives: two-part OSHA test; competent vs qualified vs authorized
   (Z359.2); the CP's duties under Subpart M and Z359.2.
   ========================================================================== */
COURSE.addModule({
  id: 'm2', num: 2, title: 'La persona competente: tu autoridad y tu deber', minutes: 30,
  build: 'Rise + Storyline',
  tagline: 'Verlo es la mitad del trabajo. Tener permiso para arreglarlo es la otra mitad.',
  hero: 'img_m2_hero',
  objectives: [
    'Definir a la persona competente con la prueba de dos partes de OSHA: puede identificar peligros y tiene autoridad para tomar medidas correctivas de inmediato.',
    'Distinguir los papeles de persona competente, persona calificada y persona autorizada según ANSI/ASSP Z359.2.',
    'Enumerar los deberes de la persona competente según la Subparte M y Z359.2: inspección, supervisión, capacitación y retiro de servicio.'
  ],
  citations: ['1926.32(f)', '1926.32(m)', '1926.502(k)', '1926.502(d)(8)', '1926.502(d)(15)', '1926.502(d)(19)', '1926.502(h)', '1926.503(a)(2)', '1926.503(b)', 'ANSI/ASSP Z359.2'],
  jobAids: [
    { title: 'Persona competente vs. persona calificada', file: 'jobaids/competent-vs-qualified.html',
      pdf: 'jobaids/pdf/competent-vs-qualified.pdf',
      desc: 'Una página: la prueba de dos partes, los tres papeles y 14 decisiones comunes de protección contra caídas con quién es responsable de cada una.' }
  ],
  lessons: [

    /* ------------------------------------------------------------------ */
    { id: 'm2-l1', title: '¿Quién es la persona competente?', minutes: 8, blocks: [
      { type: 'hero', kicker: 'Módulo 2', title: 'Tu autoridad y tu deber',
        text: `Cinco personas en Riverside. Solo algunas son persona competente. Decide antes de que te digamos la regla.`,
        media: 'img_m2_hero',
        narration: `En la obra todos creen que saben quién es la persona competente. Casi siempre es el que lleva más tiempo. Vamos a ponerlo a prueba. Cinco personas en Riverside. Tú decides quién cumple la definición, antes de que yo te diga cuál es.`,
        sb: { visual: 'Capataz con tabla sujetapapeles en la losa, cuadrilla detrás.', search: 'construction supervisor clipboard site', build: 'Rise: bloque Banner.' } },

      { type: 'sort', id: 'm2-who-cp', title: '¿Quién es la persona competente?',
        prompt: `Lee cada persona. ¿Cumple la definición de OSHA de persona competente en protección contra caídas para esta obra?`,
        buckets: [
          { id: 'yes', label: 'Cumple la definición' },
          { id: 'no', label: 'Le falta una parte' }
        ],
        items: [
          { text: `<b>Tasha</b>, líder de cuadrilla. Capacitada, detecta peligros de caída actuales y los que vienen, y está designada por escrito con autoridad para parar el trabajo y ordenar correcciones.`, bucket: 'yes', fb: `Las dos partes: puede identificar los peligros y tiene autorización para corregirlos de inmediato.` },
          { text: `<b>Ray</b>, capataz. 28 años; ve todos los peligros de la losa. Como capataz puede parar a su cuadrilla y ordenar correcciones. Deja pasar lo del borde de la losa.`, bucket: 'yes', fb: `Sorpresa: Ray cumple las dos partes. Por eso mismo el borde de la losa también es su problema. Capacidad más autoridad es igual a deber.` },
          { text: `<b>Dee</b>, aprendiz. Avisa si ve un hueco abierto. No tiene autoridad sobre el trabajo de nadie; todavía está aprendiendo qué peligros vienen.`, bucket: 'no', fb: `Ver un hueco abierto es un comienzo. Le falta la autoridad y el ojo para los peligros previsibles. Por ahora.` },
          { text: `<b>Marco</b>, superintendente. Tiene autoridad sobre todo en la obra. Admite que no sabría inspeccionar una SRL ni calcular la distancia libre de caída.`, bucket: 'no', fb: `Toda la autoridad, pero no la capacidad. Autoridad sin el ojo no alcanza.` },
          { text: `<b>Priya</b>, la ingeniera que diseñó la línea de vida horizontal del techo. Ingeniera con licencia (PE), viene una vez al mes, no tiene voz en el trabajo diario de la cuadrilla.`, bucket: 'no', fb: `Priya es persona calificada: diseña y certifica. No está en la obra con autoridad para corregir peligros día a día.` }
        ],
        narration: `Lee cada una con cuidado. Una de estas te va a sorprender.`,
        sb: { visual: 'Cinco tarjetas de personajes (personajes fotográficos de Content Library) que se arrastran a dos columnas.', search: 'construction workers diverse portraits hard hat; engineer with plans', build: 'Arrastrar y soltar en Storyline: 5 elementos, 2 destinos; capa de retroalimentación por elemento; la tarjeta de Ray activa la capa "giro".' } },

      { type: 'text', heading: 'La prueba de dos partes',
        body: [`Una persona competente es <b>capaz de identificar peligros existentes y previsibles</b> y tiene <b>autorización para tomar medidas correctivas inmediatas</b> para eliminarlos. <cite>1926.32(f)</cite>`,
               `Las dos partes. Una tarjeta en la cartera no es ninguna de las dos.`],
        narration: `Aquí está. La definición de OSHA tiene dos partes. Uno: eres capaz de identificar peligros existentes y previsibles. Dos: tienes autorización para tomar medidas correctivas inmediatas para eliminarlos. Necesitas las dos. Ray tiene las dos. Por eso a Ray no le sirve decir "yo nada más lo dejé pasar". Y a ti tampoco.` },

      { type: 'tabs',
        items: [
          { title: 'Existentes', body: [`Lo que está mal <b>ahora mismo</b>.`, `La abertura de la escalera con pura cinta de precaución. La cubierta que alguien movió de una patada. Ray afuera del cable.`] },
          { title: 'Previsibles', body: [`Lo que va a estar mal <b>más tarde hoy o mañana</b>.`, `Los huecos que se abren cuando quitan la cimbra. El borde que se mueve cuando ponen la siguiente sección de losa. El barandal que la cuadrilla de la bomba va a querer quitar a las 7:00.`] },
          { title: 'Medidas correctivas inmediatas', body: [`Corrígelo <b>ya</b>, o para la exposición hasta que esté corregido.`, `Retira a la gente, vuelve a poner el barandal, tapa el hueco, escoge un mejor anclaje. "Lo menciono en la junta del jueves" no es inmediato.`] }
        ],
        narration: `"Previsible" es la palabra que casi todos se saltan. Cualquiera ve un hueco abierto. Una persona competente ve el hueco que se va a abrir mañana, y ya tiene la cubierta lista.`,
        sb: { build: 'Rise: bloque Tabs (3 pestañas).' } },

      { type: 'dialogue', title: 'Marco lo entiende, más o menos',
        lines: [
          { speaker: 'marco', text: `¿O sea que si te designo, puedes parar mi colado?` },
          { speaker: 'tasha', text: `Si hay un peligro de caída que no puedo corregir rápido, puedo parar el trabajo que está expuesto. Esa es la parte de "medidas correctivas inmediatas".` },
          { speaker: 'marco', text: `¿Y si no te doy esa autoridad?` },
          { speaker: 'tasha', text: `Entonces no soy la persona competente. Nada más soy la que se dio cuenta.` }
        ],
        narration: `Entonces no soy la persona competente. Nada más soy la que se dio cuenta. Acuérdate de esa frase cuando lleguemos al final de este módulo.`,
        sb: { build: 'Simulación de diálogo en Storyline, 4 líneas, botón Siguiente; estado de Marco "escéptico" → "pensando".' } },

      { type: 'testout', id: 'm2-testout-roles', title: 'Probablemente ya sabes esto',
        text: `Si ya conoces la diferencia entre persona competente, calificada y autorizada, contesta estas tres. Si aciertas las tres, te saltas la lección de los papeles.`,
        questions: [
          { question: `¿Quién debe diseñar un anclaje que no es un punto conocido de 5,000 libras?`,
            options: [
              { text: `Una persona calificada`, correct: true },
              { text: `La persona competente`, correct: false },
              { text: `El capataz de esa cuadrilla`, correct: false }
            ] },
          { question: `¿Quién decide si una eslinga que detuvo una caída puede volver a usarse?`,
            options: [
              { text: `El trabajador que la traía puesta`, correct: false },
              { text: `Una persona competente, después de inspeccionarla (y según las instrucciones del fabricante)`, correct: true },
              { text: `Cualquiera, si se ve bien`, correct: false }
            ] },
          { question: `¿Quién escribe un plan de protección contra caídas según 1926.502(k)?`,
            options: [
              { text: `La persona competente`, correct: false },
              { text: `Una persona calificada`, correct: true },
              { text: `El superintendente`, correct: false }
            ] }
        ],
        skips: ['m2-l2'],
        narration: `Si ya llevas tiempo en esto, a lo mejor ya sabes lo que sigue. Contesta tres preguntas. Si aciertas las tres, te saltas esa parte.`,
        sb: { build: 'Storyline: prueba previa de 3 preguntas; si Score = 100, un desencadenador salta la Lección 2 y la marca como completada (Rise: usar bloque Continue + bloque Storyline que fija la finalización).' } },

      { type: 'continue', label: 'Sigue: competente, calificada, autorizada' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm2-l2', title: 'Competente, calificada, autorizada', minutes: 7, blocks: [
      { type: 'mcq', id: 'm2-q-hll',
        question: `Marco quiere poner una línea de vida horizontal a lo largo del techo con cable de acero que sobró en el patio. Tasha ha armado cientos de líneas de vida. ¿Puede aprobarla ella?`,
        options: [
          { text: `Sí. Es la persona competente y lo ha hecho cien veces.`, correct: false, fb: `La experiencia no cubre esto. Las líneas de vida horizontales necesitan ingeniería.` },
          { text: `No. Una línea de vida horizontal se tiene que diseñar, instalar y usar bajo la supervisión de una persona calificada, con un factor de seguridad de por lo menos dos.`, correct: true, fb: `Correcto. Esta firma es de Priya, no de Tasha.` },
          { text: `Sí, si el cable aguanta 5,000 libras.`, correct: false, fb: `La resistencia del cable no lo es todo. La comba, el claro y las cargas en los extremos multiplican las fuerzas. Necesita un diseño.` }
        ],
        explain: `Las líneas de vida horizontales reciben fuerzas mucho mayores que el peso del trabajador que cae. Las debe diseñar una persona calificada.`,
        cite: '1926.502(d)(8)',
        narration: `Decide primero. Marco quiere ahorrarse unos cientos de dólares.`,
        sb: { build: 'Storyline: opción única con capas de retroalimentación.' } },

      { type: 'table', title: 'Tres papeles, tres trabajos (ANSI/ASSP Z359.2)',
        headers: ['Papel', 'En Riverside', 'Qué hace', 'Qué firma'],
        rows: [
          ['<b>Persona autorizada</b>', 'Dee y la cuadrilla', 'Usa el equipo. Inspecciona su propio equipo antes de cada uso. Reporta problemas.', 'Nada. Avisa y etiqueta.'],
          ['<b>Persona competente</b>', 'Tasha (y Ray, le guste o no)', 'Identifica peligros existentes y previsibles. Inspecciona sistemas. Supervisa. Capacita. Retira equipo de servicio. Para el trabajo expuesto.', 'Registros de inspección, certificaciones de capacitación, etiquetas de retiro de servicio.'],
          ['<b>Persona calificada</b>', 'Priya, PE', 'Diseña y certifica anclajes y líneas de vida horizontales. Escribe planes de protección contra caídas. Resuelve problemas de ingeniería.', 'Diseños de anclajes, diseños de líneas de vida horizontales, planes de protección contra caídas.'],
          ['Administrador del programa', 'Jordan, gerente de seguridad', 'Maneja el programa administrado y firma tu verificación en campo.', 'Programa, designaciones, firma en campo.']
        ],
        note: `Z359.2 también define al rescatista competente. Vas a conocer ese papel en el Módulo 7. <cite>1926.32(m)</cite> define a la persona calificada para OSHA.`,
        narration: `Tres papeles, tres trabajos. Las personas autorizadas usan el equipo e inspeccionan el suyo antes de cada uso. La persona competente, o sea tú, ve los peligros, inspecciona, supervisa, capacita, retira el equipo malo y para el trabajo expuesto. La persona calificada es el ingeniero: diseños, cálculos, planes escritos. Cuando no sepas de quién es la decisión, pregúntate: ¿necesita cálculos o un sello? Eso es de la calificada. ¿Necesita ojos y autoridad hoy? Eso es tuyo.`,
        sb: { visual: 'Comparación de papeles hecha con formas: tres columnas con íconos (guante, casco con calcomanía de PC, planos enrollados).', search: 'engineer with blueprints construction site', build: 'Rise: bloque Table, o diapositiva de Storyline con tres columnas de formas.' } },

      { type: 'accordion', title: 'Quién firma qué',
        items: [
          { title: 'Un anclaje que no es un punto conocido de 5,000 libras', body: `La persona calificada lo diseña con un factor de seguridad de por lo menos 2. Tú te aseguras de que la cuadrilla use solo anclajes aprobados. <cite>1926.502(d)(15)</cite>` },
          { title: 'Una línea de vida horizontal', body: `La persona calificada la diseña. Tú la inspeccionas y supervisas su uso. <cite>1926.502(d)(8)</cite>` },
          { title: 'Un plan escrito de protección contra caídas', body: `Lo escribe la persona calificada, solo para trabajo de borde de avance, prefabricados o residencial donde la protección convencional no es factible. Una persona competente lo pone en práctica y lo supervisa. <cite>1926.502(k)</cite>` },
          { title: 'Equipo que detuvo una caída', body: `Fuera de servicio de inmediato. Vuelve a usarse solo si una persona competente determina que no tiene daño, y solo si el fabricante lo permite. Casi todos dicen que se destruya. <cite>1926.502(d)(19)</cite>` },
          { title: 'Capacitar a la cuadrilla', body: `Capacita una persona competente. El registro de certificación lleva la firma del capacitador o del empleador. <cite>1926.503(a)(2)</cite> <cite>1926.503(b)</cite>` },
          { title: 'Monitor de seguridad', body: `Tiene que ser persona competente, en la misma superficie, a la vista y al alcance de la voz, sin otras tareas. <cite>1926.502(h)</cite>` }
        ],
        narration: `Estas son las decisiones que salen cada semana. Abre las que hayas visto causar discusiones en tus obras.`,
        sb: { build: 'Rise: bloque Accordion (6 elementos).' } },

      { type: 'download', title: 'Persona competente vs. persona calificada',
        desc: `Una página para tu camioneta: la prueba de dos partes, los tres papeles y 14 decisiones comunes con quién es responsable de cada una.`,
        file: 'jobaids/competent-vs-qualified.html', pdf: 'jobaids/pdf/competent-vs-qualified.pdf',
        narration: `Llévate esta hoja. Tenla en la camioneta. La próxima vez que alguien pregunte "¿eso lo decides tú o el ingeniero?", ahí está.`,
        sb: { build: 'Rise: archivo adjunto en un bloque Text (PDF).' } }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm2-l3', title: 'Tus cuatro deberes', minutes: 6, blocks: [
      { type: 'mcq', id: 'm2-q-duties', multi: true,
        question: `Selecciona todos los deberes que le tocan a la persona competente en protección contra caídas en Riverside.`,
        options: [
          { text: `Inspeccionar los sistemas y el equipo de protección contra caídas`, correct: true, fb: `Sí. Ojos todos los días, más las inspecciones periódicas.` },
          { text: `Supervisar las instalaciones y parar el trabajo expuesto`, correct: true, fb: `Sí. Esa es la parte de la autoridad.` },
          { text: `Capacitar a los trabajadores sobre peligros de caída y sistemas`, correct: true, fb: `Sí. La Subparte M exige que capacite una persona competente.` },
          { text: `Retirar de servicio el equipo dañado o que detuvo una caída`, correct: true, fb: `Sí, y decidir si algún día vuelve.` },
          { text: `Calcular las cargas de una línea de vida horizontal`, correct: false, fb: `Eso es de la persona calificada.` },
          { text: `Escribir el plan de protección contra caídas de la obra`, correct: false, fb: `Lo escribe una persona calificada. Tú lo pones en práctica y lo supervisas.` }
        ],
        explain: `Inspección, supervisión, capacitación y retiro de servicio. La ingeniería le toca a la persona calificada.`,
        cite: '1926.503(a)(2); ANSI/ASSP Z359.2',
        sb: { build: 'Storyline: opción múltiple, una sola capa de retroalimentación con el conjunto correcto.' } },

      { type: 'process', title: 'Los cuatro deberes, versión lunes',
        steps: [
          { title: 'Inspeccionar', body: `Asegúrate de que cada usuario revise su equipo antes de cada uso. Tú haces las inspecciones periódicas con la frecuencia que fijan tu programa y el fabricante, por lo menos una vez al año, y firmas el registro. <cite>1926.502(d)(21)</cite>` },
          { title: 'Supervisar', body: `Recorre el trabajo antes de que empiece y otra vez cuando cambien las condiciones. Busca lo previsible: las aberturas de mañana, el barandal que van a quitar, el anclaje que nadie aprobó.` },
          { title: 'Capacitar', body: `Los trabajadores expuestos a caídas deben ser capacitados por una persona competente, y certificados por escrito. Vuelve a capacitar cuando cambien el trabajo, el equipo o los hábitos del trabajador. <cite>1926.503</cite>` },
          { title: 'Retirar de servicio', body: `El equipo defectuoso o que detuvo una caída sale de la obra de inmediato. Etiquétalo, embólsalo, regístralo. Tú decides si algún día vuelve. Casi nunca vuelve. <cite>1926.502(d)(19)</cite>` }
        ],
        narration: `Cuatro deberes. Inspeccionar, supervisar, capacitar, retirar de servicio. Cada uno trae algo que puedes hacer el lunes. Revísalos uno por uno. Supervisar es el primero que se cae cuando la obra va atrasada, porque parece que no estás haciendo nada. Sí lo estás haciendo.`,
        sb: { visual: 'Un ícono por paso: lupa, ojo, pizarrón, etiqueta roja.', search: 'safety inspection harness tag', build: 'Rise: bloque Process, 4 pasos.' } },

      { type: 'image', media: 'img_toolbox_talk', caption: `La capacitación cuenta cuando cambia lo que hace la cuadrilla en el borde, no cuando llena una hoja de asistencia.`, size: 'wide' },

      { type: 'callout', variant: 'field-check', title: 'Revisión en campo',
        body: `¿Cuál de los cuatro ya haces sin que te lo pidan? ¿Cuál es el primero que se te cae cuando vas atrasado?`,
        input: true,
        narration: `Sé honesto contigo mismo aquí. ¿Cuál de estos cuatro ya haces sin que nadie te lo pida? ¿Y cuál es el primero que se te olvida cuando la obra va atrasada?` },

      { type: 'continue', label: 'Sigue: "No es tu decisión"' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm2-l4', title: 'No es tu decisión', minutes: 9, blocks: [
      { type: 'text', heading: '6:52 a. m., Nivel 3, borde este',
        body: `La bomba está levantando la pluma. El colado es a las 7:00. Tasha recorre el borde y encuentra 12 pies de cable perimetral en el piso: la cuadrilla de la bomba quitó dos postes para pasar la manguera. Dee y dos ayudantes están poniendo reglas de nivelación a cuatro pies del borde abierto.`,
        narration: `Seis cincuenta y dos. La bomba está levantando la pluma, el colado es a las siete. Recorro el borde este y encuentro doce pies de cable tirados en la losa. La cuadrilla de la bomba quitó dos postes para pasar la manguera. Y Dee y dos ayudantes están poniendo reglas de nivelación a cuatro pies del borde abierto. Aquí es donde se pone en serio.`,
        sb: { visual: 'Escena de la losa del M3 (scene-deck.svg) con la sección de barandal abierta resaltada.', search: 'concrete pump truck boom deck pour', build: 'Storyline: reutilizar el fondo de la escena de la losa del M3.' } },

      { type: 'scenario', id: 'm2-notyourcall', title: 'No es tu decisión',
        intro: `Eres Tasha. Toma las decisiones. No hay cronómetro, pero la bomba está prendida.`,
        start: 'n1',
        nodes: {
          n1: { speaker: 'tasha',
            text: `Doce pies de cable en el piso. La cuadrilla de Dee está a cuatro pies del borde. El colado es en ocho minutos. ¿Qué hago primero?`,
            choices: [
              { text: `Retirar a la cuadrilla de Dee del borde, y luego buscar a Marco.`, next: 'n2', tone: 'good', fb: `Primero la gente. Nadie queda expuesto mientras arreglas lo demás.` },
              { text: `Llamar a Marco por radio y preguntarle qué quiere hacer.`, next: 'n2b', tone: 'ok', fb: `Él tiene que saberlo, pero la cuadrilla sigue a cuatro pies del borde mientras esperas.` },
              { text: `Poner cinta de precaución a lo ancho del hueco y encargarse después del colado.`, next: 'end_tape', tone: 'bad', fb: `La cinta es una advertencia, no una protección.` }
            ] },
          n2: { speaker: 'marco',
            text: `Marco sube por la escalera. "La bomba necesita ese hueco. Colamos a las siete. No es tu decisión, Tasha."`,
            choices: [
              { text: `"Sí lo es. Estoy designada para protección contra caídas aquí. No estoy parando el colado. Estoy parando el trabajo cerca de ese borde hasta que se cierre. Diez minutos."`, next: 'n3', tone: 'good', fb: `Tranquila, concreta, y dijiste qué estás parando y por cuánto tiempo.`, cite: '1926.32(f)' },
              { text: `"Si alguien se cae, OSHA va a preguntar quién lo vio. Fui yo, y tú."`, next: 'n3b', tone: 'ok', fb: `Es cierto, pero suena a amenaza. Marco se pone terco.` },
              { text: `"Tú eres el jefe."`, next: 'end_backdown', tone: 'bad', fb: `Acabas de regresar la autoridad que te designaron para usar.` }
            ] },
          n2b: { speaker: 'marco',
            text: `Por radio: "La bomba necesita el hueco. Déjalo así, colamos a las siete. No es tu decisión."`,
            choices: [
              { text: `"Entendido. Estoy retirando a la cuadrilla ahora mismo, y necesito que subas dos minutos. Tengo una solución para que tu colado salga a tiempo."`, next: 'n2c', tone: 'good', fb: `La cuadrilla está a salvo, y ofreciste una solución en vez de un pleito.` },
              { text: `"Entendido." Y regresas a tus reglas de nivelación.`, next: 'end_backdown', tone: 'bad', fb: `La cuadrilla sigue a cuatro pies de un borde abierto.` }
            ] },
          n2c: { speaker: 'marco',
            text: `Marco llega con los brazos cruzados. "Dos minutos. Dale."`,
            choices: [
              { text: `"Estoy designada para protección contra caídas en esta obra. Nadie trabaja cerca de ese borde hasta que se cierre. Así lo cerramos sin perder el colado."`, next: 'n3', tone: 'good', fb: `Autoridad más un plan.`, cite: '1926.32(f)' },
              { text: `"Olvídalo. Seguro no pasa nada por un colado."`, next: 'end_backdown', tone: 'bad', fb: `Ya te estaba escuchando y lo dejaste ir.` }
            ] },
          n3b: { speaker: 'marco',
            text: `"No me amenaces con OSHA. ¿Quieres parar mi colado por un cable?"`,
            choices: [
              { text: `"No te estoy amenazando. Quiero diez minutos para que nadie de tu obra se caiga por ese borde. Esta es la solución."`, next: 'n3', tone: 'good', fb: `Bajaste el tono y regresaste a la solución.` },
              { text: `"Está bien. Cuela. Yo le echo un ojo."`, next: 'end_backdown', tone: 'bad', fb: `"Echarle un ojo" no es una medida correctiva.` }
            ] },
          n3: { speaker: 'marco',
            text: `"Diez minutos son diez minutos de bomba. ¿Cuál es la solución?"`,
            choices: [
              { text: `"Volver a poner el cable. La pluma puede pasar por encima del riel superior. Bajamos la manguera de punta por dentro, y nadie trabaja al alcance del borde."`, next: 'n4', tone: 'good', fb: `La cuadrilla de la bomba quitó el barandal por costumbre. La pluma nunca necesitó el hueco.`, cite: '1926.501(b)(1)' },
              { text: `"Dejar el hueco y que la cuadrilla se amarre a la parrilla de varilla."`, next: 'end_rebar', tone: 'bad', fb: `La varilla no es un anclaje aprobado, y amarrarse a la altura de los pies significa una caída libre larga.` },
              { text: `"Dejar el hueco y poner a Dee ahí como monitor de seguridad."`, next: 'end_monitor', tone: 'bad', fb: `El monitoreo solo no está permitido para este trabajo, y Dee no es persona competente.` }
            ] },
          n4: { speaker: 'ray',
            text: `7:06, el cable está puesto, el colado sigue. A las 10:30 la cuadrilla de la bomba lo quiere quitar otra vez para la limpieza. Ray: "Nada más déjalo abajo hasta que terminemos, Tasha."`,
            choices: [
              { text: `"Se queda arriba. Si tiene que bajarse, nadie está al alcance de ese borde a menos que esté amarrado arriba de la cabeza, y yo voy a estar parada ahí."`, next: 'end_good', tone: 'good', fb: `Te mantuviste firme cuando regresó la presión. Esa es la parte difícil.`, cite: '1926.501(b)(1)' },
              { text: `"Está bien, pero pongan cinta de lado a lado."`, next: 'end_ok', tone: 'ok', fb: `Ganaste en la mañana y lo regresaste en la limpieza.` }
            ] },
          end_good: { end: true, outcome: 'good', title: 'Borde cerrado, colado terminado a las 11:40',
            text: `La cuadrilla de la bomba perdió seis minutos. Marco refunfuñó, y luego le dijo al representante del dueño que la losa estaba "bien asegurada". La semana siguiente te pidió que revisaras la instalación del Nivel 4 antes de que llegara la bomba. Así se ve la autoridad cuando la usas temprano.`,
            cite: '1926.32(f)' },
          end_ok: { end: true, outcome: 'ok', title: 'Buena mañana, tarde dudosa',
            text: `El cable se quedó abajo durante la limpieza, con cinta atravesada en el hueco. Nadie se cayó. Un ayudante se recargó en la cinta para pasar un tramo de manguera. Ganaste la discusión grande y perdiste la chica, y en las chicas es donde la gente se cae.`,
            cite: '1926.502(b)(3)' },
          end_tape: { end: true, outcome: 'bad', title: 'Cinta en un borde abierto',
            text: `La cinta de precaución no aguanta 200 libras. La cuadrilla de Dee siguió trabajando a cuatro pies del hueco todo el colado, y a las 8:15 la cinta ya estaba en el piso. Viste el peligro y no protegiste a nadie.`,
            cite: '1926.502(b)(3)' },
          end_backdown: { end: true, outcome: 'bad', title: 'Tu designación es una calcomanía',
            text: `El colado salió bien. Dee pasó dos horas a cuatro pies de un borde abierto y aprendió que la persona competente se echa para atrás cuando el súper lo dice. La próxima vez ni se va a molestar en llamarte.`,
            cite: '1926.32(f)' },
          end_rebar: { end: true, outcome: 'bad', title: 'Amarrados a la varilla',
            text: `La varilla no es un anclaje de 5,000 libras, y una eslinga de 6 pies enganchada a la altura de los pies permite hasta 11 pies de caída libre: casi el doble del límite. Catorce pies hasta la losa de abajo no alcanzan. Cambiaste un borde abierto por una caída de la que nadie sale bien.`,
            cite: '1926.502(d)(15), (d)(16)' },
          end_monitor: { end: true, outcome: 'bad', title: 'Un monitor no es un barandal',
            text: `El monitoreo de seguridad solo se permite para trabajo de techado en techos de poca pendiente de 50 pies de ancho o menos, o bajo un plan escrito de protección contra caídas. El monitor debe ser persona competente sin otras tareas. Dee no es nada de eso, y esto es una losa de concreto.`,
            cite: '1926.502(h); 1926.501(b)(10)' }
        },
        narration: `Ahora tú eres yo. Toma las decisiones.`,
        sb: { visual: 'Fondo de la escena de la losa; avatares de Marco y Ray en cada nodo; pantallas de resultado con banda verde/ámbar/roja.', search: 'construction superintendent radio; concrete pump boom', build: 'Ramificación en Storyline: 7 diapositivas de decisión, 6 finales. Variables: M2_Path (texto), M2_Outcome. Cada final muestra el comprobante de la cita. El botón Repetir regresa a n1.' } },

      { type: 'accordion', title: 'Qué funcionó, y por qué',
        items: [
          { title: 'Primero retira a la gente, luego discute', body: `Aleja a la cuadrilla del borde antes de la conversación. Así nadie está expuesto mientras hablan.` },
          { title: 'Di tu autoridad con claridad', body: `"Estoy designada para protección contra caídas en esta obra." Sin disculpas, sin amenazas.` },
          { title: 'Trae la solución con el problema', body: `Marco responde al calendario. "Diez minutos, la pluma pasa por encima del barandal" le gana a "no puedes hacer eso".` },
          { title: 'Mantente firme cuando regrese la presión', body: `La limpieza, el final del turno, el viernes en la tarde: ahí es cuando los barandales se quedan abajo. Tu decisión no se vence a las 7:06.` }
        ],
        narration: `Cuatro cosas funcionaron en ese escenario. Primero retira a la gente. Di tu autoridad con claridad. Trae una solución, no solo un problema. Y mantente firme cuando regrese la presión, porque siempre regresa.` },

      { type: 'quote', speaker: 'marco', mood: 'calm',
        text: `No me digas lo que no puedo hacer. Dime cómo colamos a tiempo sin que nadie se caiga. Con eso sí puedo trabajar.`,
        narration: `Marco no es el malo. Tiene al dueño en el teléfono todas las mañanas. Dale algo con lo que pueda trabajar.` },

      { type: 'callout', variant: 'monday', title: 'Para el lunes',
        body: `Pide tu designación por escrito. Debe decir qué puedes parar, qué puedes ordenar que se corrija y cuánto puedes gastar sin llamarle a nadie. Si no lo dice, eres "nada más la persona que se dio cuenta".`,
        narration: `Tu tarea del lunes: consigue tu designación por escrito. Debe decir qué puedes parar, qué puedes ordenar que se corrija y cuánto puedes gastar sin pedir permiso. Si no lo dice, eres nada más la persona que se dio cuenta.` }
    ] }
  ],

  kc: { title: 'Repaso de conocimientos: Módulo 2', questions: [
    { question: `Según 1926.32(f), ¿qué dos cosas hacen que alguien sea persona competente?`,
      options: [
        { text: `Un certificado de capacitación y cinco años de experiencia`, correct: false, fb: `Ninguna de las dos está en la definición.` },
        { text: `Ser capaz de identificar peligros existentes y previsibles, y tener autorización para tomar medidas correctivas inmediatas`, correct: true, fb: `Las dos partes, siempre.` },
        { text: `Una carta de designación y un examen firmado`, correct: false, fb: `Los papeles ayudan a comprobarlo. No son la definición.` }
      ],
      explain: `Capacidad más autorización. Una sola no alcanza.`, cite: '1926.32(f)' },
    { question: `La eslinga con amortiguador de un trabajador detuvo una caída corta. El paquete se ve bien. ¿Qué sigue?`,
      options: [
        { text: `El trabajador la inspecciona y la sigue usando si se ve bien.`, correct: false, fb: `Los usuarios inspeccionan antes de usar, pero el equipo que detuvo una caída necesita más que una mirada del usuario.` },
        { text: `Sale de servicio de inmediato y se queda fuera a menos que una persona competente determine que no tiene daño y el fabricante permita volver a usarla.`, correct: true, fb: `Correcto. Casi todos los fabricantes dicen que se destruya.` },
        { text: `Mandarla al ingeniero para que recalcule su capacidad.`, correct: false, fb: `No es una decisión de la persona calificada.` }
      ],
      explain: `Los componentes que recibieron una carga de impacto salen de servicio de inmediato.`, cite: '1926.502(d)(19)' },
    { question: `¿Quién debe diseñar un anclaje que no tiene capacidad de 5,000 libras por trabajador?`,
      options: [
        { text: `Una persona calificada, con un factor de seguridad de por lo menos dos`, correct: true, fb: `Correcto.` },
        { text: `La persona competente, usando su criterio`, correct: false, fb: `El criterio no es un diseño.` },
        { text: `El trabajador que lo usa`, correct: false, fb: `Nunca.` }
      ],
      explain: `Los anclajes deben aguantar 5,000 libras por trabajador o estar diseñados, instalados y usados bajo una persona calificada con FS ≥ 2.`, cite: '1926.502(d)(15)' },
    { question: `Marco dice "No es tu decisión" sobre un borde abierto con trabajadores a cuatro pies. ¿Cuál es la mejor primera acción?`,
      options: [
        { text: `Discutir la regla con Marco hasta que esté de acuerdo.`, correct: false, fb: `La cuadrilla está expuesta todo el tiempo que discutes.` },
        { text: `Retirar a los trabajadores del borde, y luego explicar tu autoridad y ofrecer una solución.`, correct: true, fb: `Primero la gente, luego la conversación, luego la solución.` },
        { text: `Documentarlo y reportarlo en la junta semanal.`, correct: false, fb: `Eso no es inmediato.` }
      ],
      explain: `Las medidas correctivas inmediatas empiezan por quitar la exposición.`, cite: '1926.32(f)' }
  ] }
});
