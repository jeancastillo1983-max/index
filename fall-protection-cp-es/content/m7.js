/* ==========================================================================
   Module 7 — Rescue: the plan before the fall (30 min · Rise + Storyline)
   Objectives: why prompt rescue is required and the danger of suspension
   intolerance; write a site-specific rescue plan; verify it works before
   work starts.
   Facts verified (Nov 2026): OSHA SHIB 03-24-2004 (rev. 2011) — rescue as
   quickly as possible, not a standard; NIOSH: suspension trauma may develop in
   5–30 min in an unconscious/immobilized worker; ANSI/ASSP Z359.2 program
   guidance commonly cited as "reach the fallen worker within ~6 minutes".
   Spanish edition: learner-facing strings translated; ids/cites unchanged.
   ========================================================================== */
COURSE.addModule({
  id: 'm7', num: 7, title: 'Rescate: el plan antes de la caída', minutes: 30,
  build: 'Rise + Storyline',
  tagline: 'El arnés la detuvo. Ahora empieza a correr el reloj.',
  hero: 'img_m7_hero',
  objectives: [
    'Explicar por qué se exige un rescate inmediato y el peligro de la intolerancia por suspensión.',
    'Escribir un plan de rescate para cada sitio: autorrescate, rescate asistido y cuándo llamar a los servicios de emergencia.',
    'Verificar que el plan de rescate funciona antes de empezar el trabajo.'
  ],
  citations: ['29 CFR 1926.502(d)(20)', '29 CFR 1926.502(d)(19)', 'OSHA SHIB 03-24-2004 (Suspension Trauma/Orthostatic Intolerance, rev. 2011)', 'NIOSH suspension trauma research (5–30 min onset when immobile)', 'ANSI/ASSP Z359.2', 'ANSI/ASSP Z359.4'],
  jobAids: [
    { title: 'Plantilla de plan de rescate', file: 'jobaids/rescue-plan-template.html', pdf: 'jobaids/pdf/rescue-plan-template.pdf',
      desc: 'Plan de rescate de una página para cualquier área de trabajo, más un ejemplo lleno del techo de Riverside.' }
  ],
  lessons: [

    /* ------------------------------------------------------------------ */
    { id: 'm7-l1', title: 'Dee está colgando', minutes: 9, blocks: [
      { type: 'hero', kicker: 'Módulo 7 · Rescate', title: 'El plan antes de la caída',
        text: `Todos planean cómo detener la caída. Casi nadie planea qué pasa después de que el arnés la detiene.`,
        media: 'img_m7_hero',
        narration: `Esta es una pregunta que casi ninguna cuadrilla se hace hasta que es demasiado tarde. El arnés funcionó. La línea autorretráctil se trabó. Tu trabajador está vivo, colgando del costado del edificio. ¿Y ahora qué? ¿Quién va, con qué y qué tan rápido?`,
        sb: { visual: 'Foto a sangre completa: canasta de plataforma elevadora junto al borde de un edificio, trabajador con arnés.', search: 'aerial lift construction rescue harness', build: 'Rise: Banner (imagen con texto encima) como apertura de la lección.' } },

      { type: 'quote', speaker: 'tasha', mood: 'serious',
        text: `Yo pensaba que el plan de rescate era una hoja en la carpeta. Luego vi a alguien colgando.`,
        narration: `Te lo voy a decir derecho. Por años pensé que el plan de rescate era una hoja en la carpeta de la obra que llenaba el de seguridad. Luego vi a alguien colgando. Eso te cambia la forma de pensar.` },

      { type: 'text', heading: 'Esta te toca a ti',
        body: [`Dee está en la losa del Nivel 3, lado este, quitando cimbra de borde. Está amarrada a una SRL por encima de la cabeza, como debe ser.`,
               `Tú tomas las decisiones. El reloj corre con cada opción y no se detiene porque estés pensando.`],
        narration: `En esta tú eres Tasha. Dee está amarrada como debe ser, a una línea de vida autorretráctil por encima de la cabeza. Aun así, la caída pasa. Cada decisión que tomas cuesta tiempo, y el reloj de arriba no se detiene mientras piensas. Adelante.` },

      { type: 'scenario', id: 'm7-clock', title: 'Escenario con reloj: Dee está colgando',
        intro: `Riverside, Nivel 3, borde este. Cada opción cuesta tiempo. Fíjate en el reloj.`,
        clock: { label: 'Tiempo que Dee lleva colgando', unit: 'min', limit: 15, warnAt: 6 },
        start: 'n0',
        narration: `Seis cuarenta y cinco de la mañana. Antes de que alguien se acerque al borde, tienes una sola oportunidad para revisar el plan de rescate. Después, el día sigue su curso.`,
        sb: { visual: 'Escena de Storyline: borde este del N3. Reloj arriba a la derecha (mm). Avatar de Dee colgando junto al borde de la losa; íconos de plataforma elevadora, equipo de rescate y teléfono.', search: 'construction worker hanging harness illustration; boom lift', build: 'Storyline: variable numérica Clock (min) +time en cada opción; Clock>=6 cambia el reloj a estado ámbar, >=15 rojo. Bifurca con la variable LiftChecked (true/false) definida en n0. Los finales van en capas separadas con Volver a jugar.' },
        nodes: {
          n0: { speaker: 'ray',
            text: `6:45 a. m. Ray te hace una seña para que no te preocupes: “El rescate está cubierto. La plataforma elevadora está en el lado este, las llaves están en la oficina de obra. Estamos bien”. La cuadrilla empieza en diez minutos.`,
            choices: [
              { text: `Ir ahora a la plataforma. ¿Están las llaves? ¿Tiene carga la batería? ¿Quién la puede operar hoy?`, next: 'n0check', tone: 'good', time: 0,
                fb: `Dos minutos antes del trabajo valen más que diez minutos durante un rescate. Ray pone los ojos en blanco y camina contigo.` },
              { text: `Confiar en Ray. Lleva años operando esa plataforma.`, next: 'fall_u', tone: 'bad', time: 0,
                fb: `A lo mejor tiene razón. Lo vas a averiguar en el peor momento posible.` }
            ] },
          n0check: { speaker: 'tasha',
            text: `La batería marca 20%. La conectas. Las llaves van a la caja con candado de la plataforma, y tú y Ray saben la clave. Ray la opera; tú vas en la canasta.`,
            choices: [
              { text: `A trabajar.`, next: 'fall_c', tone: 'good', time: 0,
                fb: `Ese es todo el truco: el plan solo funciona si alguien lo revisó hoy.` }
            ] },
          fall_c: { speaker: 'dee',
            text: `10:12 a. m. Un panel de cimbra se bota y Dee cae por el borde. La SRL se traba. Queda colgando unos 8 pies abajo del borde de la losa, consciente, respirando agitada. El reloj empieza.`,
            choices: [
              { text: `Verla y hablarle. Decirle que ya va la ayuda y que meta los pies en sus correas de alivio. Por radio: “Caída, lado este, Nivel 3, plan de rescate ya”.`, next: 'n2c', tone: 'good', time: 1,
                fb: `Primero el contacto de voz. A un trabajador que ves y que te habla lo puedes guiar. Las correas de alivio le quitan presión a las piernas.` },
              { text: `Llamar al 911 y esperar a los bomberos. Ellos son los expertos.`, next: 'wait911', tone: 'bad', time: 1,
                fb: `Llama al 911, sí. Pero el 911 es una llamada, no un plan de rescate.` },
              { text: `Asomarte por el borde y tratar de agarrarla del arnés.`, next: 'hero', tone: 'bad', time: 1,
                fb: `Ahora eres la segunda persona junto a un borde abierto sin estar amarrada.` }
            ] },
          fall_u: { speaker: 'dee',
            text: `10:12 a. m. Un panel de cimbra se bota y Dee cae por el borde. La SRL se traba. Queda colgando unos 8 pies abajo del borde de la losa, consciente, respirando agitada. El reloj empieza.`,
            choices: [
              { text: `Verla y hablarle. Decirle que ya va la ayuda y que meta los pies en sus correas de alivio. Por radio: “Caída, lado este, Nivel 3, plan de rescate ya”.`, next: 'n2u', tone: 'good', time: 1,
                fb: `Primero el contacto de voz. A un trabajador que ves y que te habla lo puedes guiar.` },
              { text: `Llamar al 911 y esperar a los bomberos. Ellos son los expertos.`, next: 'wait911', tone: 'bad', time: 1,
                fb: `Llama al 911, sí. Pero el 911 es una llamada, no un plan de rescate.` },
              { text: `Asomarte por el borde y tratar de agarrarla del arnés.`, next: 'hero', tone: 'bad', time: 1,
                fb: `Ahora eres la segunda persona junto a un borde abierto sin estar amarrada.` }
            ] },
          wait911: { speaker: 'marco',
            text: `Marco está al teléfono con la central de emergencias. Tienen que encontrar el portón, las escaleras, el lado correcto del edificio. Dee no deja de preguntar cuánto falta.`,
            choices: [
              { text: `Seguir esperando a los bomberos.`, next: 'end911', tone: 'bad', time: 12,
                fb: `Doce minutos de espera. Dee estuvo colgando todo ese tiempo.` }
            ] },
          n2c: { speaker: 'dee',
            text: `Minuto 1. Dee está hablando. Tiene un pie en una correa de alivio. El plan dice: plataforma elevadora por el lado este, Ray la opera, tú vas en la canasta. ¿Quién hace qué ahora mismo?`,
            choices: [
              { text: `Ray opera la plataforma. Marco llama al 911 y manda a alguien al portón a recibirlos. Tú sigues hablando con Dee.`, next: 'lift_c', tone: 'good', time: 3,
                fb: `El rescate y el 911 van al mismo tiempo. Alguien recibe a los paramédicos en el portón para que no anden perdidos en la obra.` },
              { text: `Todos se detienen hasta que se llame al 911, y luego arrancan la plataforma.`, next: 'lift_c', tone: 'ok', time: 5,
                fb: `Llegaste, pero quemaste dos minutos. Llama al 911 en paralelo, nunca primero y a esperar.` },
              { text: `Agarrar a tres trabajadores y subirla jalando la línea de la SRL.`, next: 'haul', tone: 'bad', time: 3,
                fb: `Jalar a una persona a mano sobre el filo de una losa es como se cortan las líneas y se lastiman los rescatistas.` }
            ] },
          haul: { speaker: 'ray',
            text: `Ganan un pie. La línea se está tallando contra el borde de la losa y Dee grita que el arnés la está apretando. Ray: “Esto no está funcionando”.`,
            choices: [
              { text: `Paren. Sigan el plan: Ray a la plataforma, Marco al 911.`, next: 'lift_c', tone: 'ok', time: 3,
                fb: `Buena corrección. Los rescates improvisados gastan los minutos que el plan estaba hecho para salvar.` }
            ] },
          lift_c: { speaker: 'ray',
            text: `La plataforma tiene carga y las llaves están en la caja con candado. Ray pone la canasta junto a Dee. Tú vas en la canasta, amarrada a su anclaje. ¿Qué sigue?`,
            choices: [
              { text: `Primero conectar el arnés de Dee al anclaje de la canasta con una eslinga de rescate. Luego soltar la SRL, meterla y bajarla al nivel del suelo.`, next: 'after_c', tone: 'good', time: 3,
                fb: `Conecta antes de desconectar. Ella nunca queda sin estar conectada a algo, ni por un segundo.` },
              { text: `Desconectar primero su SRL para que se suba más rápido.`, next: 'endunclip', tone: 'bad', time: 1,
                fb: `Por unos segundos no estuvo conectada a nada, a 25 pies de altura.` }
            ] },
          after_c: { speaker: 'dee',
            text: `Dee ya está en el suelo. Dice que está bien y quiere terminar su turno para que nadie piense que es débil.`,
            choices: [
              { text: `Los paramédicos la revisan. La SRL se retira de servicio y se etiqueta. Llamas al gerente de seguridad y haces el reporte.`, next: 'endgood', tone: 'good', time: 1,
                fb: `Cualquiera que haya colgado en un arnés recibe una evaluación médica. El equipo que detuvo una caída queda fuera de servicio hasta que una persona competente diga lo contrario.`, cite: '1926.502(d)(19)' },
              { text: `Si dice que está bien, está bien. Agua, un descanso y de vuelta al trabajo.`, next: 'endfine', tone: 'bad', time: 1,
                fb: `“Estoy bien” es la adrenalina hablando.` }
            ] },
          n2u: { speaker: 'dee',
            text: `Minuto 1. Dee está hablando, con un pie en una correa de alivio. Le pides a Ray por radio que traiga la plataforma elevadora.`,
            choices: [
              { text: `Ray opera la plataforma. Marco llama al 911 y manda a alguien al portón. Tú sigues hablando con Dee.`, next: 'nokeys', tone: 'good', time: 3,
                fb: `Los papeles correctos. Ahora vas a ver si el plan era real.` },
              { text: `Agarrar a tres trabajadores y subirla jalando la línea de la SRL.`, next: 'nokeys', tone: 'bad', time: 4,
                fb: `Ganan un pie, la línea se talla contra el borde y pierdes cuatro minutos antes de ir por la plataforma.` }
            ] },
          nokeys: { speaker: 'ray',
            text: `Ray está en la plataforma. No hay llaves. Están en la oficina de obra, y la oficina está cerrada con llave. De todos modos, la batería marca 20%. Es el minuto 5.`,
            choices: [
              { text: `Pasar al respaldo: el equipo de rescate en la caja de herramientas del Nivel 3. Tú y Ray lo arman en la viga y bajan a Dee al Nivel 2.`, next: 'downlate', tone: 'ok', time: 6,
                fb: `El respaldo funcionó porque alguien lo tenía surtido. Estuvo demasiado cerca.` },
              { text: `Mandar a alguien corriendo por la llave de la oficina y esperar la plataforma.`, next: 'downlate', tone: 'bad', time: 9,
                fb: `Nueve minutos más. Todos con Dee colgando.` }
            ] },
          downlate: { speaker: 'dee',
            text: `Por fin bajan a Dee. Está pálida, sudando, y dice que tiene náuseas y mareo.`,
            choices: [
              { text: `Los paramédicos se la llevan. La SRL se etiqueta fuera de servicio. Llamas al gerente de seguridad y corriges el plan hoy mismo.`, next: 'endlate', tone: 'ok', time: 1,
                fb: `La atención posterior fue correcta. Pero el plan falló en el único paso que nadie revisó.`, cite: '1926.502(d)(20)' },
              { text: `Sentarla en la oficina de obra hasta que se sienta mejor.`, next: 'endlatebad', tone: 'bad', time: 1,
                fb: `Pálida, sudando y mareada después de colgar es una emergencia médica, no un descanso.` }
            ] },
          endgood: { end: true, outcome: 'good', title: 'Dee está abajo, revisada y a salvo',
            text: `Contacto de voz en un minuto, la plataforma junto a ella para el minuto 4, abajo como en el 8. Eso pasó porque alguien revisó la plataforma antes del trabajo, no porque el día saliera bien.`, cite: '1926.502(d)(20)' },
          endfine: { end: true, outcome: 'ok', title: 'Buen rescate, mal final',
            text: `El rescate fue rápido. Luego mandaste de vuelta al trabajo, sin revisión médica, a una trabajadora que acababa de colgar en un arnés, y la SRL que la detuvo volvió a usarse. Las dos cosas ahora son tu responsabilidad.`, cite: '1926.502(d)(19)' },
          endunclip: { end: true, outcome: 'bad', title: 'Conectada a nada',
            text: `Logró meterse a la canasta. Por tres segundos, a 25 pies de altura, lo único que la sostenía eran sus manos. Conéctala al sistema de rescate antes de desconectarla del sistema de detención. Siempre.`, cite: 'ANSI/ASSP Z359.4' },
          endlate: { end: true, outcome: 'ok', title: 'Ya está abajo. Demasiado cerca.',
            text: `El plan decía “plataforma elevadora”. Nadie revisó que la plataforma de verdad pudiera arrancar. El respaldo salvó el día. Cinco minutos a las 6:45 te habrían ahorrado casi todo el reloj.`, cite: '1926.502(d)(20)' },
          endlatebad: { end: true, outcome: 'bad', title: 'El plan falló dos veces',
            text: `La plataforma no estaba lista, y la atención posterior no estuvo. Dee pasa la noche en el hospital. El rescate no termina cuando los pies tocan el suelo.`, cite: 'OSHA SHIB 03-24-2004' },
          end911: { end: true, outcome: 'bad', title: 'El 911 no es un plan',
            text: `Los bomberos llegan en el minuto 13 y todavía tienen que encontrar cómo subir. Dee lleva un cuarto de hora colgando, pálida y apagándose. Llama al 911, siempre. Pero tu cuadrilla es el rescate.`, cite: '1926.502(d)(20)' },
          hero: { end: true, outcome: 'bad', title: 'Casi dos caídas',
            text: `Ray te agarra del chaleco y te jala lejos del borde. Los rescates improvisados son como una caída se vuelve dos. Vuelve a jugar y sigue el plan.`, cite: '1926.502(d)(20)' }
        } },

      { type: 'callout', variant: 'tip', title: 'Lo que tuvo la mejor jugada',
        body: [`Contacto de voz en el primer minuto. Rescate y 911 al mismo tiempo. Alguien en el portón.`,
               `Y una cosa aburrida a las 6:45: alguien revisó la plataforma.`],
        narration: `Fíjate en la jugada que salió bien. Nada heroico. Contacto de voz de inmediato, el rescate y la llamada al 911 al mismo tiempo, alguien en el portón para los paramédicos. Y una revisión aburrida antes de empezar el turno. Así se ve un rescate de verdad.` },

      { type: 'continue', label: 'Por qué importan los minutos' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm7-l2', title: 'Por qué importan los minutos', minutes: 6, blocks: [
      { type: 'text', heading: 'El arnés funcionó. Colgar es otro problema.',
        body: [`Las correas de las piernas aprietan venas grandes. Si el trabajador no puede mover las piernas, la sangre se acumula ahí y llega menos al corazón y al cerebro.`,
               `Eso es la intolerancia por suspensión, u ortostática. Primero el desmayo, luego algo peor, y puede pasar en minutos. <cite>OSHA SHIB 03-24-2004</cite>`],
        narration: `Un arnés que te detiene está haciendo su trabajo. Colgar en él es otro problema. Las correas de las piernas aprietan venas grandes. Si no puedes mover las piernas, la sangre se acumula ahí abajo y menos sangre regresa al corazón y al cerebro. OSHA le llama intolerancia ortostática. También lo vas a oír como trauma por suspensión. Como le llames, puede tumbar a alguien en minutos.`,
        sb: { visual: 'Silueta simple de un cuerpo con arnés, correas de las piernas resaltadas, flechas hacia abajo en las piernas.', search: 'full body harness diagram', build: 'Rise: bloque de texto + imagen (diagrama hecho con formas).' } },

      { type: 'stats',
        items: [
          { value: '5–30 min', label: 'qué tan rápido puede aparecer el trauma por suspensión en un trabajador inconsciente o que no se puede mover', source: 'Resumen de investigación de NIOSH (CDC Stacks)' },
          { value: '≈6 min', label: 'meta común de los programas para llegar a un trabajador caído con la voz o con la mano', source: 'Guía de programas administrados ANSI/ASSP Z359.2' },
          { value: 'Inmediato', label: 'lo que exige la regla: rescatarlos, o asegurarte de que puedan rescatarse solos', source: '29 CFR 1926.502(d)(20)' }
        ],
        note: `Nadie se gana una medalla por un rescate de 40 minutos. Planea en minutos.`,
        narration: `Tres números para llevar contigo. De cinco a treinta minutos: así de rápido se puede poner grave para alguien que está inconsciente o no se puede mover. Unos seis minutos: esa es la meta que usan casi todos los programas de protección contra caídas para llegar al trabajador con la voz o con la mano. E inmediato: esa es la palabra en la regla de OSHA. No tarde o temprano. Inmediato.`,
        sb: { visual: 'Tres recuadros de cifras con un ícono de cronómetro.', search: 'stopwatch icon', build: 'Rise: Statement/Image & Text de tres columnas; fuentes en los pies de foto.' } },

      { type: 'accordion',
        items: [
          { title: 'Señales a vigilar mientras cuelgan', body: `Piel pálida o grisácea, sudor, mareo, náuseas, confusión, quedarse callado. Si deja de contestar, ya es urgente.` },
          { title: 'Lo que hace el trabajador que cuelga', body: `Mantener la calma. Sacar las correas de alivio contra trauma y pararse en ellas. Seguir moviendo las piernas. Seguir hablando con quien esté en la losa.` },
          { title: 'Lo que nunca haces', body: `Ir al borde sin estar amarrado. Cortar la línea. Jalarlo a mano sobre un filo. Desconectarlo del sistema de detención antes de conectarlo al sistema de rescate.` },
          { title: 'Cuando ya está abajo', body: `Trátalo como emergencia médica: evaluación de los paramédicos aunque diga que está bien, y sigue sus indicaciones. El equipo que lo detuvo se retira de servicio. <cite>1926.502(d)(19)</cite>` }
        ],
        narration: `Abre cada uno. Las señales a vigilar mientras alguien cuelga. Lo que el trabajador en el arnés debe estar haciendo. Lo que nunca haces, por más feo que se vea. Y lo que pasa cuando ya está abajo.`,
        sb: { visual: 'Acordeón con íconos: ojo, persona, mano de alto, ambulancia.', search: 'first aid icon', build: 'Rise: bloque Accordion (4 pestañas).' } },

      { type: 'cards', title: '¿Mito o verdad de campo?', mode: 'myth',
        cards: [
          { front: `“Los bomberos lo van a bajar”.`, back: `Tal vez, tarde o temprano. Suma la llamada, el trayecto, el portón, las escaleras y su preparación, todo mientras tu trabajador cuelga. OSHA le pone el rescate inmediato al empleador, no a la central del 911.`, verdict: 'myth', cite: '1926.502(d)(20)' },
          { front: `“Si el arnés aguantó, ya pasó lo difícil”.`, back: `El arnés compró tiempo. Colgar sin moverse puede volverse mortal en minutos. El rescate es la segunda mitad de la protección contra caídas.`, verdict: 'myth', cite: 'OSHA SHIB 03-24-2004' },
          { front: `“Las correas de alivio contra trauma compran tiempo”.`, back: `Cierto. Pararse en ellas le quita presión a las correas de las piernas y deja que las piernas bombeen sangre. Compran minutos. No reemplazan un rescate.`, verdict: 'truth' },
          { front: `“Ya que está abajo y hablando, puede terminar el turno”.`, back: `Cualquiera que haya colgado en un arnés recibe una evaluación médica, y el equipo que lo detuvo queda fuera de servicio hasta que una persona competente lo libere.`, verdict: 'myth', cite: '1926.502(d)(19)' }
        ],
        narration: `Voltea cada tarjeta. Decide primero: ¿mito o verdad de campo? Luego compruébalo.`,
        sb: { visual: 'Tarjetas que se voltean; frente: cita con letra estilo manuscrito; reverso: sello MITO / VERDAD DE CAMPO.', search: 'firefighter ladder truck', build: 'Rise: cuadrícula de Flashcards (4 tarjetas), texto al frente + texto al reverso con etiqueta de veredicto.' } },

      { type: 'reflect', id: 'm7-gut-rescue',
        prompt: `Pregúntate: si alguien en tu obra estuviera colgando ahora mismo, ¿quién lo bajaría y con qué?`,
        placeholder: `Di el nombre de la persona y el equipo. “Alguien lo resolvería” no cuenta.`,
        narration: `Pregúntate. Es privado, nadie lo califica. Si alguien en tu obra estuviera colgando ahora mismo, en este minuto, ¿quién lo baja? ¿Con qué? Sé honesto.` },

      { type: 'continue', label: 'Opciones de rescate' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm7-l3', title: 'Opciones de rescate y tu plan', minutes: 8, blocks: [
      { type: 'quote', speaker: 'ray', mood: 'pushback',
        text: `Veintiocho años y nunca hemos necesitado un plan de rescate.`,
        narration: `Ray lo dice como si fuera prueba. Veintiocho años y nunca ha necesitado un plan de rescate.` },
      { type: 'quote', speaker: 'tasha', mood: 'calm',
        text: `Veintiocho años y todavía no lo has necesitado. Para eso es tener uno.`,
        narration: `Y le digo lo que te diría a ti. Todavía. Todavía no lo has necesitado. Un plan de rescate es como un extintor. Nadie quiere necesitarlo, y nadie quiere descubrir que está vacío.` },

      { type: 'process', title: 'Tus opciones de rescate, de la más rápida a la más lenta',
        steps: [
          { title: 'Autorrescate', body: `Un trabajador consciente y sin lesiones llega por su cuenta a una superficie segura: una losa cercana, una escalera que tú pones o una SRL con descenso integrado. Cuenta con esto solo si el trabajador está capacitado y el arreglo lo permite.` },
          { title: 'Rescate asistido con plataforma elevadora', body: `Una plataforma de pluma o de tijera lleva una canasta hasta el trabajador. Rápido y controlado, si la plataforma está en la obra, cargada, con llaves, alcanza y la opera alguien capacitado.` },
          { title: 'Rescate asistido con equipo de rescate', body: `Un sistema de izado o descenso ya armado en el anclaje permite que personal capacitado suba o baje al trabajador a un nivel seguro. Excelente respaldo donde la plataforma no alcanza. <cite>ANSI/ASSP Z359.4</cite>` },
          { title: 'Rescate con escalera', body: `Solo a poca altura y con un trabajador consciente que pueda ayudar. Nunca le pidas a un trabajador mareado que baje solo.` },
          { title: 'Servicios de emergencia, siempre, en paralelo', body: `Llama al 911 en el momento en que pasa y manda a alguien al portón. Los paramédicos atienden al trabajador. Tu cuadrilla lo baja.` }
        ],
        narration: `Estas son tus opciones, más o menos de la más rápida a la más lenta. Autorrescate, si el trabajador puede hacerlo. Una plataforma elevadora, si está lista. Un equipo de rescate, como respaldo donde la plataforma no alcanza. Una escalera, solo a poca altura y solo con alguien que pueda ayudar. Y el 911, cada vez, sin falta, pero al mismo tiempo que tu rescate, no en lugar de él.`,
        sb: { visual: 'Pasos del proceso con íconos simples: persona, plataforma de pluma, polea, escalera, teléfono.', search: 'boom lift; rescue pulley system; ladder', build: 'Rise: bloque Process, 5 pasos + resumen.' } },

      { type: 'labeled', src: 'assets/art/m7-rescue-options.svg',
        alt: 'Corte del edificio de Riverside: una trabajadora cuelga de una SRL debajo del borde del Nivel 3; una plataforma de pluma se acerca desde el estacionamiento este; un equipo de rescate está listo en la losa del Nivel 3 cerca del anclaje; un miembro de la cuadrilla espera a los paramédicos en el portón.',
        markers: [
          { x: 47, y: 68, title: 'La trabajadora caída', body: `Consciente, hablando, parada en sus correas de alivio. Tu primer trabajo es el contacto de voz.` },
          { x: 41, y: 45, title: 'Anclaje por encima + SRL', body: `El sistema que la detuvo. Después del rescate se retira de servicio. <cite>1926.502(d)(19)</cite>` },
          { x: 35, y: 53, title: 'Equipo de rescate, listo en el Nivel 3', body: `Sistema de descenso ya armado en la caja de herramientas cerca del anclaje: el respaldo cuando la plataforma no alcanza.` },
          { x: 68, y: 81, title: 'Plataforma de pluma', body: `Plan principal. Revisada hoy: cargada, llaves en la caja con candado, operador asignado.` },
          { x: 90, y: 77, title: 'Corredor al portón', body: `Una persona recibe a los paramédicos en el portón y los guía adentro. Ahorra minutos cada vez.` }
        ],
        narration: `Toca cada marcador. Así se ve un arreglo de rescate de verdad en Riverside. La trabajadora, el anclaje que la detuvo, el equipo de respaldo, la plataforma y la persona que casi todas las cuadrillas olvidan: el que corre al portón.`,
        sb: { visual: 'Corte en SVG a la medida (assets/art/m7-rescue-options.svg) con 5 marcadores numerados.', search: 'construction site boom lift building edge', build: 'Rise: bloque Labeled graphic, 5 marcadores. Alternativa en Storyline: marcadores con capas al pasar el cursor.' } },

      { type: 'callout', variant: 'warning', title: 'Conecta antes de desconectar',
        body: `Primero el trabajador caído se conecta al sistema de rescate. Solo entonces se suelta el sistema de detención. Ni un segundo conectado a nada.`,
        narration: `Si te vas a acordar de una sola regla del rescate en sí, que sea esta. Conecta antes de desconectar. Primero el trabajador se conecta al sistema de rescate. Solo entonces sueltas el sistema que lo detuvo.` },

      { type: 'video', media: 'vid_m7',
        caption: `Planeación de rescate e intolerancia por suspensión (video en inglés).`,
        watchFor: `Fíjate cuánto tarda el rescate cuando el equipo ya está listo, y qué lo retrasa cuando no lo está.`,
        narration: `En este fíjate en los tiempos. Nota qué tan rápido va un rescate cuando el equipo está listo y la gente sabe lo que le toca, y qué se come el reloj cuando no.`,
        sb: { visual: 'Video de YouTube incrustado con imagen de portada.', search: 'n/a (web video)', build: 'Rise: Multimedia > Embed. Alternativa en Storyline: Web Object.' } },

      { type: 'sequence', id: 'm7-build-plan', title: 'Arma el plan: techo de Riverside',
        prompt: `Los techadores empiezan el lunes en el techo de TPO de 96 pies de ancho. Pon los pasos del plan de rescate en el orden en que tienen que pasar.`,
        items: [
          `Recorrer el techo y marcar cada lugar donde alguien podría quedar colgando`,
          `Escoger el rescate principal para cada lugar, y un respaldo`,
          `Preparar el equipo y revisarlo: plataforma cargada, llaves en la caja con candado, equipo de rescate inspeccionado en la escotilla`,
          `Asignar nombres: operador de la plataforma, quien va en la canasta, quien llama al 911, quien corre al portón`,
          `Hacer un simulacro a poca altura antes de empezar el trabajo en el techo`,
          `Si hay una caída: contacto de voz, correas de alivio, arrancar el rescate y llamar al 911 al mismo tiempo`,
          `Después: evaluación médica, equipo fuera de servicio, reporte y corregir el plan`
        ],
        fb: `Planear, preparar, asignar, practicar y luego responder. Casi todos los rescates que fallan se saltan la parte aburrida de en medio: revisar el equipo y nombrar a la gente.`,
        narration: `Te toca. Los techadores empiezan el lunes en el techo de Riverside. Pon estos pasos del plan de rescate en el orden en que tienen que pasar. Piensa qué tiene que estar listo antes de que alguien salga al borde.`,
        sb: { visual: 'Siete tarjetas de pasos con agarraderas para arrastrar, sobre un plano del techo desvanecido.', search: 'roof plan drawing', build: 'Storyline: secuencia de arrastrar y soltar (7 elementos), 2 intentos, la capa de retroalimentación muestra el orden correcto. Alternativa en Rise: la actividad Sorting no ordena—usar bloque de Storyline.' } },

      { type: 'continue', label: 'Demuestra que funciona' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm7-l4', title: 'Demuéstralo antes de empezar', minutes: 7, blocks: [
      { type: 'text', heading: 'Un plan en papel es una esperanza',
        body: [`La carpeta decía “plataforma elevadora”. No decía que la batería estaba al 20% y las llaves en una oficina cerrada.`,
               `Un plan de rescate solo es real cuando se revisa hoy, en esta área de trabajo, con esta gente.`],
        narration: `En el escenario con reloj, el plan decía plataforma elevadora. Lo que no decía era que la batería estaba baja y las llaves estaban encerradas en la oficina de obra. El papel no te falla. Lo que te falla es la diferencia entre el papel y la obra. Tu trabajo es cerrar esa diferencia antes de que alguien se acerque al borde.` },

      { type: 'mcq', id: 'm7-binder',
        question: `Marco: “El plan de rescate está en la carpeta de la oficina. Estamos bien”. Los techadores salen en 20 minutos. ¿Qué revisas primero?`,
        options: [
          { text: `Que la plataforma que dice el plan pueda alcanzar el borde del techo hoy, tenga carga, tenga llaves y que alguien del turno la pueda operar.`, correct: true, fb: `Sí. Equipo, acceso y gente, revisados hoy en el área de trabajo.` },
          { text: `Que el plan tenga firma y fecha.`, correct: false, fb: `Está bien tenerlo. Un plan firmado con la plataforma sin batería igual falla.` },
          { text: `Que todos tengan el 911 en su teléfono.`, correct: false, fb: `El 911 es parte de todo plan, nunca el plan completo.` },
          { text: `Nada. Si está en la carpeta, ya está aprobado.`, correct: false, fb: `Aprobado no es lo mismo que listo.` }
        ],
        explain: `Verifica el plan donde está el trabajo: equipo listo y funcionando, camino despejado, gente asignada y capacitada.`,
        cite: '1926.502(d)(20)',
        narration: `Una rápida. Marco dice que el plan está en la carpeta. Tienes veinte minutos. ¿Qué revisas primero?` },

      { type: 'checklist', id: 'm7-precheck', title: 'Revisión de rescate antes de la tarea (antes de que alguien vaya al borde)',
        items: [
          `Método de rescate definido para esta área de trabajo, más un respaldo`,
          `Plataforma en la obra, alcanza el lugar, con carga o combustible, llaves donde todos saben`,
          `Operador de la plataforma y quien va en la canasta asignados y en el turno de hoy`,
          `Equipo de rescate inspeccionado y listo en el área de trabajo`,
          `Correas de alivio contra trauma en cada arnés`,
          `Canal de radio o teléfono con señal en el área de trabajo`,
          `Dirección de la obra y portón a la vista; alguien asignado para recibir a los paramédicos`,
          `Camino de la plataforma despejado hoy (sin tapetes de grúa, entregas ni zanjas)`,
          `Simulacro hecho para esta área de trabajo, con esta cuadrilla`
        ],
        narration: `Esta es la revisión que hago antes de que alguien salga a un borde. Nueve puntos. Toma unos cinco minutos. Ve marcándolos y piensa si tu obra pasaría hoy.`,
        sb: { visual: 'Lista de verificación estilo tabla con clip, con casillas.', search: 'clipboard checklist construction', build: 'Rise: Checklist (o casillas en Storyline). Refleja la página 1 de la ayuda de trabajo del plan de rescate.' } },

      { type: 'callout', variant: 'field-check', title: 'Revisión en campo',
        body: `En tu trabajo actual, ¿dónde sería más difícil un rescate? ¿Qué estorba: el alcance, el acceso, un portón cerrado, una plataforma que no puede llegar?`,
        input: true,
        narration: `Piensa en tu propia obra ahora mismo. ¿Dónde sería más difícil bajar a alguien? Di el lugar, y di qué estorba.` },

      { type: 'download', title: 'Plantilla de plan de rescate',
        desc: `Una página por área de trabajo: método de rescate, respaldo, equipo, nombres, fecha del simulacro. La página 2 es el plan del techo de Riverside lleno como ejemplo.`,
        file: 'jobaids/rescue-plan-template.html', pdf: 'jobaids/pdf/rescue-plan-template.pdf',
        narration: `Esta es la plantilla que uso yo. Una página por área de trabajo. La segunda página es el plan del techo de Riverside, ya lleno, para que veas cómo se ve uno bien hecho.` },

      { type: 'callout', variant: 'monday', title: 'Para el lunes',
        body: `Escoge un área de trabajo donde la gente esté amarrada. Haz la revisión de rescate de nueve puntos antes de que salga la cuadrilla, y corrige lo primero que falle.`,
        narration: `Esto es para tu lunes. Escoge un área donde la gente esté amarrada. Haz la revisión de nueve puntos antes de que salgan. Algo va a fallar. Corrígelo. Ese es el trabajo.` }
    ] }
  ],

  kc: { title: 'Repaso de conocimientos: rescate', questions: [
    { question: `Dee está colgando de su SRL, consciente y hablando. ¿Qué pasa primero?`,
      options: [
        { text: `Contacto de voz: decirle que ya va la ayuda y que use sus correas de alivio, y luego arrancar el plan de rescate.`, correct: true, fb: `Sí. Primero el contacto, luego el plan, con el 911 en paralelo.` },
        { text: `Llamar al 911 y esperar a los bomberos.`, correct: false, fb: `Llama al 911, pero no esperes. Tu cuadrilla es el rescate.` },
        { text: `Asomarte por el borde y subirla jalando la línea.`, correct: false, fb: `Así es como una caída se vuelve dos.` }
      ],
      explain: `El rescate inmediato es trabajo del empleador. El 911 va en paralelo.`, cite: '1926.502(d)(20)' },
    { question: `¿Por qué es peligroso colgar en un arnés aunque la caída no haya lastimado al trabajador?`,
      options: [
        { text: `Las correas de las piernas restringen la circulación; un trabajador inmóvil puede perder el conocimiento en minutos.`, correct: true, fb: `Correcto. Eso es la intolerancia por suspensión (ortostática).` },
        { text: `El arnés se puede estirar hasta que el trabajador se resbale fuera de él.`, correct: false, fb: `Un arnés bien ajustado aguanta. El peligro es la circulación.` },
        { text: `No es peligroso si la SRL se trabó bien.`, correct: false, fb: `La SRL detuvo la caída. El reloj sigue corriendo.` }
      ],
      explain: `La sangre acumulada en las piernas significa que menos regresa al corazón y al cerebro.`, cite: 'OSHA SHIB 03-24-2004' },
    { question: `Durante un rescate con plataforma, el trabajador está junto a la canasta. ¿Cuál es el orden correcto?`,
      options: [
        { text: `Conectar al trabajador al anclaje de la canasta y luego soltar la SRL.`, correct: true, fb: `Conecta antes de desconectar.` },
        { text: `Soltar la SRL y luego conectar al trabajador a la canasta.`, correct: false, fb: `Eso deja al trabajador sin estar conectado a nada.` },
        { text: `El orden no importa si el trabajador se agarra del barandal.`, correct: false, fb: `Siempre importa.` }
      ],
      explain: `El trabajador nunca debe quedar desconectado durante el traslado.`, cite: 'ANSI/ASSP Z359.4' },
    { question: `¿Qué muestra que un plan de rescate de verdad se verificó antes de empezar el trabajo? (Selecciona todas las que apliquen.)`, multi: true,
      options: [
        { text: `La plataforma tenía carga y llaves en el área de trabajo esta mañana.`, correct: true, fb: `Sí.` },
        { text: `El operador y quien va en la canasta están asignados y en el turno de hoy.`, correct: true, fb: `Sí.` },
        { text: `El plan ha estado en la carpeta de la obra desde la movilización.`, correct: false, fb: `Lo viejo que esté en una carpeta no prueba nada.` },
        { text: `La cuadrilla hizo un simulacro a poca altura para esta área de trabajo.`, correct: true, fb: `Sí. Un simulacro encuentra las fallas.` }
      ],
      explain: `Verificado significa equipo, acceso y gente revisados en el área de trabajo, idealmente comprobado con un simulacro.`, cite: '1926.502(d)(20)' }
  ] }
});
