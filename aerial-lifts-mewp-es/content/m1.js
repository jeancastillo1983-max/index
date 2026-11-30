/* ==========================================================================
   Module 1 — How MEWPs hurt people (25 min · Rise + Storyline)
   Spanish edition. The four killers: tip-over, falls/ejection (incl. catapult), crushing/entrapment, electrocution.
   Thread start: Ray clips to the building steel from the boom basket.
   ========================================================================== */
COURSE.addModule({
  id: 'm1', num: 1, title: 'Cómo lastiman las plataformas elevadoras', minutes: 25,
  build: 'Rise + Storyline',
  tagline: 'Cuatro formas en que sale mal. Cuatro cosas que puedes revisar antes de subir.',
  hero: 'img_m1_hero',
  objectives: [
    'Nombrar las cuatro formas principales en que los accidentes con plataformas elevadoras (MEWP) lastiman a la gente: volcadura, caídas y expulsión, aplastamiento y atrapamiento, y electrocución.',
    'Relacionar una situación real con el peligro que hay detrás y con el control que lo evita.',
    'Explicar el efecto catapulta y por qué en un elevador de pluma el cordón va al anclaje de la plataforma, nunca al edificio.'
  ],
  citations: ['1926.453(b)(2)(iii)', '1926.453(b)(2)(iv)', '1926.453(b)(2)(v)', '1926.453(b)(2)(vi)', '1926.453(b)(2)(vii)', '1926.451(g)(1)', '1926.416(a)(1)', '1926.502(d)', 'OSHA Hazard Alert 3842', 'NIOSH, Aerial lift deaths 2011–2014'],
  lessons: [

    /* ------------------------------------------------------------------ */
    { id: 'm1-l1', title: 'Primero decide: cuatro decisiones antes de la comida', minutes: 8, blocks: [
      { type: 'hero', kicker: 'Módulo 1 · Cómo lastiman las plataformas elevadoras', title: 'Cuatro decisiones antes de la comida',
        text: `Antes de decirte nada, toma cuatro decisiones que yo tuve que tomar una mañana en Riverside. Rápido. Como en la vida real.`,
        media: 'img_m1_hero',
        narration: `Módulo uno. Antes de decirte nada, toma cuatro decisiones que yo tuve que tomar una mañana en Riverside. Hazle caso a tu instinto. Eso es lo que tendrías en la obra.`,
        sb: { visual: 'Foto a sangre completa de elevadores de pluma y plataformas de tijera trabajando en un edificio.', search: 'boom lift scissor lift construction site', build: 'Bloque banner de Rise.' } },

      { type: 'scenario', id: 'm1-four-calls', title: 'Cuatro decisiones antes de la comida',
        intro: `Riverside, un martes. Tú supervisas las plataformas elevadoras. Te caen cuatro cosas antes de las 11:00.`,
        start: 'c1',
        nodes: {
          c1: { speaker: 'dee',
            text: `7:20, atrio. Dee está a 18 pies de altura en la tijera. "La siguiente línea de colgantes está allá. ¿Puedo pasar nada más por encima de los cables y ese montón de pedazos de tablaroca? Es más rápido que bajar."`,
            choices: [
              { text: `"Baja, despeja el camino y luego muévela."`, next: 'c2', tone: 'good',
                fb: `Correcto. Una tijera elevada que pasa una rueda sobre escombro puede mecerse lo suficiente para volcarse. Despeja el camino, trasládate abajo y respeta los límites del fabricante para manejar elevado.`, cite: 'OSHA 3842; 1926.452(w)(6)(i)' },
              { text: `"Ve despacio y no pasa nada."`, next: 'c2', tone: 'bad',
                fb: `Ir despacio no arregla una rueda que se cae de un montón de tablaroca a 18 pies. Para moverse con gente arriba, la superficie tiene que estar libre de baches, hoyos y obstáculos. Eso es una <b>volcadura</b> esperando pasar.`, cite: '1926.452(w)(6)(i)' },
              { text: `"Que alguien quite los cables con el pie mientras manejas."`, next: 'c2', tone: 'ok',
                fb: `Mejor, pero ahora hay un trabajador en el suelo junto a una máquina en movimiento, y la tablaroca sigue ahí. Baja, despeja y luego trasládate.`, cite: 'OSHA 3842' }
            ] },
          c2: { speaker: 'ray',
            text: `8:05, fachada norte. Ray está en la canasta de la pluma, en los clips de anclaje del muro cortina. Su cordón está enganchado alrededor de la viga de enjuta. "Es más fuerte que ese anillito, Tasha."`,
            choices: [
              { text: `"Engánchate otra vez al anclaje de la plataforma antes de hacer cualquier otra cosa."`, next: 'c3', tone: 'good',
                fb: `Correcto. Está prohibido amarrarse a una estructura de al lado. Si la pluma se mueve, baja o alguien le pega a la máquina, él queda amarrado a un edificio que no se mueve con él.`, cite: '1926.453(b)(2)(iii)' },
              { text: `"Está bien, siempre y cuando la viga aguante 5,000 libras."`, next: 'c3', tone: 'bad',
                fb: `La resistencia no es el problema. La plataforma y el edificio se mueven por separado. Eso es una <b>caída y expulsión</b> esperando pasar: lo pueden jalar fuera de la canasta o dejarlo colgando del acero.`, cite: '1926.453(b)(2)(iii)' },
              { text: `"Déjalo. Lleva 28 años haciendo esto."`, next: 'c3', tone: 'bad',
                fb: `Veintiocho años no cambian lo que pasa si la canasta se aleja de esa viga. Díselo ahora.`, cite: '1926.453(b)(2)(iii)' }
            ] },
          c3: { speaker: 'nina',
            text: `9:40, entrada principal. El operador de Nina está subiendo la pluma de 45 pies debajo del acero de la marquesina, mirando hacia abajo al rack de vidrio y luego otra vez a la marquesina.`,
            choices: [
              { text: `"Alto. Primero mira hacia arriba. Acércate al acero despacio, de frente, con un observador."`, next: 'c4', tone: 'good',
                fb: `Correcto. Subir a ciegas hacia acero que está arriba puede aplastar al operador contra los controles. Mira hacia donde te mueves, ve despacio cerca de estructuras y usa un observador.`, cite: 'OSHA 3842; ANSI/SAIA A92.22' },
              { text: `"La máquina tiene sensores. Se va a parar sola."`, next: 'c4', tone: 'bad',
                fb: `No todas las máquinas tienen protección secundaria, y nada de eso reemplaza mirar hacia arriba. Eso es un <b>aplastamiento y atrapamiento</b> esperando pasar.`, cite: 'ANSI/SAIA A92.22' },
              { text: `"Que pare a la altura de la marquesina y de ahí suba al tanteo."`, next: 'c4', tone: 'ok',
                fb: `Parar está bien. "Al tanteo", no. De frente al acero, controles suaves, y alguien en el suelo vigilando el espacio.`, cite: 'OSHA 3842' }
            ] },
          c4: { speaker: 'vic',
            text: `10:50, estacionamiento norte. Vic llama por radio: "Tu pluma va girando hacia la línea de River Road. Son 13.2 kV. ¿Qué tan cerca están?" El operador calcula: "lejos".`,
            choices: [
              { text: `"Paren todo movimiento. Pongan un observador. Mantengan toda la máquina y la carga a 10 pies como mínimo, o muévanse."`, next: 'end', tone: 'good',
                fb: `Correcto. Trata toda línea como energizada. Mínimo 10 pies de líneas de hasta 50 kV, más para voltajes mayores, a menos que la compañía eléctrica la desenergice o la proteja.`, cite: '1926.416(a)(1); OSHA Aerial Lifts fact sheet' },
              { text: `"Es cable aislado. Nada más no lo toquen."`, next: 'end', tone: 'bad',
                fb: `El forro de una línea aérea no es aislamiento certificado. Trata toda línea como energizada. Eso es una <b>electrocución</b> esperando pasar.`, cite: '1926.416(a)(1)' },
              { text: `"Mantengan la canasta lejos. La pluma no importa."`, next: 'end', tone: 'bad',
                fb: `Cualquier parte de la máquina, la carga o una herramienta puede hacer contacto. Toda la plataforma elevadora se queda a 10 pies como mínimo.`, cite: '1926.416(a)(1); OSHA 3842' }
            ] },
          end: { end: true, outcome: 'good', title: 'Cuatro decisiones, cuatro asesinos',
            text: `El traslado de Dee era una volcadura. La viga de Ray era una caída y expulsión. La marquesina era un aplastamiento. La línea era una electrocución. Esos cuatro cubren la mayoría de las muertes. El resto del curso es cómo detener cada uno.`,
            cite: 'NIOSH, Aerial lift deaths 2011–2014' }
        },
        narration: `Un martes, tú supervisas las plataformas elevadoras. Te caen cuatro cosas antes de las once. Toma cada decisión.`,
        sb: { visual: 'Cuatro tarjetas de escena: tijera en el atrio sobre escombro, Ray en la canasta de la pluma enganchado a la viga de enjuta, pluma subiendo bajo el acero de la marquesina, pluma girando hacia la línea de River Road. Avatar del personaje en cada tarjeta.', search: 'scissor lift atrium; boom lift curtain wall; power lines boom lift', build: 'Storyline: 4 diapositivas de decisión + 1 diapositiva final. Las opciones pasan a la siguiente decisión sea cual sea la respuesta; capa de retroalimentación por opción (color según el tono). La variable M1_Good cuenta las buenas decisiones; la diapositiva final muestra "x de 4" y nombra los cuatro asesinos.' } },

      { type: 'callout', variant: 'note', title: 'Fíjate qué tenían en común las cuatro',
        body: `Nadie era mal operador. Cada decisión era sobre algo <b>alrededor</b> de la máquina: el suelo, un punto de anclaje, acero arriba, un cable. Ahí es donde miras primero.`,
        narration: `Fíjate qué tenían en común esas cuatro. Nadie era mal operador. Cada decisión era sobre algo alrededor de la máquina. El suelo, un punto de anclaje, acero arriba, un cable. Ahí es donde miras primero.` },

      { type: 'callout', variant: 'field-check', title: 'Revisión en campo', input: true,
        body: `¿Cuál de las cuatro habrías dejado pasar más fácil en tu propia obra? Anota por qué. Nadie lo ve más que tú.`,
        narration: `¿Cuál de esas cuatro habrías dejado pasar más fácil en tu propia obra? Anota por qué. Nadie lo ve más que tú.` }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm1-l2', title: 'Los cuatro asesinos', minutes: 10, blocks: [
      { type: 'labeled', src: 'assets/art/m1-four-hazards.svg',
        alt: 'Cuatro paneles: un elevador de pluma volcándose en una pendiente con una rueda hundida en relleno blando; una pluma que se sacude cuando una rueda cae en un bache mientras el trabajador sigue enganchado a la plataforma; una plataforma de tijera subiendo hacia un ducto y la tubería principal de rociadores; un elevador de pluma dentro de la zona de peligro de una línea eléctrica aérea.',
        markers: [
          { x: 25, y: 18, title: '1 · Volcadura', body: `Suelo blando, una pendiente mayor que la permitida, una banqueta o un hoyo, viento, sobrecarga, manejar elevado sobre basura. <b>Control:</b> terreno firme y nivelado, tapetes, mantenerse dentro de las capacidades, trasladarse abajo.` },
          { x: 75, y: 18, title: '2 · Caídas y expulsión', body: `Inclinarse hacia afuera, subirse a los barandales, una puerta abierta, o salir disparado cuando la pluma se sacude. <b>Control:</b> barandales, pies en el piso, arnés y cordón al anclaje de la plataforma en las plumas.` },
          { x: 25, y: 68, title: '3 · Aplastamiento y atrapamiento', body: `Prensado entre el barandal y un ducto, una viga o una marquesina, o atrapado por la máquina en el suelo. <b>Control:</b> mira arriba, ve despacio cerca de estructuras, observador, nadie dentro del mecanismo de tijera.` },
          { x: 75, y: 68, title: '4 · Electrocución', body: `La pluma, la carga o una herramienta se acerca demasiado a una línea energizada. <b>Control:</b> trata toda línea como viva, mínimo 10 pies de líneas de hasta 50 kV, más por encima.` }
        ],
        narration: `Aquí están, los cuatro asesinos. Volcadura. Caídas y expulsión. Aplastamiento y atrapamiento. Electrocución. Toca cada uno. Fíjate que cada peligro trae un control que de verdad puedes aplicar.`,
        sb: { visual: 'Ilustración plana de cuatro paneles assets/art/m1-four-hazards.svg (1600×900), numerados del 1 al 4, sin texto.', search: 'n/a (custom illustration)', build: 'Rise: Labeled graphic, 4 marcadores. Storyline: 4 zonas activas con capas.' } },

      { type: 'text', heading: 'De dónde vienen las muertes',
        body: [`Entre 2011 y 2014, murieron 87 trabajadores en elevadores de pluma y plataformas de tijera. 48 de ellos se cayeron. Los demás fueron, sobre todo, volcaduras, aplastamientos y electrocuciones.`,
               `Los mismos cuatro, cada año. Las soluciones se conocen y la mayoría toma minutos. <cite>NIOSH, aerial lift deaths 2011–2014</cite>`],
        narration: `Entre dos mil once y dos mil catorce, murieron ochenta y siete trabajadores en elevadores de pluma y plataformas de tijera. Cuarenta y ocho de ellos se cayeron. Casi todos los demás fueron volcaduras, aplastamientos y electrocuciones. Los mismos cuatro, cada año. Y las soluciones se conocen. La mayoría toma minutos.` },

      { type: 'sort', id: 'm1-sort-killers', title: '¿Cuál asesino es?',
        prompt: `Cada tarjeta resume un tipo real de incidente. Toca una tarjeta y luego toca el peligro que hay detrás.`,
        buckets: [
          { id: 'tip', label: 'Volcadura', hint: 'Suelo, pendiente, viento, carga' },
          { id: 'fall', label: 'Caída o expulsión', hint: 'Fuera de la plataforma' },
          { id: 'crush', label: 'Aplastamiento o atrapamiento', hint: 'Prensado o atrapado' },
          { id: 'elec', label: 'Electrocución', hint: 'Líneas y voltaje' }
        ],
        items: [
          { text: `Una pluma está puesta con una rueda sobre relleno fresco detrás de una banqueta nueva. El relleno cede cuando la plataforma gira hacia afuera.`, bucket: 'tip',
            fb: `Suelo blando bajo una rueda cargada. Tapetes u otro lugar, decidido antes de que alguien suba.`, cite: '1926.453(b)(2)(vii)' },
          { text: `Se sube una tijera afuera con ráfagas de viento y una hoja de triplay recargada en los barandales.`, bucket: 'tip',
            fb: `Viento más una vela. Las tijeras de exterior en general se limitan a vientos de menos de 28 millas por hora, y manda la capacidad del fabricante.`, cite: 'OSHA 3842' },
          { text: `Tres trabajadores, una unidad de vidrio y una caja de anclas suben en una sola plataforma de pluma "nada más esta vez".`, bucket: 'tip',
            fb: `Sobrecarga. No se pueden pasar los límites de carga del fabricante: personas más herramientas más materiales.`, cite: '1926.453(b)(2)(vi)' },
          { text: `Un ocupante se para en el riel intermedio de la tijera para alcanzar una varilla colgante.`, bucket: 'fall',
            fb: `Pararte en el barandal deja el riel superior debajo de tus rodillas. Pies en el piso. Mejor reacomoda la plataforma.`, cite: 'OSHA 3842; 1926.451(g)(1)' },
          { text: `Una rueda de la pluma cae en un bache con la canasta arriba. El ocupante, sin amarrarse, sale disparado por encima del barandal.`, bucket: 'fall',
            fb: `Ese es el efecto catapulta. Un arnés y un cordón corto al anclaje de la plataforma te mantienen dentro de la canasta.`, cite: '1926.453(b)(2)(v)' },
          { text: `Un trabajador se desengancha "por un segundo" para alcanzar más lejos por encima del barandal.`, bucket: 'fall',
            fb: `Párate firme en el piso y quédate enganchado. Si no alcanzas, mueve la plataforma.`, cite: '1926.453(b)(2)(iv)' },
          { text: `Al subir una tijera debajo de un ducto, el pecho del operador queda prensado entre el barandal y el ducto.`, bucket: 'crush',
            fb: `Atrapamiento por arriba. Mira arriba antes de subir, ve despacio cerca de estructuras y mantén el cuerpo fuera de la línea del barandal.`, cite: 'ANSI/SAIA A92.22' },
          { text: `Un ayudante se mete en el mecanismo de tijera para agarrar una herramienta que se cayó mientras la plataforma baja.`, bucket: 'crush',
            fb: `Nadie dentro del área de la máquina mientras se mueve. Para, baja hasta abajo y luego recoge la herramienta.`, cite: 'OSHA 3842' },
          { text: `Un operador de pluma, con la vista en la unidad de vidrio, gira la canasta hacia la línea de River Road.`, bucket: 'elec',
            fb: `Trata toda línea como energizada y mantén toda la máquina a 10 pies como mínimo (hasta 50 kV). Un observador vigilando la línea.`, cite: '1926.416(a)(1)' },
          { text: `Un trabajador en una tijera afuera levanta en vertical un tramo de tubo conduit de 20 pies debajo de una línea aérea.`, bucket: 'elec',
            fb: `Las herramientas y los materiales cuentan. Una pieza larga y conductora puede alcanzar la línea aunque la plataforma no llegue.`, cite: '1926.416(a)(1); OSHA 3842' }
        ],
        sb: { visual: 'Diez tarjetas de incidentes (texto corto, ícono pequeño); cuatro contenedores con etiqueta y miniaturas de los paneles de m1-four-hazards.', search: 'aerial lift accident icons', build: 'Arrastrar y soltar en Storyline: 10 elementos, 4 destinos, capa de retroalimentación por elemento; Enviar se activa cuando todos están colocados. Variable M1_SortScore.' } },

      { type: 'cards', mode: 'myth', title: '¿Mito o verdad de campo?',
        cards: [
          { front: `"Amárrate al acero. Es más fuerte que el anclaje de la canasta."`, verdict: 'myth',
            back: `El edificio no se mueve con la plataforma. Si la pluma se mueve o baja, te jala hacia afuera o te deja colgando de la viga. Solo el anclaje de la plataforma.`, cite: '1926.453(b)(2)(iii)' },
          { front: `"En una plataforma de tijera, los barandales son tu protección contra caídas."`, verdict: 'truth',
            back: `OSHA trata las tijeras como andamios móviles: barandales completos cumplen. Puerta cerrada, pies en el piso. Usa también un anclaje si el fabricante o las reglas de la obra lo piden.`, cite: '1926.451(g)(1)' },
          { front: `"Un cinturón de seguridad está bien en la canasta de una pluma."`, verdict: 'myth',
            back: `Los cinturones no están permitidos para detener caídas. Nuestra regla: arnés de cuerpo completo con el cordón al anclaje de la plataforma.`, cite: '1926.502(d); 1926.453(b)(2)(v)' },
          { front: `"Las volcaduras pasan en terreno accidentado, no en una obra como la nuestra."`, verdict: 'myth',
            back: `Relleno blando junto a una banqueta, un estacionamiento con pendiente, un hoyo en una losa, viento sobre un panel o una sobrecarga vuelcan una máquina en cualquier lugar.`, cite: '1926.453(b)(2)(vii)' },
          { front: `"Las líneas con ese forro negro están aisladas."`, verdict: 'myth',
            back: `Trata todas las líneas aéreas como energizadas. El forro de una línea es protección contra el clima, no un aislamiento que puedas tocar.`, cite: '1926.416(a)(1)' },
          { front: `"El viento solo importa en las plumas grandes."`, verdict: 'myth',
            back: `Una tijera subida a más de 39 pies con ráfagas fuertes se volcó. Revisa la capacidad de viento de la máquina antes de subirla.`, cite: 'OSHA 3842' }
        ],
        narration: `Todas estas las has oído en la obra. Algunas seguro hasta las has dicho. Decide cada una antes de voltearla.`,
        sb: { visual: 'Seis tarjetas que se voltean. Frente: la frase en letra condensada grande. Reverso: sello MITO (rojo) o VERDAD DE CAMPO (verde) más 1–2 líneas.', search: 'construction worker talking', build: 'Rise: bloque Flashcards (6 tarjetas). Storyline: estados de tarjeta Normal/Volteada.' } },

      { type: 'video', media: 'vid_m1', caption: 'Cómo pasan los incidentes con plataformas elevadoras. (video en inglés)',
        watchFor: `Cuenta cuántos de los cuatro asesinos aparecen, y qué pudo revisar el operador desde el suelo.`,
        narration: `Mira este video buscando el momento en que se pudo detener. Cuenta cuántos de los cuatro asesinos ves.`,
        sb: { build: 'Rise: Multimedia › Embed (YouTube). Storyline: objeto web o video enlazado.' } },

      { type: 'mcq', id: 'm1-q-common',
        question: `¿Qué pregunta, hecha antes de que alguien suba, evita más de estos cuatro?`,
        options: [
          { text: `"¿Todos han manejado este tipo de plataforma antes?"`, correct: false, fb: `La experiencia ayuda, pero en cada decisión del martes había alguien con experiencia.` },
          { text: `"¿Qué hay debajo, arriba y al lado, y algo de eso va a cambiar hoy?"`, correct: true, fb: `Correcto. El suelo, lo que hay arriba y las líneas eléctricas son donde empiezan los cuatro.` },
          { text: `"¿Está cargada la batería?"`, correct: false, fb: `Vale la pena revisarla, pero una batería muerta te deja atorado arriba. No te vuelca.` }
        ],
        explain: `Las volcaduras empiezan debajo de la máquina, el aplastamiento empieza arriba, la electrocución empieza al lado, y las caídas empiezan cuando la plataforma se topa con cualquiera de esos. Por eso ANSI/SAIA A92.22 pone una evaluación de riesgos del lugar de trabajo antes del uso.`,
        cite: 'ANSI/SAIA A92.22',
        narration: `Una rápida. ¿Qué pregunta evita más de estos cuatro?`,
        sb: { build: 'Storyline: elegir una opción, capas de retroalimentación. Rise: Knowledge Check.' } }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm1-l3', title: 'Catapulta, expulsión y la viga de Ray', minutes: 7, blocks: [
      { type: 'dialogue', title: 'Ray y la viga de enjuta',
        lines: [
          { speaker: 'tasha', text: `Ray, tu gancho está otra vez en la viga.` },
          { speaker: 'ray', text: `Esa viga aguanta un camión. ¿Ese anillito en el piso? No sé.` },
          { speaker: 'tasha', text: `La viga aguanta. La pregunta es qué pasa cuando la canasta se mueve y la viga no.` },
          { speaker: 'ray', text: `La canasta no va a ningún lado. Estoy estacionado.` },
          { speaker: 'tasha', text: `El camión de Nina se mete en reversa debajo de ti a las diez. Hazme el favor. Engánchate al anillo.` }
        ],
        narration: `Ray, tu gancho está otra vez en la viga. Esa viga aguanta un camión. ¿Ese anillito en el piso? No sé. La viga aguanta. La pregunta es qué pasa cuando la canasta se mueve y la viga no. La canasta no va a ningún lado. Estoy estacionado. El camión de Nina se mete en reversa debajo de ti a las diez. Hazme el favor. Engánchate al anillo.`,
        sb: { visual: 'Diálogo de personajes: avatares de Tasha (en el suelo, con radio) y Ray (en la canasta de la pluma), globos de conversación.', search: 'boom lift worker harness lanyard', build: 'Diapositiva de diálogo en Storyline, avance con clic; Rise: conversación en bloque de escenario.' } },

      { type: 'text', heading: 'El efecto catapulta',
        body: [`Una pluma es una palanca larga. Cuando una rueda cae en un hoyo, pega con una banqueta o algo golpea el chasis, la punta se sacude. Entre más alto y más lejos estés, más fuerte se sacude.`,
               `Un ocupante sin engancharse sale disparado por encima del barandal. Alguien enganchado a una viga del edificio es jalado fuera de una canasta que se alejó.`],
        narration: `Esta es la física. Una pluma es una palanca larga. Cuando una rueda cae en un hoyo, pega con una banqueta o algo golpea el chasis, la punta se sacude. Entre más alto y más lejos estés, más fuerte se sacude. Si no estás enganchado, te avienta por encima del barandal. Si estás enganchado a una viga del edificio, la canasta se aleja y te jala fuera de ella.` },

      { type: 'process', title: 'Amarre en un elevador de pluma, siempre',
        steps: [
          { title: 'Arnés de cuerpo completo', body: `Bien ajustado, con el anillo D dorsal entre los omóplatos. Los cinturones de seguridad no sirven en una pluma para detener caídas.` },
          { title: 'Cordón corto', body: `Tan corto como el trabajo lo permita, para que te quedes dentro de la canasta. Revisa la especificación del fabricante para ese anclaje.` },
          { title: 'Solo el anclaje de la plataforma', body: `Engánchate al punto de anclaje que el fabricante puso en la plataforma. Nunca al barandal, a la pluma fuera de la canasta ni al edificio.` },
          { title: 'Pies en el piso', body: `No te sientes ni te pares en los barandales; nada de cubetas, tablones ni escaleras para ganar altura. Mejor mueve la plataforma.` }
        ],
        narration: `Cuatro cosas, cada vez que entras a la canasta de una pluma. Arnés de cuerpo completo, bien ajustado. Un cordón corto, para quedarte adentro. Engánchate al anclaje que el fabricante puso en la plataforma, nunca al barandal y nunca al edificio. Y mantén los pies en el piso.`,
        sb: { visual: 'Tira de cuatro pasos: ajuste del arnés, cordón corto, acercamiento al anclaje de la plataforma, pies en el piso.', search: 'boom lift harness lanyard anchor point', build: 'Rise: bloque Process, 4 pasos.' } },

      { type: 'callout', variant: 'receipt', title: 'Los comprobantes', cite: '1926.453(b)(2)(iii)–(v); 1926.502(d)',
        body: `Prohibido amarrarse a un poste, estructura o equipo de al lado. Párate firme en el piso de la canasta. Cordón amarrado a la pluma o a la canasta. Desde 1998 un cinturón no puede ser parte de un sistema de detención de caídas.`,
        narration: `Los comprobantes. Prohibido amarrarse a un poste, estructura o equipo de al lado. Párate firme en el piso de la canasta. Cordón amarrado a la pluma o a la canasta. Y desde mil novecientos noventa y ocho, un cinturón no puede ser parte de un sistema de detención de caídas.` },

      { type: 'mcq', id: 'm1-q-catapult',
        question: `El camión de Nina pega en reversa contra la llanta de la pluma con Ray a 35 pies. ¿Qué arreglo mantiene a Ray dentro de la canasta?`,
        options: [
          { text: `Arnés, cordón corto, enganchado al anclaje de la plataforma`, correct: true, fb: `Correcto. Se mueve con la canasta, y el cordón corto lo mantiene adentro.` },
          { text: `Arnés, cordón alrededor de la viga de enjuta`, correct: false, fb: `La canasta se sacude y se aleja de la viga. Lo jala hacia afuera y lo deja colgando del edificio.` },
          { text: `Agarrarse del riel superior con las dos manos`, correct: false, fb: `Nadie aguanta agarrado una pluma que se sacude. Engánchate.` }
        ],
        explain: `Una pluma se sacude cuando el chasis recibe un golpe. Amarrarte al anclaje de la plataforma te mantiene moviéndote con la canasta. Está prohibido amarrarse a estructuras de al lado.`,
        cite: '1926.453(b)(2)(iii); 1926.453(b)(2)(v)',
        narration: `Regresemos con Ray. El camión de Nina pega en reversa contra la llanta de la pluma. ¿Qué arreglo lo mantiene en la canasta?`,
        sb: { build: 'Storyline: elegir una opción, con una capa de animación de la sacudida de la pluma para cada opción. Rise: Knowledge Check.' } },

      { type: 'reflect', id: 'm1-gut-tieoff',
        prompt: `Pregúntate: ¿dónde se enganchan de verdad en tu obra cuando están en la canasta de una pluma? Sé honesto.`,
        placeholder: `Solo tú ves esto. Lo que has visto, quién, qué tan seguido.`,
        narration: `Pregúntate. Solo tú vas a ver esto. ¿Dónde se enganchan de verdad en tu obra cuando están en la canasta de una pluma?`,
        sb: { build: 'Texto libre en Storyline (variable Gut_M1), sin calificación.' } },

      { type: 'checklist', id: 'm1-four-questions', title: 'Cuatro preguntas antes de subir',
        items: [
          `<b>Revísala:</b> ¿esta máquina pasó hoy su vuelta de inspección y la prueba de funciones, en los controles de tierra y de la plataforma?`,
          `<b>Debajo:</b> ¿el suelo la va a aguantar, está lo bastante nivelado para su capacidad, y algo va a chocar contra ella?`,
          `<b>Arriba y al lado:</b> ¿hacia qué acero, ductos o marquesinas voy a subir, y a qué distancia está de verdad la línea eléctrica más cercana?`,
          `<b>Para bajar:</b> si se apaga allá arriba, ¿quién nos baja, desde dónde y qué tan rápido?`
        ],
        narration: `Esta es tu herramienta para el lunes. Cuatro preguntas antes de subir. Revísala. Debajo. Arriba y al lado. Para bajar. Si no puedes contestar una, todavía no subes.`,
        sb: { visual: 'Lista de verificación de bolsillo con cuatro casillas.', search: 'checklist clipboard construction', build: 'Rise: lista de verificación (texto + casillas mediante un Storyline incrustado) o PDF imprimible.' } },

      { type: 'callout', variant: 'monday', title: 'Para el lunes',
        body: `Antes de que suba tu primera plataforma, haz las cuatro preguntas en voz alta con quien vaya en la canasta. Fíjate dónde se enganchan. Si no es el anclaje de la plataforma, corrígelo antes de que se despeguen del suelo.`,
        narration: `Para el lunes. Antes de que suba tu primera plataforma, haz las cuatro preguntas en voz alta con quien vaya a ir en la canasta. Luego fíjate dónde se enganchan. Si no es el anclaje de la plataforma, corrígelo antes de que se despeguen del suelo.` }
    ] }
  ],

  kc: { title: 'Repaso de conocimientos: Módulo 1', questions: [
    { question: `El cordón de Ray está enganchado a una viga de enjuta mientras trabaja desde la canasta de la pluma. ¿Qué tiene de malo?`,
      options: [
        { text: `Nada, si la viga aguanta 5,000 libras.`, correct: false, fb: `La resistencia no es el problema. El edificio no se mueve con la canasta.` },
        { text: `Está prohibido amarrarse a una estructura de al lado. Se engancha al anclaje de la plataforma.`, correct: true, fb: `Correcto. Si la plataforma se mueve o baja, lo jala hacia afuera o lo deja colgando.` },
        { text: `Está bien siempre que la plataforma esté estacionada con los frenos puestos.`, correct: false, fb: `Las plataformas estacionadas también reciben golpes, se asientan y se desplazan. La regla no tiene excepción para cuando está estacionada.` }
      ],
      explain: `No se permite amarrarse a un poste, estructura o equipo de al lado mientras trabajas desde una plataforma elevadora. Engancha el cordón a la pluma o a la canasta, en el anclaje del fabricante.`, cite: '1926.453(b)(2)(iii)' },
    { question: `¿Qué es el "efecto catapulta" en un elevador de pluma?`,
      options: [
        { text: `La punta de la pluma se sacude cuando el chasis recibe un golpe, y puede aventar a un ocupante fuera de la canasta.`, correct: true, fb: `Correcto. Arnés, cordón corto, anclaje de la plataforma.` },
        { text: `La plataforma baja de golpe cuando se pierde la presión hidráulica.`, correct: false, fb: `Esa es una falla mecánica, no el efecto catapulta.` },
        { text: `La máquina se va cuesta abajo cuando no tiene los frenos puestos.`, correct: false, fb: `Ese es un peligro de máquina sin control o de volcadura, no la catapulta.` }
      ],
      explain: `Una rueda que cae en un hoyo, un golpe contra una banqueta o un vehículo que pega al chasis hacen que la pluma se sacuda. Un cordón corto al anclaje de la plataforma mantiene adentro al ocupante.`, cite: '1926.453(b)(2)(v)' },
    { question: `En una plataforma de tijera con barandales completos y la puerta cerrada, ¿cuál es la protección contra caídas?`,
      options: [
        { text: `Los barandales, con tus pies en el piso.`, correct: true, fb: `Correcto. OSHA trata las tijeras como andamios móviles; los barandales cumplen.` },
        { text: `Un cinturón de seguridad amarrado al riel superior.`, correct: false, fb: `Los cinturones no son para detener caídas, y el riel superior no es un anclaje.` },
        { text: `No se necesita debajo de 20 pies.`, correct: false, fb: `La protección contra caídas en andamios aplica arriba de 10 pies. Los barandales son la forma en que una tijera cumple.` }
      ],
      explain: `Las plataformas de tijera se tratan como andamios móviles. Los trabajadores a más de 10 pies de altura están protegidos por barandales. Usa también un anclaje si el fabricante o las reglas de la obra lo exigen.`, cite: '1926.451(g)(1)' },
    { question: `La pluma va girando hacia la línea de 13.2 kV de River Road. ¿Cuál es la distancia mínima que mantiene toda la máquina?`,
      options: [
        { text: `Al menos 10 pies, a menos que la compañía eléctrica desenergice o proteja la línea.`, correct: true, fb: `Correcto. 10 pies para líneas de hasta 50 kV, más por encima.` },
        { text: `3 pies, porque la línea tiene forro.`, correct: false, fb: `El forro no es aislamiento. Trátala como energizada.` },
        { text: `Nada más mantén lejos la canasta; la pluma puede estar más cerca.`, correct: false, fb: `Cualquier parte de la máquina, una herramienta o la carga cuenta.` }
      ],
      explain: `Trata toda línea aérea como energizada. La guía de OSHA establece al menos 10 pies de líneas de hasta 50 kV; el empleador debe evitar cualquier acercamiento suficiente para hacer contacto.`, cite: '1926.416(a)(1); OSHA Aerial Lifts fact sheet' }
  ] }
});
