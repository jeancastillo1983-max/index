/* ==========================================================================
   Módulo 9 — Al frente de la plataforma: un turno en Riverside (25 min · Storyline)
   l1 roles (operador, ocupante, supervisor) · l2 charla de cuadrilla (generador de charla,
   Ray guía a un vidriero nuevo: cierre del hilo) · l3 caso final con puntaje (10 decisiones,
   score/area/cite en cada opción) · l4 la evaluación práctica, familiarización,
   tarjeta de compromiso, ayuda de trabajo. Último módulo: sin kc.
   Voz: Tasha, líder de cuadrilla y supervisora de MEWP de la obra, primera persona.
   ========================================================================== */
COURSE.addModule({
  id: 'm9', num: 9, title: 'Al frente de la plataforma: un turno en Riverside', minutes: 25,
  build: 'Storyline',
  tagline: 'Diez decisiones. Un turno. Y luego lo que una pantalla no puede hacer: la evaluación práctica.',
  hero: 'img_m9_hero',
  objectives: [
    'Describir las tareas del operador, del ocupante y del supervisor de la MEWP, y quién puede manejar una plataforma.',
    'Dar una charla de cuadrilla de cinco minutos armada con una historia real, un peligro y un compromiso.',
    'Aplicar en un solo escenario continuo las decisiones de inspección, planeación, protección contra caídas, capacidad, posicionamiento, líneas eléctricas y rescate.',
    'Explicar qué piden la evaluación práctica y la familiarización antes de autorizar a alguien a operar.'
  ],
  citations: ['29 CFR 1926.453(b)(2)(i)–(ix)', '29 CFR 1926.21(b)(2)', '29 CFR 1926.451(g)', '29 CFR 1926.452(w)', '29 CFR 1926.454',
              '29 CFR 1926.416(a)(1)', 'OSHA Aerial Lifts fact sheet; Hazard Alert OSHA 3842', 'ANSI/SAIA A92.22', 'ANSI/SAIA A92.24'],
  jobAids: [{ title: 'Evaluación práctica del operador + registro de familiarización', file: 'jobaids/operator-practical-evaluation.html',
              pdf: 'jobaids/pdf/operator-practical-evaluation.pdf',
              desc: 'Diez tareas observadas y firmadas por un evaluador calificado, una línea de familiarización para cada marca y modelo, y un registro de instrucciones a ocupantes.' }],

  lessons: [

    /* ------------------------------------------------------------------ */
    { id: 'm9-l1', title: 'Decide primero: ¿quién puede subir?', minutes: 6, blocks: [
      { type: 'hero', kicker: 'Módulo 9 · Al frente de la plataforma', title: 'Un turno en Riverside',
        text: `Todo lo que has aprendido, en un solo día. Primero: quién recibe las llaves y quién puede subir.`,
        media: 'img_m9_hero',
        narration: `Último módulo. Todo, desde la revisión alrededor de la máquina hasta el rescate, en un turno en Riverside. Pero primero, una pregunta que me hacen cada semana: quién recibe las llaves, y quién puede subir.`,
        sb: { visual: 'Foto amplia: elevadores de pluma junto a un muro cortina, luz de fin del día.', search: 'boom lift curtain wall construction', build: 'Rise: bloque Banner con imagen superpuesta.' } },

      { type: 'mcq', id: 'm9-mcq-ride',
        question: `7:10 a. m. Nina necesita una tercera persona en la canastilla de su pluma para sostener una pieza de vidrio. Marco le manda a un vidriero nuevo que nunca ha estado en una MEWP. ¿Qué haces?`,
        options: [
          { text: `Lo dejas subir. Solo el operador necesita capacitación.`, correct: false,
            fb: `Los ocupantes también necesitan instrucción: la protección contra caídas de esa máquina, el paro de emergencia y cómo bajar la plataforma si el operador no puede.` },
          { text: `Le explicas esa máquina antes de subir: arnés y anclaje de la plataforma, paro de emergencia, cómo bajar si Nina no puede. Revisas la carga con tres personas.`, correct: true,
            fb: `Correcto. Un ocupante instruido es un operador de respaldo en una emergencia. Y una tercera persona más el vidrio es una pregunta de capacidad.` },
          { text: `No puede subir hasta que pase el curso completo de operador.`, correct: false,
            fb: `Demasiado estricto para un ocupante que no la va a manejar. Necesita la instrucción de ocupante, no la autorización de operador.` }
        ],
        explain: `Los operadores se capacitan, se evalúan y se familiarizan. Los ocupantes reciben instrucción sobre la máquina en la que suben. Los supervisores se aseguran de que ambas cosas pasaron.`,
        cite: 'ANSI/SAIA A92.22; A92.24',
        narration: `Siete y diez. Nina necesita una tercera persona en la canastilla para sostener una pieza de vidrio, y Marco le manda a un vidriero que nunca ha estado en una plataforma. ¿Qué decides?`,
        sb: { visual: 'Foto de una canastilla de pluma junto al muro cortina; avatares de Nina y del vidriero nuevo.', search: 'boom lift basket glazing curtain wall', build: 'Rise: repaso de conocimientos (opción múltiple), retroalimentación por opción.' } },

      { type: 'tabs',
        items: [
          { title: 'Operador', body: `Capacitado, con evaluación práctica y familiarizado con esa marca y modelo. Hace la inspección previa al uso y la prueba de funciones, lee las calcomanías, maneja la máquina y se detiene cuando algo está mal. <cite>1926.453(b)(2)(i)–(ii)</cite>` },
          { title: 'Ocupante', body: `Sube, no maneja. Recibe instrucción sobre la protección contra caídas de esa máquina, el paro de emergencia y cómo bajar la plataforma si el operador no puede. Se queda en el piso, dentro de los barandales. <cite>A92.22</cite>` },
          { title: 'Supervisor', body: `Asigna solo operadores autorizados y ocupantes instruidos. Se asegura de que existan la evaluación de riesgos y el plan de rescate antes de que alguien suba. Detiene una plataforma que no está bien. <cite>A92.24</cite>` }
        ],
        narration: `Tres papeles. El operador está capacitado, evaluado y familiarizado con esa misma máquina. El ocupante sube, no maneja, y recibe instrucción sobre la protección contra caídas, el paro de emergencia y cómo bajar la plataforma si el operador no puede. El supervisor, que en esta obra soy yo, asigna solo a gente que está lista, se asegura de que la evaluación de riesgos y el plan de rescate sean reales, y detiene la plataforma cuando algo no está bien.`,
        sb: { visual: 'Tres pestañas con íconos de papel: palanca de mando, arnés, tabla con clip.', search: 'construction supervisor clipboard aerial lift', build: 'Rise: bloque Tabs.' } },

      { type: 'sort', id: 'm9-sort-roles', title: '¿De quién es el trabajo?',
        prompt: `Toca cada tarea y luego toca el papel al que le toca.`,
        buckets: [ { id: 'op', label: 'Operador' }, { id: 'occ', label: 'Ocupante' }, { id: 'sup', label: 'Supervisor' } ],
        items: [
          { text: `Probar los controles de tierra y de plataforma antes del turno`, bucket: 'op', fb: `Operador. Los controles se prueban cada día antes de usarlos. <cite>1926.453(b)(2)(i)</cite>` },
          { text: `Saber cómo bajar la plataforma si el operador se desmaya`, bucket: 'occ', fb: `Ocupante. Esa instrucción es lo que convierte a un pasajero en respaldo.` },
          { text: `Confirmar que el operador nuevo tiene una evaluación práctica firmada`, bucket: 'sup', fb: `Supervisor. Solo operan las personas autorizadas. <cite>1926.453(b)(2)(ii)</cite>` },
          { text: `Mantener los dos pies en el piso de la plataforma y seguir enganchado al anclaje de la plataforma`, bucket: 'occ', fb: `Ocupante (y operador). Párate firme en el piso; amárrate a la plataforma. <cite>1926.453(b)(2)(iv)–(v)</cite>` },
          { text: `Asegurarse de que exista un plan de rescate para esta plataforma antes de empezar`, bucket: 'sup', fb: `Supervisor. Sin plan, no se sube. <cite>A92.22</cite>` },
          { text: `Leer la calcomanía de capacidad y sumar personas, herramientas y materiales`, bucket: 'op', fb: `Operador. Nunca pases el límite de carga del fabricante. <cite>1926.453(b)(2)(vi)</cite>` }
        ],
        narration: `Clasificación rápida. Seis tareas, tres papeles. Toca una tarea y luego toca de quién es.`,
        sb: { visual: 'Tres tarjetas de categoría con avatares (Nina operadora, vidriero ocupante, Tasha supervisora).', search: 'n/a', build: 'Storyline: arrastrar y soltar, 6 elementos × 3 destinos; estados correcto/incorrecto con capa de retroalimentación por elemento.' } },

      { type: 'callout', variant: 'receipt', title: 'El respaldo', cite: '1926.453(b)(2)(ii); 1926.21(b)(2); 1926.454',
        body: `Solo las personas autorizadas manejan una plataforma elevadora. Cada trabajador recibe capacitación sobre los peligros de su trabajo. Las plataformas de tijera cuentan como andamios, así que sus operadores también se capacitan bajo la regla de andamios.`,
        narration: `El respaldo. Solo las personas autorizadas manejan una plataforma elevadora. Cada trabajador recibe capacitación sobre los peligros de su propio trabajo. Y como las plataformas de tijera cuentan como andamios, la regla de capacitación de andamios también cubre a sus operadores.` }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm9-l2', title: 'La charla con la cuadrilla', minutes: 5, blocks: [
      { type: 'dialogue', title: 'Ray y el vidriero nuevo, 6:40 a. m.',
        lines: [
          { speaker: 'ray', text: `¿Dónde te vas a enganchar?` },
          { speaker: 'nina', text: `Iba a la placa de anclaje en el borde de la losa. Está ahí nomás.` },
          { speaker: 'ray', text: `Eso hacía yo antes. El acero se ve más fuerte que ese anillito.` },
          { speaker: 'ray', text: `Pero la canastilla se mueve y el edificio no. La pluma se desplaza y te jala para afuera. Engánchate al anclaje de la plataforma. Siempre.` },
          { speaker: 'tasha', text: `Veintiocho años, y es él quien lo dice. Ahí está la charla.` }
        ],
        narration: `Ray, guiando al vidriero nuevo. ¿Dónde te vas a enganchar? Iba a la placa de anclaje en el borde de la losa. Eso hacía yo antes, el acero se ve más fuerte que ese anillito. Pero la canastilla se mueve y el edificio no. Engánchate al anclaje de la plataforma, siempre. Veintiocho años, y es él quien lo dice. Ahí está la charla.`,
        sb: { visual: 'Diálogo: avatares de Ray, Nina y Tasha junto a la canastilla de la pluma en el lote norte.', search: 'construction foreman coaching worker harness', build: 'Storyline: diálogo de clic para avanzar; alternativa en Rise: conversación con bloques Quote.' } },

      { type: 'toolbox', id: 'm9-toolbox', title: 'Generador de charla: cinco minutos antes de que arranquen las plataformas',
        stories: [
          { id: 'ray', label: 'Ray y el acero', text: `Durante años, Ray se enganchaba al acero del edificio desde la canastilla de la pluma porque se veía más fuerte. Y lo es, hasta que la pluma se desplaza o la máquina se mueve. Entonces es lo que te saca de la canastilla. Ahora se engancha al anclaje de la plataforma y se asegura de que los nuevos también lo hagan.` },
          { id: 'dee', label: 'Dee y el ducto', text: `Dee estaba subiendo su tijera debajo del ducto del atrio, con las manos en los controles. El barandal se cerró contra el ducto y la barra de presión cortó la subida. Nadie salió lastimado. Le habían dado una vuelta de dos minutos, no una familiarización.` },
          { id: 'nina', label: 'La pendiente de Nina', text: `Después de dos días de lluvia, Nina puso su pluma en el lote norte con una llanta sobre el relleno nuevo. La alarma de inclinación sonó a 30 pies con una pieza de vidrio arriba. La bajó, pusimos tapetes en terreno firme y el panel quedó puesto una hora después.` },
          { id: 'vic', label: 'La línea de Vic', text: `Vic detuvo un giro de pluma hacia River Road porque la línea ahí es de 13,200 voltios. Diez pies es el mínimo, no la meta. Movimos el acomodo para que la pluma no pudiera alcanzar la línea y pusimos un vigía en el giro.` },
          { id: 'stuck', label: 'La plataforma atorada', text: `Ray se mareó a unos 40 pies y no podía manejar los controles. El vidriero que iba con él había recibido instrucción, pero se congeló. Usé los controles de tierra para bajarlos en menos de tres minutos, porque esa mañana habíamos repasado el plan.` }
        ],
        hazards: [
          { id: 'tie', label: 'Amarre en una pluma', text: `En un elevador de pluma, el arnés y el cordón van al anclaje de la plataforma del fabricante. Nunca al edificio, a una viga o a la máquina de al lado.` },
          { id: 'overhead', label: 'Aplastamiento por arriba', text: `Mira hacia arriba antes de subir. Funciones lentas, una a la vez, cerca de ductos, viguetas y marquesinas. Cabeza y manos dentro de los barandales.` },
          { id: 'ground', label: 'Terreno y pendiente', text: `Terreno firme y nivelado. Nada de relleno blando, orillas de banqueta ni hoyos. Si suena la alarma de inclinación, detente y baja.` },
          { id: 'lines', label: 'Líneas eléctricas', text: `Trata toda línea como energizada. Por lo menos 10 pies de líneas de hasta 50 kV, más arriba de eso. Acomódate para que la pluma no la pueda alcanzar.` },
          { id: 'rescue', label: 'Cómo bajar', text: `Antes de que alguien suba: quién maneja los controles de tierra, dónde está el descenso de emergencia y quién llama al 911 al mismo tiempo.` }
        ],
        commitments: [
          { id: 'c1', label: 'Revisión antes de girar la llave', text: `Desde hoy: ninguna plataforma se mueve hasta que se termine la inspección previa al uso y la prueba de funciones, y lo que esté mal se etiquete fuera de servicio.` },
          { id: 'c2', label: 'Solo el anclaje de la plataforma', text: `Desde hoy: en un elevador de pluma, todos los que van en la canastilla están enganchados al anclaje de la plataforma. Si veo un cordón en el acero, te detengo.` },
          { id: 'c3', label: 'Controles de tierra en la reunión de arranque', text: `Desde hoy: en cada reunión de arranque se nombra quién maneja los controles de tierra si una plataforma se atora, y esa persona me enseña dónde está el descenso de emergencia.` },
          { id: 'c4', label: 'Primero la familiarización', text: `Desde hoy: una marca o modelo nuevo recibe su línea de familiarización firmada antes de que alguien lo maneje, aunque ya hayan manejado uno parecido.` }
        ],
        narration: `Te toca dar la charla. Cinco minutos, tres partes: una historia de esta obra, un peligro y un compromiso. Escoge uno de cada uno y el generador escribe el guion. Léelo en voz alta una vez antes de darla.`,
        sb: { visual: 'Tres columnas de botones de opción; el guion aparece en una tabla con clip con un botón para copiar.', search: 'toolbox talk construction crew aerial lift', build: 'Storyline: tres grupos de elegir una → variables de texto Story, Hazard, Commitment; la capa del guion las une. Alternativa en Rise: plantilla de charla descargable.' } },

      { type: 'callout', variant: 'tip', title: 'Que se quede grabado',
        body: `Empieza con la historia, no con la regla. Pídele a una persona que repita el compromiso con sus propias palabras. Termina a tiempo.`,
        narration: `Empieza con la historia, no con la regla. Pídele a una persona que repita el compromiso con sus propias palabras. Y termina a tiempo, para que te tengan confianza la próxima vez.` },

      { type: 'continue', label: 'Empieza el turno' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm9-l3', title: 'Caso final: un turno en Riverside', minutes: 10, blocks: [
      { type: 'text', heading: 'Cómo funciona',
        body: [`Diez decisiones, de 6:30 a. m. a 3:30 p. m. Cada una tiene puntaje. Una mala decisión no termina el turno; hace más difícil la siguiente.`,
               `Al final recibes una tarjeta de puntaje: cada decisión, por qué importaba y su respaldo.`],
        narration: `Diez decisiones, desde la reunión de las seis y media hasta las tres y media. Cada una tiene puntaje. Una mala decisión no termina el turno. Hace más difícil la siguiente, como en un día de verdad. Al final recibes una tarjeta de puntaje con cada decisión, por qué importaba y la cita que la respalda.` },

      { type: 'charintro', characters: ['tasha', 'nina', 'vic', 'owen', 'ray', 'dee', 'marco'] },

      { type: 'scenario', id: 'm9-capstone', title: 'Caso final: un turno en Riverside', scored: true,
        intro: `Miércoles en Riverside. Muro cortina en la cara norte, instalaciones (MEP) en el atrio, un tragaluz en el techo. Tú supervisas las plataformas. Toma las decisiones.`,
        start: 'd1',
        narration: `Miércoles. Vidrio en la cara norte, la cuadrilla de Vic en el atrio, un tragaluz después de comer. Tú supervisas las plataformas. Adelante.`,
        sb: { visual: 'Medios por nodo: fotos (muro cortina, elevador de pluma, MEP del atrio, líneas eléctricas, tragaluz) y las escenas scene-northlot.svg / scene-atrium.svg donde haya. Etiqueta con la hora en cada decisión; el puntaje se oculta hasta el cierre.', search: 'boom lift curtain wall; scissor lift ductwork; power lines boom lift', build: 'Storyline: una escena, ~14 diapositivas. Variable numérica CapScore (+score de la opción). Variables de texto Area_m2..m8 para el cierre. Diapositivas de consecuencia (d2x, d6x, d9x) solo desde opciones malas/regulares. La diapositiva de cierre lista cada decisión con puntaje, área y cita.' },
        nodes: {
          d1: { speaker: 'tasha', media: 'img_toolbox_talk',
            text: `Reunión de arranque, 6:30 a. m. Dos plumas en la cara norte, tres tijeras en el atrio, un tragaluz después de comer. Tienes tres minutos. ¿Qué metes en ellos?`,
            choices: [
              { text: `Quién maneja cada máquina, quién sube, la evaluación de riesgos del lote norte y quién maneja los controles de tierra si una plataforma se atora. Cada persona repite su parte.`, next: 'd2', tone: 'good', score: 10, area: 'm4', cite: 'ANSI/SAIA A92.22',
                fb: `Asignaciones, el plan y los papeles del rescate, con repaso en voz alta. Tres minutos que rinden todo el día.` },
              { text: `La secuencia del vidrio y cuántos paneles van, y luego “Cuídense allá arriba”.`, next: 'd2', tone: 'ok', score: 4, area: 'm4', cite: 'ANSI/SAIA A92.22',
                fb: `La secuencia ayuda. “Cuídense” no es una evaluación de riesgos ni un plan de rescate.` },
              { text: `Te la saltas. Viene la helada y el vidrio es la ruta crítica.`, next: 'd2', tone: 'bad', score: 0, area: 'm4', cite: 'ANSI/SAIA A92.22',
                fb: `La reunión de arranque es el control más barato de la obra. Saltártela te cobra antes de las 9 a. m.` }
            ] },

          d2: { speaker: 'nina', media: 'img_boom_articulating',
            text: `6:50 a. m. La revisión de Nina en la pluma de 45 pies: una manguera hidráulica mojada en la tornamesa, un charco fresco abajo, y el botón del paro de emergencia de la plataforma está estrellado. “Todavía funciona. Le hablamos a Owen a la hora de comer”.`,
            choices: [
              { text: `La etiquetas fuera de servicio y quitas la llave. Le hablas a Owen ya; la cuadrilla de Nina empieza en la segunda pluma después de su propia revisión.`, next: 'd3', tone: 'good', score: 10, area: 'm3', cite: '1926.453(b)(2)(i)',
                fb: `Una fuga y un paro de emergencia roto son defectos para sacarla de servicio. Etiquetada, sin llave, reportada, y la cuadrilla sigue teniendo trabajo.` },
              { text: `La usan en la mañana pero a poca altura.`, next: 'd2x', tone: 'bad', score: 0, area: 'm3', cite: '1926.453(b)(2)(i)',
                fb: `“A poca altura” sigue siendo un sistema hidráulico fallando y un paro de emergencia en el que no puedes confiar.` },
              { text: `Limpian la manguera, revisan el nivel del aceite y, si está lleno, adelante.`, next: 'd2x', tone: 'ok', score: 3, area: 'm3', cite: '1926.453(b)(2)(i)',
                fb: `Rellenar esconde la fuga. El paro de emergencia sigue estrellado. Un mecánico calificado decide cuándo vuelve a trabajar.` }
            ] },
          d2x: { speaker: 'nina', media: 'img_boom_articulating',
            text: `8:15 a. m. A 30 pies, la pluma va bajando sola, una pulgada a la vez, y el paro de emergencia de la plataforma no se queda trabado cuando Nina lo aprieta.`,
            choices: [
              { text: `La bajas desde los controles de tierra ya, la etiquetas fuera de servicio y le hablas a Owen.`, next: 'd3', tone: 'ok', score: 5, area: 'm3', cite: '1926.453(b)(2)(ix)',
                fb: `Buena recuperación: los controles de tierra anulan los de la plataforma. La revisión ya te había avisado que esto venía.` },
              { text: `Que termine el panel primero. Diez minutos más.`, next: 'd3', tone: 'bad', score: 0, area: 'm3', cite: '1926.453(b)(2)(i)',
                fb: `Diez minutos en una máquina que está fallando, sin paro de emergencia que sirva.` }
            ] },

          d3: { speaker: 'owen', media: 'img_boom_lift',
            text: `7:20 a. m. Owen entrega una pluma telescópica de 60 pies para la cara norte. Marco: “Dee la puede manejar. Lleva todo el mes en tijeras”.`,
            choices: [
              { text: `Todavía no. Las tijeras son Grupo A; esta es una pluma Grupo B. Dee necesita capacitación en plumas y una evaluación práctica, y luego la familiarización de Owen en este modelo.`, next: 'd4', tone: 'good', score: 10, area: 'm2', cite: '1926.453(b)(2)(ii); A92.24',
                fb: `Correcto. La familiarización es para un modelo nuevo de un tipo en el que ya estás calificado. Un grupo o tipo nuevo necesita primero capacitación y evaluación.` },
              { text: `Que Owen le dé a Dee una familiarización de diez minutos y luego la maneja.`, next: 'd4', tone: 'ok', score: 4, area: 'm2', cite: 'ANSI/SAIA A92.24',
                fb: `La familiarización es el último paso, no todo el camino. Nunca la capacitaron ni la evaluaron en una pluma.` },
              { text: `Claro. Los controles son casi iguales.`, next: 'd4', tone: 'bad', score: 0, area: 'm2', cite: '1926.453(b)(2)(ii)',
                fb: `Solo operan las personas autorizadas. Una pluma alcanza más allá de sus líneas de volteo. Una tijera nunca.` }
            ] },

          d4: { speaker: 'nina', media: 'img_parking_lot',
            text: `8:30 a. m. Lote norte. Dos días de lluvia. Nina quiere la pluma de 60 pies en la pendiente junto a la banqueta nueva, con una llanta sobre relleno fresco, para alcanzar el panel N-14.`,
            choices: [
              { text: `La mueves a terreno firme y nivelado, con tapetes si hace falta. Si desde ahí no alcanza, se vuelve a planear el orden de los paneles. Revisas que la pendiente esté dentro del límite de la calcomanía.`, next: 'd5', tone: 'good', score: 10, area: 'm4', cite: '1926.453(b)(2)(vii); A92.22',
                fb: `Las condiciones del terreno son parte de la evaluación de riesgos. Una llanta en relleno blando es una volcadura esperando que gire la pluma.` },
              { text: `Pones cuñas en las llantas y adelante. Las cuñas son lo que dice la regla para una pendiente.`, next: 'd5', tone: 'ok', score: 3, area: 'm4', cite: '1926.453(b)(2)(vii)',
                fb: `Las cuñas evitan que ruede. No evitan que una llanta se hunda en el relleno mojado.` },
              { text: `Se acomoda y que la alarma de inclinación nos diga si hay problema.`, next: 'd5', tone: 'bad', score: 0, area: 'm4', cite: 'ANSI/SAIA A92.22',
                fb: `La alarma es el último aviso, no el plan. Para entonces ella va a 40 pies con vidrio arriba.` }
            ] },

          d5: { speaker: 'nina', media: 'img_glazing',
            text: `9:10 a. m. Ya en terreno firme. Calcomanía de la plataforma: 500 libras máximo. Nina 175 libras, vidriero 210 libras, pieza de vidrio 280 libras, ventosas y herramientas 30 libras. “Estamos bien. Es un solo panel”.`,
            choices: [
              { text: `Eso son 695 libras en una plataforma de 500 libras. Una persona y el vidrio, o colocar la pieza con el manipulador telescópico y usar la pluma solo para fijarla.`, next: 'd6', tone: 'good', score: 10, area: 'm5', cite: '1926.453(b)(2)(vi)',
                fb: `Personas, herramientas y materiales, todo cuenta. 175 + 210 + 280 + 30 = 695. Nunca pases el límite de carga del fabricante.` },
              { text: `Dejan las ventosas y las herramientas en el suelo. Con eso se acercan.`, next: 'd6', tone: 'ok', score: 3, area: 'm5', cite: '1926.453(b)(2)(vi)',
                fb: `665 libras siguen siendo 165 de más. Más cerca no es debajo del límite.` },
              { text: `Si va sobrecargada, el sensor de carga la detiene.`, next: 'd6x', tone: 'bad', score: 0, area: 'm5', cite: '1926.453(b)(2)(vi)',
                fb: `No todas las máquinas tienen sensor de carga, y ninguno es permiso para sobrecargar. El límite es la calcomanía.` }
            ] },
          d6x: { speaker: 'nina', media: 'img_glazing',
            text: `9:40 a. m. La alarma de sobrecarga suena cuando la plataforma se despega del suelo. Nina: “Anúlala, nomás está muy sensible”.`,
            choices: [
              { text: `Nada de anularla. Se descarga hasta el límite de la calcomanía y se vuelve a planear la subida.`, next: 'd6', tone: 'ok', score: 5, area: 'm5', cite: '1926.453(b)(2)(vi)',
                fb: `Buena decisión, media hora tarde. Las cuentas de las 9:10 te habrían ahorrado la vuelta.` },
              { text: `Puentear el sensor para que entre el panel.`, next: 'd6', tone: 'bad', score: 0, area: 'm5', cite: 'ANSI/SAIA A92.22',
                fb: `Anular un dispositivo de seguridad convierte una alarma en una volcadura.` }
            ] },

          d6: { speaker: 'vic', media: 'img_wind_flag',
            text: `10:30 a. m. Se levantan las ráfagas. La calcomanía dice 28 millas por hora máximo. El anemómetro de mano de Vic marca ráfagas de hasta 31 a la altura de la plataforma, y Nina lleva una pieza de vidrio que agarra el viento como una vela.`,
            choices: [
              { text: `Bajas la plataforma y paras el vidrio hasta que las ráfagas bajen del límite del fabricante. Mandas a la cuadrilla a trabajo adentro.`, next: 'd7', tone: 'good', score: 10, area: 'm4', cite: 'ANSI/SAIA A92.22; OSHA 3842',
                fb: `Los límites de viento vienen del fabricante, y un panel grande lo empeora. Detente, baja, vuelve a planear.` },
              { text: `Siguen, pero por debajo de 20 pies.`, next: 'd7', tone: 'ok', score: 3, area: 'm4', cite: 'ANSI/SAIA A92.22',
                fb: `El límite es el límite. Menos altura ayuda un poco; una vela de vidrio con ráfagas de 31 millas por hora, no.` },
              { text: `Siguen. Las ráfagas van y vienen.`, next: 'd7', tone: 'bad', score: 0, area: 'm4', cite: 'ANSI/SAIA A92.22',
                fb: `Las ráfagas son las que voltean las máquinas. El límite de la calcomanía también es para ráfagas.` }
            ] },

          d7: { speaker: 'ray', media: 'img_skylight',
            text: `12:45 p. m. Ray y un vidriero colocan el tragaluz del atrio desde la pluma, estirándose por encima del pretil. El vidriero se desengancha y pone un pie en el pretil: “Es más rápido si me paso al techo”.`,
            choices: [
              { text: `Alto. De vuelta en la canastilla, los dos pies en el piso, enganchado al anclaje de la plataforma. Si el trabajo necesita a alguien en el techo, llega por el acceso del techo, con la protección contra caídas del techo.`, next: 'd8', tone: 'good', score: 10, area: 'm5', cite: '1926.453(b)(2)(iii)–(v)',
                fb: `Párate firme en el piso, amárrate a la plataforma, nunca al edificio. Salir de la canastilla en altura no está en el plan de hoy.` },
              { text: `Que lo haga, si primero engancha su cordón al bordillo del techo.`, next: 'd8', tone: 'bad', score: 0, area: 'm5', cite: '1926.453(b)(2)(iii)',
                fb: `Está prohibido amarrarse a la estructura. Si la pluma se mueve, él queda amarrado al edificio y la canastilla no.` },
              { text: `Está bien, pero solo mientras Ray mantiene quieta la plataforma.`, next: 'd8', tone: 'bad', score: 0, area: 'm5', cite: '1926.453(b)(2)(iv)',
                fb: `Nadie se sube a la orilla ni se sale. Mantenerla quieta no es un sistema de protección contra caídas.` }
            ] },

          d8: { speaker: 'dee', media: 'img_atrium_mep',
            text: `1:30 p. m. Atrio. Dee está en una tijera debajo de la tubería principal de rociadores, con unos 3 pies de espacio, subiendo con las manos en los controles. Vic quiere que avance 20 pies hasta el siguiente colgador sin bajar.`,
            choices: [
              { text: `Primero baja a una altura segura y luego avanza. Antes de volver a subir: mirar hacia arriba, funciones lentas una a la vez, cabeza y manos dentro de los barandales, y un vigía.`, next: 'd9', tone: 'good', score: 10, area: 'm6', cite: 'ANSI/SAIA A92.22; 1926.452(w)(6)',
                fb: `El aplastamiento por arriba pasa en las últimas pulgadas. Baja, mira, despacio. La protección secundaria es un respaldo, no el plan.` },
              { text: `Que avance despacio. La barra de presión la detiene si se acerca.`, next: 'd9', tone: 'ok', score: 3, area: 'm6', cite: 'ANSI/SAIA A92.22',
                fb: `La protección secundaria es la última línea. No todas las máquinas la tienen, y no protege todas las partes del cuerpo.` },
              { text: `Que avance a toda velocidad. Está clasificada para avanzar elevada.`, next: 'd9', tone: 'bad', score: 0, area: 'm6', cite: '1926.452(w)(6)',
                fb: `Clasificada para avanzar elevada no quiere decir debajo de un tubo a toda velocidad. Así es como el barandal se cierra contra la tubería.` }
            ] },

          d9: { speaker: 'vic', media: 'img_power_lines',
            text: `2:15 p. m. El último panel del norte está cerca de la esquina de River Road. La pluma de Nina giraría a unos 8 pies de la línea de 13.2 kV. “Está bien, yo la vigilo”.`,
            choices: [
              { text: `No. Toda la máquina, la carga y las personas a por lo menos 10 pies. Cambias la posición para que la pluma no alcance la línea, pones un vigía dedicado y llamas a la compañía de luz para cubiertas o una ventana sin energía.`, next: 'd10', tone: 'good', score: 10, area: 'm7', cite: '1926.416(a)(1); OSHA aerial-lift guidance',
                fb: `Trata toda línea como energizada. Mínimo 10 pies hasta 50 kV. Acomódate para que la pluma físicamente no pueda llegar.` },
              { text: `Adelante, con un vigía mirando la línea.`, next: 'd9x', tone: 'ok', score: 3, area: 'm7', cite: '1926.416(a)(1)',
                fb: `Un vigía ayuda, pero 8 pies ya está dentro del mínimo. Arregla el acomodo.` },
              { text: `Las llantas de hule la aíslan. Adelante.`, next: 'd9x', tone: 'bad', score: 0, area: 'm7', cite: '1926.416(a)(1)',
                fb: `Las llantas no protegen a nadie que toque la máquina o el suelo. La electricidad puede hacer arco antes del contacto.` }
            ] },
          d9x: { speaker: 'vic', media: 'img_power_lines',
            text: `2:25 p. m. Una ráfaga mueve la pieza de vidrio hacia la línea. Vic grita “¡ALTO!” y Nina frena la pluma a 6 pies del conductor.`,
            choices: [
              { text: `Alejas la pluma de la línea despacio, nadie en el suelo toca la máquina, y luego vuelves a planear desde por lo menos 10 pies.`, next: 'd10', tone: 'ok', score: 4, area: 'm7', cite: '1926.416(a)(1)',
                fb: `Te recuperaste sin contacto. Fue suerte, no el plan.` },
              { text: `Que termine el panel. Ya casi acaba.`, next: 'd10', tone: 'bad', score: 0, area: 'm7', cite: '1926.416(a)(1)',
                fb: `A seis pies de 13,200 voltios con una vela que se mueve con las ráfagas. Detente.` }
            ] },

          d10: { speaker: 'tasha', media: 'img_curtain_wall',
            text: `3:05 p. m. Ray está a unos 40 pies en el muro cortina. Dice por radio que está mareado y no puede manejar los controles. El vidriero que va con él está congelado. Ray está consciente y enganchado.`,
            choices: [
              { text: `Sigues hablando con Ray. Activas el plan: yo tomo los controles de tierra y bajo la plataforma, con el descenso de emergencia si falla la energía. Alguien llama al 911 y recibe a emergencias en la entrada.`, next: 'endgood', tone: 'good', score: 10, area: 'm8', cite: '1926.453(b)(2)(ix); A92.22',
                fb: `Los controles inferiores anulan los superiores. Plataforma abajo en minutos, con el 911 llamado al mismo tiempo, no como el plan.` },
              { text: `Llamas al 911 y esperas el camión con escalera de los bomberos.`, next: 'endok', tone: 'ok', score: 2, area: 'm8', cite: 'ANSI/SAIA A92.22',
                fb: `El 911 es una llamada, no un plan de rescate. Tenías los controles de tierra 40 pies debajo de él.` },
              { text: `Mandas a alguien a subir por una escalera hasta la canastilla para ayudar.`, next: 'endbad', tone: 'bad', score: 0, area: 'm8', cite: '1926.453(b)(2)(iv)',
                fb: `Ahora son dos personas en riesgo. La máquina tiene su propia forma de bajar. Úsala.` }
            ] },

          endgood: { end: true, outcome: 'good', title: 'Turno terminado. Todos bajaron.',
            text: `Ray estuvo en el suelo en menos de tres minutos y lo revisaron: estaba bien. A la cara norte le faltan dos paneles, y nadie salió lastimado. Revisa tu tarjeta de puntaje: lo que tenga menos de 10 es tu práctica de la próxima semana.`, cite: 'ANSI/SAIA A92.22' },
          endok: { end: true, outcome: 'ok', title: 'Turno terminado. Demasiado tiempo a 40 pies.',
            text: `Ray esperó dieciocho minutos un camión con escalera mientras los controles de tierra estaban sin usar debajo de él. Él está bien. El plan no. Revisa tu tarjeta de puntaje y vuelve a jugar el turno.`, cite: '1926.453(b)(2)(ix)' },
          endbad: { end: true, outcome: 'bad', title: 'Turno terminado. Dos personas en riesgo en vez de una.',
            text: `La escalera se resbaló en el lote mojado y al ayudante lo tuvieron que bajar hablándole. Al final Ray bajó con los controles de tierra. Revisa tu tarjeta de puntaje y vuelve a jugar el turno.`, cite: 'ANSI/SAIA A92.22' }
        } },

      { type: 'callout', variant: 'note', title: 'Cómo leer tu tarjeta de puntaje',
        body: `90 o más: estás al frente de la plataforma. 70–89: sólido, con uno o dos huecos. Menos de 70: vuélvelo a jugar y repasa los módulos que marca tu tarjeta.`,
        narration: `Noventa o más, estás al frente de la plataforma. De setenta a ochenta y nueve, sólido, con uno o dos huecos. Menos de setenta, vuélvelo a jugar y regresa a los módulos que marca. Para eso está.` },

      { type: 'continue', label: 'Antes de irte' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm9-l4', title: 'La evaluación práctica y lo que sigue', minutes: 4, blocks: [
      { type: 'art', src: 'assets/art/m9-authorization-path.svg',
        alt: 'Cuatro pasos para la autorización: 1 teoría (este curso), 2 capacitación práctica con un instructor calificado, 3 evaluación práctica firmada por un evaluador, 4 familiarización en cada marca y modelo.',
        caption: 'Este curso es el paso 1. Manejas una plataforma después de los cuatro.',
        narration: `Este es el camino completo. Este curso es el paso uno. Luego viene la capacitación práctica en el tipo de máquina que vas a manejar, una evaluación práctica firmada por un evaluador calificado, y la familiarización en cada marca y modelo antes de manejarlo.`,
        sb: { visual: 'Gráfico de camino de cuatro pasos (assets/art/m9-authorization-path.svg).', search: 'n/a (custom illustration)', build: 'Rise: bloque Image a todo lo ancho; o bloque Process con cuatro pasos.' } },

      { type: 'process', title: 'Lo que el evaluador te va a ver hacer',
        steps: [
          { title: 'Inspeccionar y probar', body: `Una revisión completa previa al uso y la prueba de funciones de los controles de tierra y de plataforma, y etiquetar fuera de servicio lo que falle.` },
          { title: 'Planear', body: `Una evaluación de riesgos del lugar de trabajo para una tarea real: terreno, pendiente, lo de arriba, líneas eléctricas, viento, tráfico, rescate.` },
          { title: 'Amarrarte y cargar', body: `Ajuste del arnés, cordón al anclaje de la plataforma y la carga sumada contra la calcomanía.` },
          { title: 'Manejar y posicionar', body: `Un recorrido de traslado, acercarte a una estructura por arriba y mantenerte a 10 pies o más de las líneas.` },
          { title: 'Bajar', body: `Descenso de emergencia desde los controles de tierra, y el plan de rescate de la obra explicado con tus propias palabras.` }
        ],
        narration: `Esto es lo que el evaluador te ve hacer. Inspeccionar y probar. Planear la subida. Amarrarte y sumar la carga. Manejar y posicionar. Y bajar la plataforma desde el suelo. Haciéndolo, no describiéndolo.`,
        sb: { visual: 'Tarjetas de pasos con íconos (revisión alrededor, tabla con clip, arnés, volante, válvula de descenso).', search: 'aerial lift operator evaluation', build: 'Rise: bloque Process, 5 pasos; refleja la ayuda de trabajo de evaluación práctica.' } },

      { type: 'quote', speaker: 'owen', mood: 'calm',
        text: `Cada máquina que entrego, alguien pregunta dónde está el descenso de emergencia cuando ya se atoró. Pregúntame antes. Eso es la familiarización.`,
        narration: `Cada máquina que entrego, alguien pregunta dónde está el descenso de emergencia cuando ya se atoró. Pregúntame antes. Eso es la familiarización.` },

      { type: 'commitment', id: 'm9-commitment', title: 'Tu tarjeta de compromiso',
        prompt: `¿Qué es lo único que vas a hacer diferente la próxima vez que subas, o que mandes a alguien a subir?`,
        examples: [
          `Revisión completa alrededor y prueba de funciones antes de girar la llave, cada turno.`,
          `Engancharme al anclaje de la plataforma, nunca al acero.`,
          `Sumar personas, herramientas y materiales contra la calcomanía antes de cada subida con material.`,
          `Mirar hacia arriba antes de subir: funciones lentas, una a la vez, cerca de cualquier cosa por arriba.`,
          `Nombrar quién maneja los controles de tierra en cada reunión de arranque.`
        ],
        narration: `Una cosa. No diez. ¿Qué vas a hacer diferente la próxima vez que subas, o que mandes a alguien a subir? Escríbelo con tus propias palabras, guarda la tarjeta y ponla donde la veas.`,
        sb: { visual: 'Vista previa de la tarjeta con los colores de la marca, el texto del participante, nombre y fecha; se descarga como PNG.', search: 'n/a', build: 'Storyline: entrada de texto → variable Commitment; la capa de tarjeta la muestra. Alternativa en Rise: entrada de texto + plantilla descargable.' } },

      { type: 'download', title: 'Evaluación práctica del operador + registro de familiarización',
        desc: `Diez tareas observadas para el evaluador, una línea de familiarización para cada marca y modelo, y el registro de instrucciones a ocupantes.`,
        file: 'jobaids/operator-practical-evaluation.html', pdf: 'jobaids/pdf/operator-practical-evaluation.pdf' },

      { type: 'text', heading: 'Lo que sigue: el examen final',
        body: [`35 preguntas sacadas de bancos, casi todas escenarios de Riverside. Unos 20 minutos. Apruebas con 80% y los 7 puntos críticos bien. 3 intentos.`,
               `Si fallas uno, el curso te vuelve a abrir el módulo correspondiente antes del siguiente intento.`],
        narration: `Lo que sigue es el examen final. Treinta y cinco preguntas, casi todas escenarios de Riverside, unos veinte minutos. Necesitas ochenta por ciento y los siete puntos críticos: la inspección previa al uso, terreno y pendiente, amarrarte a la plataforma, capacidad, aplastamiento por arriba, líneas eléctricas y el plan de rescate. Tres intentos. Si fallas, el curso te manda primero al módulo que necesitas.` },

      { type: 'callout', variant: 'warning', title: 'El certificado no son las llaves',
        body: `Aprobar te da un certificado de teoría. Manejas una MEWP en nuestras obras solo después de la capacitación práctica, una evaluación práctica firmada y la familiarización en esa marca y modelo. <cite>1926.453(b)(2)(ii)</cite> <cite>A92.24</cite>`,
        narration: `Importante. Aprobar te da un certificado de la parte teórica. No manejas una plataforma en nuestras obras hasta que tengas la capacitación práctica, tu evaluación práctica esté firmada y te hayan familiarizado con esa misma marca y modelo.` },

      { type: 'callout', variant: 'monday', title: 'Para el lunes',
        body: `Cumple tu compromiso una vez antes de las 10 a. m. Luego agenda tu evaluación práctica con Jordan y pide una familiarización en la próxima máquina que vas a manejar.`,
        narration: `Para el lunes. Haz lo de tu tarjeta de compromiso una vez antes de las diez. Luego agenda tu evaluación práctica con Jordan y pide una familiarización en la próxima máquina que vas a manejar. Nos vemos en el examen.` }
    ] }
  ]
});
