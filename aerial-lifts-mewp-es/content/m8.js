/* ==========================================================================
   Módulo 8 — Rescate: bajarlos (25 min · Rise + Storyline)
   Voz: Tasha (supervisora de MEWP en la obra), primera persona, de compañera a compañero.
   Facts (docs/aerial-lifts-mewp/FACTS-VERIFIED.md): 1926.453(b)(2)(ix) boom platforms have upper
   and lower controls; lower controls override the upper; lower controls are not operated without
   permission from the person in the lift, except in an emergency. ANSI/SAIA A92.22: documented
   rescue plan required [secondary source]. 1926.502(d)(20): prompt rescue (PFAS). OSHA SHIB
   03-24-2004: suspension (orthostatic) intolerance. Emergency lowering is generic here: always
   "per the manual and decals" of the machine.
   ========================================================================== */
COURSE.addModule({
  id: 'm8', num: 8, title: 'Rescate: cómo bajarlos', minutes: 25,
  build: 'Rise + Storyline',
  tagline: 'Antes de subir, sabe cómo vas a bajar.',
  hero: 'img_m8_hero',
  objectives: [
    'Usar los controles de tierra y el descenso de emergencia para bajar una plataforma cuando el operador no puede.',
    'Responder cuando un trabajador queda colgado del arnés debajo de la plataforma: bajar, alcanzar y conseguir ayuda médica rápido.',
    'Armar y revisar un plan de rescate para la MEWP antes de empezar: personas, controles, comunicación y respaldo.'
  ],
  citations: ['29 CFR 1926.453(b)(2)(ix)', 'ANSI/SAIA A92.22 (rescue plan)', '29 CFR 1926.502(d)(20)', 'OSHA SHIB 03-24-2004 (suspension/orthostatic intolerance)', 'ANSI/SAIA A92.24 (occupant training)'],
  jobAids: [{ title: 'Plan de rescate para MEWP', file: 'jobaids/mewp-rescue-plan.html', pdf: 'jobaids/pdf/mewp-rescue-plan.pdf',
              desc: 'Plan de rescate de una página para cada ubicación de la plataforma, más el plan del lote norte de Riverside ya llenado como ejemplo.' }],

  lessons: [
    /* ------------------------------------------------------------------ */
    { id: 'm8-l1', title: 'Decide primero: la plataforma no baja', minutes: 6, blocks: [
      { type: 'hero', kicker: 'Módulo 8 · Rescate', title: 'Cómo bajarlos',
        text: `La máquina está bien. El que la maneja, no. ¿Y ahora qué?`,
        media: 'img_m8_hero',
        narration: `Módulo ocho. Rescate. Casi siempre la máquina está bien. El que no está bien es la persona que va arriba. Antes de decir otra cosa, toma una decisión.`,
        sb: { visual: 'Foto a sangre completa: elevador de pluma levantado junto a la fachada de un edificio.', search: 'boom lift raised building facade', build: 'Rise: bloque Banner con imagen superpuesta.' } },

      { type: 'quote', speaker: 'ray', mood: 'worried',
        text: `Tasha… no me siento bien. Mareado. No puedo… me voy a sentar un segundo.`,
        narration: `Tasha. No me siento bien. Mareado. No puedo. Me voy a sentar un segundo.` },

      { type: 'mcq', id: 'm8-decide',
        question: `10:05 a. m. Ray está solo en la plataforma del elevador de pluma, a unos 40 pies, en la cara norte. Está recargado en el barandal y no contesta el radio. ¿Qué haces primero?`,
        options: [
          { text: `Lo gritas por radio, mandas a alguien a llamar al 911 y a esperarlos en la entrada, y te vas directo a los controles de tierra para bajarlo.`, correct: true, fb: `Así es. El camino más rápido para llegar a Ray es la máquina donde está parado. El 911 corre al mismo tiempo.` },
          { text: `Llamas al 911 y mantienes a todos lejos hasta que llegue el departamento de bomberos.`, correct: false, fb: `Llama al 911, siempre. Pero si esperas, Ray se queda allá arriba todo el tiempo que tarde la respuesta. Tu cuadrilla lo puede bajar ya.` },
          { text: `Te subes por la pluma para llegar a él.`, correct: false, fb: `Ahora tienes dos personas en altura y nadie en los controles de tierra.` },
          { text: `Traes otra plataforma y subes junto a él.`, correct: false, fb: `Ese es el respaldo si la máquina no baja. Los controles de tierra son más rápidos.` }
        ],
        explain: `Los controles inferiores (de tierra) pueden anular los controles de la plataforma, así que la cuadrilla en el suelo puede bajar la plataforma.`, cite: '1926.453(b)(2)(ix)',
        narration: `Son las diez y cinco. Ray está solo en la plataforma del elevador de pluma, a unos cuarenta pies, en la cara norte. Está recargado en el barandal y no contesta el radio. ¿Qué haces primero?`,
        sb: { visual: 'Ilustración: pluma levantada junto al muro cortina, Ray recargado en la plataforma; Tasha en el radio, en el suelo.', search: 'boom lift building facade', build: 'Storyline: elegir una con capas de retroalimentación; variable M8_FirstMove.' } },

      { type: 'callout', variant: 'receipt', title: 'El respaldo', cite: '1926.453(b)(2)(ix)',
        body: `Los elevadores de pluma tienen controles en la plataforma y en tierra, y los de tierra anulan los de la plataforma. No los usas sin el permiso del operador, salvo en una emergencia. Esto es una emergencia.`,
        narration: `Aquí está el respaldo. Los elevadores de pluma tienen controles en la plataforma y controles en tierra, y los de tierra anulan los de la plataforma. No los usas sin permiso del operador, salvo en una emergencia. Y esto es una emergencia.` },

      { type: 'reflect', id: 'm8-gut-ground',
        prompt: `Respuesta honesta: en la última plataforma que usaste, ¿podrías encontrar los controles de tierra y el descenso de emergencia en menos de un minuto?`,
        placeholder: 'Sí, no, o "creo que sí"…',
        narration: `Respuesta honesta. En la última plataforma que usaste, ¿podrías encontrar los controles de tierra y el descenso de emergencia en menos de un minuto? Esto nadie lo ve más que tú.` },

      { type: 'continue', label: 'Los controles de tierra' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm8-l2', title: 'Controles de tierra, descenso de emergencia, trabajador colgado', minutes: 8, blocks: [
      { type: 'labeled', src: 'assets/art/m8-ground-controls.svg',
        alt: 'Panel genérico de controles de tierra de un elevador de pluma: interruptor de llave, botón de habilitar función, palancas de pluma, telescopio y giro, botón de energía auxiliar para el descenso de emergencia, paro de emergencia, horómetro y luz de inclinación/sobrecarga.',
        markers: [
          { x: 17, y: 38, title: 'Interruptor de llave', body: `Escoge control de plataforma o de tierra. Gíralo a TIERRA (GROUND) para tomar el control desde abajo.` },
          { x: 39, y: 37, title: 'Habilitar función', body: `En casi todas las máquinas lo tienes que mantener apretado mientras usas una función. Si lo sueltas, se para.` },
          { x: 62, y: 72, title: 'Pluma, telescopio, giro', body: `Baja la plataforma con las mismas funciones que usa el operador. Vigila la plataforma todo el tiempo.` },
          { x: 24, y: 70, title: 'Energía auxiliar', body: `Descenso de emergencia cuando el motor o la energía principal fallan. Úsalo tal como dicen la calcomanía y el manual.` },
          { x: 80, y: 38, title: 'Paro de emergencia', body: `Para todo. En muchas máquinas, los paros de tierra y de plataforma tienen que estar jalados hacia afuera para que funcione.` },
          { x: 80, y: 78, title: 'Luces de alarma', body: `¿Prendida la luz de inclinación o sobrecarga? Lee el manual antes de mover cualquier otra cosa.` }
        ],
        narration: `Toca cada marcador. Este es un panel genérico. El tuyo se va a ver distinto, y justo por eso importa la familiarización. Llave a tierra. Mantén apretado habilitar función. Baja con las funciones de la pluma mientras vigilas la plataforma. Y si no hay energía, usa la energía auxiliar o el descenso manual, tal como dice la calcomanía.`,
        sb: { visual: 'SVG propio assets/art/m8-ground-controls.svg con 6 marcadores.', search: 'boom lift ground control panel', build: 'Rise: gráfico etiquetado, 6 marcadores. Nota: panel genérico; el instructor muestra la máquina de la obra durante la familiarización.' } },

      { type: 'process', title: 'Bajar una plataforma desde el suelo',
        steps: [
          { title: 'Avisa y ve', body: `Grítalo y dilo por radio. Una persona llama al 911 y los espera en la entrada. Tú vas a los controles de tierra.` },
          { title: 'Mira antes de mover', body: `¿Dónde está la plataforma? ¿Contra el muro, debajo de una marquesina, cerca de una línea? Planea el camino de bajada para que no se atore ni aplaste.` },
          { title: 'Toma el control', body: `Llave a tierra, jala los paros de emergencia, mantén habilitar función. Retrae y baja despacio, con un vigía mirando la plataforma.` },
          { title: '¿Sin energía? Descenso de emergencia', body: `Usa la energía auxiliar o el descenso manual tal como dicen la calcomanía y el manual. Debes saber dónde está antes de hoy.` },
          { title: 'Abajo y entregado', body: `Ayúdalo a salir, que no se mueva, y que el personal de emergencias (EMS) se haga cargo. La máquina se etiqueta fuera de servicio hasta que la revisen.` }
        ],
        narration: `Cinco pasos. Avisa y ve. Mira antes de mover cualquier cosa. Toma el control en la estación de tierra y baja despacio, con un vigía. Si no hay energía, usa el descenso de emergencia tal como dice la calcomanía. Luego entrégalo a emergencias y etiqueta la máquina.`,
        sb: { visual: 'Cinco pasos con íconos: radio, ojo, llave, batería, ambulancia.', search: 'boom lift ground controls emergency', build: 'Rise: bloque Process, 5 pasos.' } },

      { type: 'text', heading: 'Cuando el arnés detiene a alguien fuera de la plataforma',
        body: [`Si la pluma da un brinco o alguien sale disparado, el cordón amarrado al anclaje de la plataforma lo mantiene con la máquina. Ahora está colgado debajo de la plataforma.`,
               `Al bajar la plataforma, lo bajas con ella. Hazlo ya, y despacio, mirando lo que tiene debajo. <cite>1926.502(d)(20)</cite>`],
        narration: `Este es el otro rescate. Si la pluma da un brinco, o alguien sale disparado, el cordón amarrado al anclaje de la plataforma lo mantiene con la máquina. Eso es el sistema funcionando. Ahora está colgado debajo de la plataforma. Al bajar la plataforma, lo bajas con ella. Hazlo ya, y despacio, mirando lo que tiene debajo.` },

      { type: 'accordion',
        items: [
          { title: 'Por qué cuentan los minutos', body: `Quedarse colgado sin moverse en un arnés puede causar intolerancia por suspensión (ortostática): la sangre se junta en las piernas y el trabajador se puede desmayar en minutos. <cite>OSHA SHIB 03-24-2004</cite>` },
          { title: 'Qué hace el que está colgado', body: `Mantener la calma, usar las correas de alivio si el arnés las trae, mover las piernas y seguir hablando.` },
          { title: 'Lo que nunca haces', body: `Subirte por la pluma, asomarte fuera de otra plataforma sin estar amarrado, o desengancharlo antes de que esté asegurado.` },
          { title: 'Cuando ya está abajo', body: `Que lo revise el personal de emergencias aunque diga que está bien. El arnés y el cordón que lo detuvieron salen de servicio.` }
        ],
        narration: `Abre cada una. Por qué cuentan los minutos. Qué debe hacer el que está colgado. Lo que nunca haces. Y qué pasa cuando ya está abajo.`,
        sb: { visual: 'Acordeón con íconos: reloj, persona, mano de alto, ambulancia.', search: 'first aid icon', build: 'Rise: bloque Accordion, 4 pestañas.' } },

      { type: 'callout', variant: 'field-check', title: 'Revisión en campo', input: true,
        body: `Di el nombre de la persona en el suelo que podría manejar los controles de tierra de tu plataforma hoy. Si no puedes nombrarla, ahí está el hueco.`,
        narration: `Di el nombre de la persona en el suelo que podría manejar los controles de tierra de tu plataforma hoy. Si no puedes nombrar a nadie, acabas de encontrar el hueco.` },

      { type: 'continue', label: 'Haz el rescate' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm8-l3', title: 'Reloj de rescate: Ray a 40 pies', minutes: 11, blocks: [
      { type: 'text', heading: 'Este lo manejas tú',
        body: [`Empieza a las 6:40, antes de que nadie suba. Luego pasa lo que pasa en el día.`,
               `Cada decisión cuesta tiempo. El reloj no se detiene mientras piensas.`],
        narration: `Tú eres Tasha. Empieza a las seis cuarenta, antes de que nadie suba. Luego pasa lo que pasa en el día. Cada decisión cuesta tiempo, y el reloj no se detiene mientras piensas.` },

      { type: 'scenario', id: 'm8-clock', title: 'Reloj de rescate: Ray a 40 pies',
        intro: `Cara norte de Riverside, elevador de pluma de 60 pies. Cada decisión cuesta tiempo. Fíjate en el reloj.`,
        clock: { label: 'Tiempo que Ray lleva atorado allá arriba', unit: 'min', limit: 15, warnAt: 6 },
        start: 'n0',
        narration: `Seis cuarenta de la mañana. La pluma de Ray va a subir en la cara norte. Tienes una sola oportunidad de revisar el plan de rescate antes de que empiece el día.`,
        sb: { visual: 'Escena de Storyline: cara norte, pluma levantada junto al muro cortina, acero de la marquesina arriba de la entrada. Reloj arriba a la derecha. Avatares Ray, Dee, Nina, Marco.', search: 'boom lift building facade; construction ground controls', build: 'Storyline: variable numérica Clock (min) +time en cada decisión; Clock>=6 ámbar, >=15 rojo. Booleana PlanChecked en n0 cambia nodos posteriores. Finales en capas separadas con Repetir.' },
        nodes: {
          n0: { speaker: 'ray',
            text: `6:40 a. m. Hoy Ray maneja solo la pluma #2 en la cara norte. El plan de rescate dice "controles de tierra, cuadrilla en el suelo". Él ya quiere subir: "El plan está bien. Todos saben cómo funciona una pluma".`,
            choices: [
              { text: `Dos minutos: llevas a Dee a la estación de tierra. Interruptor de llave, habilitar función, descenso de emergencia, dónde está el manual. Prueba de radio con Ray.`, next: 'fall_c', tone: 'good', time: 0,
                fb: `Dos minutos ahora. Dee ya conoce el único panel que importa si Ray no puede manejar.` },
              { text: `Confías. Ray lleva 28 años manejando plumas.`, next: 'fall_u', tone: 'bad', time: 0,
                fb: `Ray conoce los controles de la plataforma. La pregunta es quién en el suelo conoce los controles de tierra.` }
            ] },
          fall_c: { speaker: 'ray',
            text: `10:05 a. m. Ray está a unos 40 pies, con la plataforma metida contra el muro cortina, debajo del acero de la marquesina de la entrada. Dice por radio: “Mareado. Siento el pecho apretado”. Luego se recarga en el barandal. Arranca el reloj.`,
            choices: [
              { text: `Lo gritas y lo dices por radio: "Ray está mal, cara norte". Marco llama al 911 y manda a Nina a la entrada. Tú y Dee van a los controles de tierra.`, next: 'g1', tone: 'good', time: 1,
                fb: `Rescate y 911 al mismo tiempo. Alguien recibe a emergencias para que no anden perdidos en la obra.` },
              { text: `Llamas al 911 y esperas a los bomberos.`, next: 'wait911', tone: 'bad', time: 1,
                fb: `Llama al 911, sí. Pero la máquina de Ray está ahí mismo, y tú sabes cómo bajarla.` },
              { text: `Te subes por la pluma para llegar a él.`, next: 'climb', tone: 'bad', time: 1,
                fb: `Ahora hay dos personas en altura y nadie en los controles.` }
            ] },
          fall_u: { speaker: 'ray',
            text: `10:05 a. m. Ray está a unos 40 pies, con la plataforma metida contra el muro cortina, debajo del acero de la marquesina de la entrada. Dice por radio: “Mareado. Siento el pecho apretado”. Luego se recarga en el barandal. Arranca el reloj.`,
            choices: [
              { text: `Lo gritas y lo dices por radio. Marco llama al 911 y manda a Nina a la entrada. Tú y Dee van a los controles de tierra.`, next: 'g1u', tone: 'good', time: 1,
                fb: `Los papeles correctos. Ahora averigua si alguien en el suelo conoce este panel.` },
              { text: `Llamas al 911 y esperas a los bomberos.`, next: 'wait911', tone: 'bad', time: 1,
                fb: `El 911 es una llamada, no un plan de rescate.` }
            ] },
          g1u: { speaker: 'dee',
            text: `Minuto 1. Estás en la estación de tierra. Dee nunca la ha visto. Ningún panel se parece al de la tijera que ella usa. La llave está puesta, en PLATAFORMA. Nada se mueve cuando empujas la palanca de la pluma.`,
            choices: [
              { text: `Busca el manual y las calcomanías: llave a TIERRA, jala el paro de emergencia, mantén habilitar función.`, next: 'nopower', tone: 'ok', time: 4,
                fb: `Llegaste leyendo calcomanías bajo presión. Cuatro minutos que una revisión de dos minutos te habría ahorrado.` },
              { text: `Esperas a Owen, el de la compañía de renta. Él conoce estas máquinas.`, next: 'wait_owen', tone: 'bad', time: 1,
                fb: `Owen está a 40 minutos.` }
            ] },
          wait_owen: { speaker: 'marco',
            text: `Owen contesta al tercer timbrazo. “Voy en la autopista. Cuarenta minutos. Llave a tierra, mantén apretado el botón verde”. Marco te mira.`,
            choices: [
              { text: `Haz lo que dice Owen, ya: llave a TIERRA, paro de emergencia afuera, mantén habilitar función.`, next: 'nopower', tone: 'ok', time: 3,
                fb: `Buena recuperación. La llamada te dio los pasos que te habría dado la revisión.` }
            ] },
          nopower: { speaker: 'tasha',
            text: `Minuto 6. El panel ya tiene vida, pero el motor tose y se apaga. El medidor de combustible marca vacío. Ray sigue sin contestar.`,
            choices: [
              { text: `Descenso de emergencia: energía auxiliar, tal como dice la calcomanía. Dee vigila la plataforma desde un lado.`, next: 'path', tone: 'ok', time: 3,
                fb: `Para eso es la energía auxiliar. La encontraste en la calcomanía, no de memoria.` },
              { text: `Mandas a alguien por combustible y esperas.`, next: 'endslow', tone: 'bad', time: 9,
                fb: `Nueve minutos más con Ray recargado en el barandal.` }
            ] },
          g1: { speaker: 'dee',
            text: `Minuto 1. Estás en la estación de tierra. Dee ya tiene la llave en TIERRA y el paro de emergencia afuera, como le enseñaste a las 6:40. La plataforma de Ray está metida debajo del acero de la marquesina.`,
            choices: [
              { text: `Primero mira. Gira y retrae la plataforma para sacarla de debajo de la marquesina, despacio, con Dee de vigía. Luego baja.`, next: 'down_c', tone: 'good', time: 3,
                fb: `Mira antes de mover. El camino de bajada no siempre es derecho hacia abajo.` },
              { text: `Mantienes "pluma abajo" a toda velocidad. Cada segundo cuenta.`, next: 'snag', tone: 'bad', time: 1,
                fb: `Bajar derecho desde debajo de una marquesina es como una plataforma se atora, o prensa a quien va adentro.` }
            ] },
          path: { speaker: 'dee',
            text: `Minuto 9. La energía auxiliar es lenta, pero funciona. La plataforma sigue debajo del acero de la marquesina. ¿Hacia dónde primero?`,
            choices: [
              { text: `Giras y retraes para salir de debajo de la marquesina, luego bajas. Dee vigila el espacio.`, next: 'down_u', tone: 'good', time: 3,
                fb: `La misma regla con energía de emergencia: libra la estructura y luego baja.` },
              { text: `Derecho hacia abajo.`, next: 'snag', tone: 'bad', time: 1,
                fb: `El barandal de la plataforma se engancha en el acero de la marquesina.` }
            ] },
          snag: { speaker: 'nina',
            text: `Nina, desde la entrada: “¡Alto! ¡Su barandal está atorado en la marquesina!”. La plataforma se inclina contra el acero. Te detienes.`,
            choices: [
              { text: `Subes un poco para liberarla, luego giras hacia afuera y bajas con Nina de vigía.`, next: 'down_late', tone: 'ok', time: 3,
                fb: `Te recuperaste. Un vigía y una mirada lo habrían evitado.` }
            ] },
          down_c: { speaker: 'ray',
            text: `Minuto 5. La plataforma toca el suelo. Ray está pálido y sudando, pero ya contesta. “Estoy bien. Dame diez minutos y termino el panel”.`,
            choices: [
              { text: `Lo mantienes sentado y quieto. Emergencias ya está en la entrada; ellos se hacen cargo. Etiquetas la máquina hasta que la revisen y llamas a Jordan.`, next: 'endgood', tone: 'good', time: 1,
                fb: `El pecho apretado y el mareo los decide el personal de emergencias, no Ray.` },
              { text: `Si dice que está bien, está bien. Agua y un descanso.`, next: 'endfine', tone: 'bad', time: 1,
                fb: `"Estoy bien" es la adrenalina hablando.` }
            ] },
          down_u: { speaker: 'ray',
            text: `Minuto 12. La plataforma toca el suelo. Ray está pálido y sudando, pero contesta. Emergencias llega detrás de Nina.`,
            choices: [
              { text: `Emergencias se hace cargo. Etiquetas la máquina. Arreglas el plan hoy: nombras quién maneja los controles de tierra de cada plataforma y revisas el combustible a las 6:40.`, next: 'endlate', tone: 'ok', time: 1,
                fb: `Buen cuidado posterior. El plan falló en las dos cosas que nadie revisó.` }
            ] },
          down_late: { speaker: 'ray',
            text: `La plataforma toca el suelo. Ray está pálido, pero contesta. Emergencias se hace cargo.`,
            choices: [
              { text: `Etiquetas la máquina y la marquesina para inspección, lo reportas y arreglas el plan.`, next: 'endlate', tone: 'ok', time: 1,
                fb: `Buen cierre. El atorón costó minutos y pudo costar más.` }
            ] },
          wait911: { speaker: 'marco',
            text: `Marco está con la central de emergencias. Los bomberos tienen que encontrar la entrada y luego entender la máquina. Ray no se ha movido.`,
            choices: [
              { text: `Sigues esperando.`, next: 'end911', tone: 'bad', time: 12,
                fb: `Doce minutos esperando, con los controles de tierra a diez pasos.` }
            ] },
          climb: { end: true, outcome: 'bad', title: 'Dos personas en altura',
            text: `Marco te jala antes de que subas tres pies por la pluma. Subirse por la pluma nunca es el plan. Los controles de tierra sí lo son. Vuelve a intentarlo.`, cite: 'ANSI/SAIA A92.22' },
          endgood: { end: true, outcome: 'good', title: 'Abajo en cinco minutos',
            text: `Grito y radio en un minuto, la plataforma fuera de debajo del acero y en el suelo para el minuto 5, emergencias en la entrada. Funcionó porque Dee vio la estación de tierra a las 6:40.`, cite: 'ANSI/SAIA A92.22' },
          endfine: { end: true, outcome: 'ok', title: 'Rescate rápido, mal final',
            text: `El rescate fue rápido. Luego dejaste que un hombre con el pecho apretado se convenciera de volver a subir a una plataforma. Eso lo decide el personal de emergencias, siempre.`, cite: 'ANSI/SAIA A92.22' },
          endlate: { end: true, outcome: 'ok', title: 'Ya está abajo. Muy lento.',
            text: `Ray ya está abajo y en buenas manos, pero tardó el doble de lo que debía. El plan decía "cuadrilla en el suelo" y nunca dijo quién, ni revisó el combustible.`, cite: 'ANSI/SAIA A92.22' },
          endslow: { end: true, outcome: 'bad', title: 'Esperando un galón de gasolina',
            text: `La energía auxiliar estuvo en el panel todo el tiempo. Quince minutos después, Ray sigue allá arriba. Conoce tu descenso de emergencia antes de necesitarlo.`, cite: 'ANSI/SAIA A92.24' },
          end911: { end: true, outcome: 'bad', title: 'El 911 no es un plan',
            text: `Los bomberos llegan en el minuto 13 y todavía tienen que aprender la máquina. Llama al 911, siempre. Pero el rescate lo hace tu cuadrilla.`, cite: 'ANSI/SAIA A92.22' }
        } },

      { type: 'callout', variant: 'tip', title: 'Lo que tuvo la mejor corrida',
        body: [`Alguien en el suelo que ya había visto este panel. Un radio. Alguien en la entrada.`,
               `Y una mirada hacia arriba antes de bajar: el camino de bajada no siempre es derecho hacia abajo.`],
        narration: `Fíjate en la corrida que salió bien. Alguien en el suelo ya había visto ese panel. Había un radio, y alguien en la entrada. Y alguien miró hacia arriba antes de bajar, porque el camino de bajada no siempre es derecho hacia abajo.` },

      { type: 'sequence', id: 'm8-plan-order', title: 'Arma el plan de rescate',
        prompt: `El vidrio empieza el lunes en la cara norte. Pon los pasos del plan de rescate en el orden en que tienen que pasar.`,
        items: [
          `Nombra cada ubicación de plataforma y cómo se bajaría ahí a un trabajador atorado o lastimado`,
          `Confirma los controles de tierra y el descenso de emergencia de cada máquina, y dónde está el manual`,
          `Nombra a una persona capacitada en el suelo para cada plataforma que esté arriba, en cada turno`,
          `Define la comunicación: canal de radio, quién llama al 911, quién recibe a emergencias en la entrada`,
          `Escoge un respaldo: una segunda MEWP que alcance, colocada y cargada`,
          `Practica: baja una plataforma desde el suelo antes de empezar el trabajo`,
          `Después de cualquier rescate: evaluación médica, etiquetar la máquina, reportar, arreglar el plan`
        ],
        fb: `Ubicaciones, máquinas, personas, comunicación, respaldo, práctica y luego revisión. Los planes fallan en la parte aburrida de en medio: quién está en el suelo, y si alguien de verdad ha manejado el panel.`,
        narration: `Te toca. Pon en orden los pasos del plan de rescate. Piensa en lo que tiene que estar listo antes de que alguien suba.`,
        sb: { visual: 'Siete tarjetas de pasos con agarraderas sobre un plano tenue del lote norte.', search: 'site plan drawing', build: 'Storyline: secuencia de arrastrar y soltar, 7 elementos, 2 intentos, capa de retroalimentación con el orden correcto.' } },

      { type: 'video', media: 'vid_m8',
        caption: `Descenso de emergencia y rescate en una MEWP. (video en inglés)`,
        watchFor: `Fíjate dónde está el descenso de emergencia en la máquina, y cuánto tarda en bajar una plataforma con él.`,
        narration: `Mira este. Fíjate dónde está el descenso de emergencia en la máquina, y cuánto tarda de verdad en bajar una plataforma con él.`,
        sb: { visual: 'Video de YouTube incrustado con imagen de portada.', search: 'n/a (web video)', build: 'Rise: Multimedia > Embed. Alternativa en Storyline: Web Object.' } },

      { type: 'download', title: 'Plan de rescate para MEWP',
        desc: `Una página por ubicación de plataforma: la máquina, la persona en los controles de tierra, la comunicación, el descenso de emergencia, el respaldo y los simulacros. La página 2 es el plan del lote norte de Riverside ya llenado.`,
        file: 'jobaids/mewp-rescue-plan.html', pdf: 'jobaids/pdf/mewp-rescue-plan.pdf',
        narration: `Aquí está el formato del plan de rescate. La página dos es nuestro plan del lote norte ya llenado, para que veas cómo se ve uno bien hecho.` },

      { type: 'callout', variant: 'monday', title: 'Para el lunes',
        body: `Antes de que suba la primera plataforma, pon en la estación de tierra a la persona que se va a quedar abajo. Que encuentre el interruptor de llave, el paro de emergencia y el descenso de emergencia, en voz alta.`,
        narration: `Esto es para el lunes. Antes de que suba la primera plataforma, pon en la estación de tierra a la persona que se va a quedar abajo, y que encuentre el interruptor de llave, el paro de emergencia y el descenso de emergencia, en voz alta.` }
    ] }
  ],

  kc: { title: 'Repaso de conocimientos: rescate', questions: [
    { question: `El operador de un elevador de pluma no responde en la plataforma levantada. ¿Cuál es la forma más rápida de bajarlo?`,
      options: [
        { text: `Usar los controles de tierra para anular la plataforma y bajarla, llamando al 911 al mismo tiempo`, correct: true, fb: `Así es. Los controles de tierra anulan los controles de la plataforma.` },
        { text: `Esperar a que los bomberos traigan un camión con escalera`, correct: false, fb: `Llámalos, pero no esperes. El rescate lo hace tu cuadrilla.` },
        { text: `Que alguien se suba por la pluma para llegar a los controles`, correct: false, fb: `Eso pone a una segunda persona en altura.` }
      ],
      explain: `Los elevadores de pluma tienen controles superiores e inferiores; los inferiores pueden anular los superiores.`, cite: '1926.453(b)(2)(ix)' },
    { question: `El motor no arranca y la plataforma sigue arriba. ¿Qué usas?`,
      options: [
        { text: `El descenso de emergencia o la energía auxiliar de la máquina, tal como dicen la calcomanía y el manual`, correct: true, fb: `Correcto. Debes saber dónde está antes de necesitarlo.` },
        { text: `Esperar el combustible`, correct: false, fb: `El descenso de emergencia existe justo para esto.` },
        { text: `Un montacargas para empujar la plataforma hacia abajo`, correct: false, fb: `Nunca. Usa los sistemas de la propia máquina.` }
      ],
      explain: `Toda MEWP tiene un método de descenso de emergencia; la familiarización te enseña dónde está en ese modelo.`, cite: 'ANSI/SAIA A92.24' },
    { question: `Un trabajador salió disparado de la plataforma de una pluma y está colgado del cordón, debajo de ella. ¿Por qué importa tanto la rapidez?`,
      options: [
        { text: `Quedarse colgado sin moverse en un arnés puede hacer que el trabajador se desmaye en minutos`, correct: true, fb: `Correcto. Intolerancia por suspensión (ortostática).` },
        { text: `El cordón se va a estirar hasta romperse`, correct: false, fb: `El cordón aguanta. El peligro es la circulación.` },
        { text: `No es urgente si el trabajador está hablando`, correct: false, fb: `Que hable ahora no quiere decir que hable en diez minutos.` }
      ],
      explain: `El rescate rápido importa porque la suspensión puede llevar pronto a la pérdida del conocimiento.`, cite: 'OSHA SHIB 03-24-2004; 1926.502(d)(20)' },
    { question: `¿Cuáles de estas muestran que un plan de rescate para MEWP es real y no solo papel? (Selecciona todas las que apliquen.)`, multi: true,
      options: [
        { text: `Una persona nombrada en el suelo conoce los controles de tierra y el descenso de emergencia de esta máquina`, correct: true, fb: `Sí.` },
        { text: `El plan está en la carpeta de la obra desde que empezó el trabajo`, correct: false, fb: `Que lleve tiempo en una carpeta no prueba nada.` },
        { text: `La cuadrilla bajó una plataforma desde el suelo en un simulacro antes de empezar el trabajo`, correct: true, fb: `Sí. Un simulacro encuentra los huecos.` },
        { text: `Están asignados el canal de radio y quién va a la entrada`, correct: true, fb: `Sí.` }
      ],
      explain: `Los planes reales nombran personas, revisan la máquina y se practican.`, cite: 'ANSI/SAIA A92.22' }
  ] }
});
