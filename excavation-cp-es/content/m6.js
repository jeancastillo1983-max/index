/* ==========================================================================
   Module 6 — Protective systems: slope, shore or shield (50 min)
   Voice: Tasha, first person. Decide first, then the standard behind it.
   Facts: docs/excavation-cp/BUILD-SPEC.md §7 (1926.652, Appendices A–F).
   Slope math: setback per side = depth × ratio (H:V); top width = bottom + 2 × setback.
   ========================================================================== */
COURSE.addModule({
  hero: "img_m6_hero",
  id: "m6", num: 6, title: "Sistemas de protección: talud, apuntalamiento o escudo", minutes: 50,
  build: "Storyline",
  tagline: "La tierra no negocia. Escoge un sistema con el que no pueda discutir.",
  objectives: [
    "Decir cuándo se requiere un sistema de protección: a 5 pies o más, salvo que el corte esté totalmente en roca estable, y a menos de 5 pies cuando la persona competente vea señales de un posible derrumbe.",
    "Usar el Apéndice B para fijar los taludes máximos permitidos (roca estable, tipo A ¾:1, tipo B 1:1, tipo C 1½:1) y calcular el ancho que necesita arriba una excavación con talud.",
    "Explicar las opciones de apuntalamiento: madera según el Apéndice C; puntales hidráulicos de aluminio según los datos tabulados del fabricante primero, y el Apéndice D solo cuando esos datos no se puedan usar.",
    "Verificar un escudo de zanja contra sus datos tabulados: profundidad y clasificación del suelo, la regla de los 2 pies debajo de la caja, nadie adentro mientras se mueve verticalmente, entrada y salida seguras, y la regla de las 18 pulgadas cuando el suelo de arriba tiene talud.",
    "Escoger un sistema de protección con la lógica del Apéndice F, y saber que todo lo que pase de 20 pies necesita el diseño de un ingeniero profesional registrado."
  ],
  citations: ["1926.652(a)", "1926.652(b)", "1926.652(c)", "1926.652(d)", "1926.652(e)", "1926.652(f)", "1926.652(g)", "1926.650(b)", "Subpart P App. A", "App. B", "App. C", "App. D", "App. E", "App. F"],
  jobAids: [{ title: "Guía para escoger el sistema de protección", file: "jobaids/protective-system-selection.html", pdf: "jobaids/pdf/protective-system-selection.pdf",
              desc: "El Apéndice F como flujo de campo: cuándo necesitas protección, las proporciones de talud y la cuenta del ancho de arriba, las revisiones de apuntalamiento y escudo, y cuándo llamar al ingeniero." }],

  lessons: [
    /* ------------------------------------------------------------------ */
    { id: "m6-l1", title: "Cuándo se requiere protección", minutes: 10, blocks: [
      { type: "hero", media: "img_m6_hero", kicker: "Módulo 6 · Sistemas de protección", title: "Talud, apuntalamiento o escudo",
        text: "Cada zanja en Riverside recibe una de tres respuestas. Antes de explicarte nada, toma una decisión.",
        narration: "Módulo seis. Cada zanja en Riverside recibe una de tres respuestas: talud, apuntalamiento o escudo. Antes de explicarte nada, toma una decisión.",
        sb: { visual: "Foto: escudo de zanja en una excavación de servicios con talud, cuadrilla con todo su equipo de protección personal.", search: "trench box excavation utility crew" } },

      { type: "poll", id: "m6-poll-depth", question: "El lateral pluvial tiene 4½ pies de profundidad en arcilla firme. ¿Necesitas un sistema de protección?",
        options: [
          { label: "No. Menos de 5 pies, nunca.", pct: 41 },
          { label: "Sí. Toda zanja, siempre.", pct: 17 },
          { label: "Depende de lo que muestre mi revisión del terreno.", pct: 42 }
        ],
        note: "Menos de 5 pies es la única profundidad donde decide tu criterio. Si ves cualquier señal de un posible derrumbe, se protege.",
        narration: "El lateral pluvial tiene cuatro pies y medio de profundidad en arcilla firme. ¿Necesitas un sistema de protección? Escoge una respuesta y luego mira qué contestaron otros capataces.",
        sb: { build: "Repaso de conocimientos de Rise (tipo encuesta) o selección única libre en Storyline con barras de resultado fijas." } },

      { type: "text", heading: "La regla, en palabras simples",
        body: [
          "Todos los que están en una excavación tienen que estar protegidos contra derrumbes con un sistema adecuado. Solo hay dos excepciones.",
          "Una: el corte está totalmente en roca estable. Dos: tiene menos de 5 pies y <b>mi revisión del terreno</b> no muestra ninguna señal de un posible derrumbe.",
          "Menos de 5 pies es una decisión de criterio. Es mía, y la tomo de nuevo cada vez."
        ],
        narration: "Esta es la regla en palabras simples. Todos los que están en una excavación tienen que estar protegidos contra derrumbes con un sistema adecuado. Solo hay dos excepciones. El corte está totalmente en roca estable. O tiene menos de cinco pies y mi revisión del terreno no muestra ninguna señal de un posible derrumbe. Menos de cinco pies es una decisión de criterio. Es mía, y la tomo de nuevo cada vez." },

      { type: "accordion", items: [
        { title: "5 pies o más", body: "Un sistema de protección, y punto, salvo que sea todo roca estable. Talud, escalonado, apuntalamiento o escudo, diseñado con una de las cuatro opciones de la norma. <cite>1926.652(a)(1)</cite>" },
        { title: "Menos de 5 pies", body: "Protección cuando mi revisión del terreno muestra cualquier señal: grietas, desprendimiento, agua, vibración, suelo removido. Sin señales, no se requiere sistema. Anoto lo que revisé. <cite>1926.652(a)(1)(ii)</cite>" },
        { title: "Más de 20 pies", body: "Lo diseña un ingeniero profesional registrado. Los taludes del Apéndice B y las tablas de apuntalamiento de los Apéndices C y D llegan solo hasta 20 pies. <cite>1926.652(b)–(c); App. B, F</cite>" },
        { title: "Fuerte para la carga real", body: "Lo que se ponga tiene que resistir toda carga que razonablemente pueda recibir: suelo, agua, material excavado, la excavadora estacionada arriba. <cite>1926.652(a)(2)</cite>" }
      ],
        narration: "Cuatro líneas para recordar. Cinco pies o más: un sistema de protección, salvo que sea todo roca estable. Menos de cinco pies: protección cuando el terreno muestra cualquier señal. Más de veinte pies: lo diseña un ingeniero. Y lo que se ponga tiene que aguantar la carga real.",
        sb: { visual: "Gráfico de regla de profundidad: 0–5 pies (criterio de la persona competente), 5–20 pies (sistema requerido: Apéndices A–F o datos tabulados), más de 20 pies (diseño de ingeniero profesional registrado).", build: "Acordeón de Rise; Storyline: 4 pestañas sobre una regla de profundidad." } },

      { type: "quote", speaker: "ray", mood: "pushback",
        text: "¿Cuatro pies y medio? De ahí me salgo de un paso. Nunca hemos puesto una caja en algo tan bajito.",
        narration: "¿Cuatro pies y medio? De ahí me salgo de un paso. Nunca hemos puesto una caja en algo tan bajito." },

      { type: "callout", variant: "field-check", title: "Mídela, no la calcules a ojo",
        body: "Mide la profundidad desde el borde de arriba hasta el fondo del corte, en el punto más hondo donde se va a parar un trabajador, incluyendo cualquier hoyo de campana. Una zanja de 4½ pies con un hoyo de campana de 1 pie es una zanja de 5½ pies.",
        narration: "Revisión en campo. Mide la profundidad desde el borde de arriba hasta el fondo del corte, en el punto más hondo donde se va a parar un trabajador, incluyendo cualquier hoyo de campana. Una zanja de cuatro pies y medio con un hoyo de campana de un pie es una zanja de cinco pies y medio." },

      { type: "mcq", id: "m6-mcq-under5", question: "Zanja de 4½ pies, arcilla firme. Ves una grieta muy fina paralela al borde, a 2 pies hacia atrás. ¿Y ahora?",
        options: [
          { text: "Protegerla: talud, apuntalamiento o escudo antes de que entre nadie", correct: true, fb: "Correcto. Una grieta paralela al borde es señal de un posible derrumbe. A menos de 5 pies, esa señal es lo que obliga a proteger. <cite>1926.652(a)(1)(ii)</cite>" },
          { text: "Tiene menos de 5 pies, así que no se requiere sistema", correct: false, fb: "Menos de 5 pies solo queda exento cuando tu revisión no muestra ninguna señal de derrumbe. Una grieta de tensión es una señal. <cite>1926.652(a)(1)(ii)</cite>" },
          { text: "Dejar entrar a la cuadrilla, pero lejos de ese lado", correct: false, fb: "Una pared que se agrieta de un lado puede caerse de ese lado mientras están agachados sobre el tubo. Protégela primero." }
        ],
        explain: "A menos de 5 pies, decide la revisión de la persona competente. Cualquier señal de un posible derrumbe significa sistema de protección.",
        narration: "Cuatro pies y medio, arcilla firme, y una grieta muy fina paralela al borde. ¿Y ahora?" },

      { type: "continue" }
    ]},

    /* ------------------------------------------------------------------ */
    { id: "m6-l2", title: "Talud y escalonado", minutes: 14, blocks: [
      { type: "text", heading: "Talud = el tipo de suelo decide el ángulo",
        body: "El talud recorta las paredes hacia atrás para que el suelo no tenga con qué caerse. El Apéndice B da el talud más empinado que permite cada tipo de suelo. Entre más débil el suelo, más tendido el talud y más ancho el hoyo arriba.",
        narration: "El talud recorta las paredes hacia atrás para que el suelo no tenga con qué caerse. El Apéndice B da el talud más empinado que permite cada tipo de suelo. Entre más débil el suelo, más tendido el talud, y más ancho el hoyo arriba." },

      { type: "table", title: "Apéndice B, Tabla B-1: taludes máximos permitidos (20 pies o menos)",
        headers: ["Suelo", "Talud máx. (horizontal : vertical)", "Ángulo desde la horizontal", "Por cada pie de bajada, retrocede…"],
        rows: [
          ["Roca estable", "Vertical", "90°", "0 pies"],
          ["Tipo A", "¾ : 1", "53°", "¾ pie (9 pulg.)"],
          ["Tipo B", "1 : 1", "45°", "1 pie"],
          ["Tipo C", "1½ : 1", "34°", "1½ pies"]
        ],
        note: "Tipo A de corto plazo (abierta 24 horas o menos, 12 pies de profundidad o menos): ½ : 1 (63°). Más de 20 pies: diseñado por ingeniero. Si hay señales de esfuerzo: recorta por lo menos otro ½ : 1 más tendido. <cite>App. B, Table B-1</cite>",
        narration: "Esta es la tabla B-1 del Apéndice B. La roca estable puede quedar vertical. Tipo A, tres cuartos a uno. Tipo B, uno a uno. Tipo C, uno y medio a uno. Por cada pie de bajada, el tipo C retrocede un pie y medio de cada lado.",
        sb: { build: "Bloque de tabla de Rise. Storyline: tabla fija en la capa base de la calculadora, como referencia." } },

      { type: "art", src: "assets/art/m6-slopes.svg", alt: "Cuatro cortes transversales de zanja, cada uno de 8 pies de profundidad con un fondo de 4 pies: roca estable con paredes verticales y 4 pies de ancho arriba; tipo A a tres cuartos a uno, 16 pies arriba; tipo B a uno a uno, 20 pies arriba; tipo C a uno y medio a uno, 28 pies arriba. En cada uno hay un trabajador con todo su equipo de protección personal.",
        caption: "La misma zanja, los mismos 8 pies, cuatro suelos. El tipo C necesita un hoyo de 28 pies de ancho arriba.",
        narration: "La misma zanja, los mismos ocho pies, cuatro suelos. En roca estable mide cuatro pies de ancho arriba. En tipo C, veintiocho.",
        sb: { visual: "assets/art/m6-slopes.svg (plano, 4 paneles).", build: "Bloque de imagen de Rise; Storyline: imagen con 4 zonas activas que amplían cada panel." } },

      { type: "process", title: "La cuenta, en tres pasos",
        steps: [
          { title: "1 · Clasifica el suelo", body: "Tipo A, B, C o roca estable. Eso te da la proporción: ¾, 1 o 1½ pies hacia atrás por cada pie de bajada. ¿Hay capas? Usa la capa más débil." },
          { title: "2 · Retroceso por lado", body: "<b>Retroceso = profundidad × proporción.</b> Tipo C, 8 pies de profundidad: 8 × 1½ = 12 pies hacia atrás de cada lado." },
          { title: "3 · Ancho arriba", body: "<b>Ancho arriba = ancho del fondo + 2 × retroceso.</b> Fondo de 4 pies: 4 + 12 + 12 = 28 pies. Ahora revisa: ¿tienes 28 pies, y espacio para el material excavado 2 pies más allá?" }
        ],
        narration: "La cuenta tiene tres pasos. Uno, clasifica el suelo para sacar tu proporción. Dos, el retroceso es igual a la profundidad por la proporción. Tipo C, ocho pies de profundidad, son doce pies hacia atrás de cada lado. Tres, el ancho arriba es igual al ancho del fondo más dos retrocesos. Cuatro más doce más doce son veintiocho pies. Luego revisa que de veras tengas ese espacio, más dos pies para el material excavado.",
        sb: { build: "Bloque de proceso de Rise (3 pasos). Storyline: 3 estados en una diapositiva." } },

      { type: "scenario", id: "m6-slopecalc", title: "Calculadora de talud: cinco cortes en Riverside",
        intro: "Calcula cada uno en tu teléfono o de cabeza. El ancho del fondo es el ancho que necesitas abajo del corte. Las respuestas incorrectas te enseñan la cuenta completa.",
        start: "c1",
        nodes: {
          c1: { speaker: "tasha", art: "assets/art/m6-slopes.svg",
            text: "<b>Corte 1 · Lateral sanitario, arena y relleno viejo (tipo C, 1½ : 1).</b> 8 pies de profundidad, fondo de 4 pies. ¿Qué tan ancho queda arriba?",
            choices: [
              { text: "28 pies", next: "c2", tone: "good", fb: "Correcto. Retroceso 8 × 1½ = 12 pies por lado. Arriba = 4 + 12 + 12 = 28 pies. <cite>App. B, Table B-1</cite>" },
              { text: "16 pies", next: "c2", tone: "bad", fb: "Solo retrocediste un lado. Retroceso 8 × 1½ = 12 pies, en <b>los dos</b> lados: 4 + 12 + 12 = 28 pies." },
              { text: "20 pies", next: "c2", tone: "bad", fb: "Eso es 1 : 1, el talud del tipo B. El tipo C es 1½ : 1: 8 × 1½ = 12 pies por lado, así que 4 + 24 = 28 pies." }
            ] },
          c2: { speaker: "tasha",
            text: "<b>Corte 2 · Línea del drenaje del techo, arcilla firme con algunas fisuras (tipo B, 1 : 1).</b> 6 pies de profundidad, fondo de 4 pies. ¿Ancho arriba?",
            choices: [
              { text: "16 pies", next: "c3", tone: "good", fb: "Correcto. Retroceso 6 × 1 = 6 pies por lado. Arriba = 4 + 6 + 6 = 16 pies. La arcilla fisurada no puede ser tipo A. <cite>App. A; App. B</cite>" },
              { text: "13 pies", next: "c3", tone: "bad", fb: "Eso es ¾ : 1, un talud de tipo A. El suelo fisurado nunca es tipo A. Tipo B: 6 × 1 = 6 pies por lado, 4 + 12 = 16 pies." },
              { text: "22 pies", next: "c3", tone: "ok", fb: "Seguro, porque más tendido siempre se permite, pero excavaste 6 pies de ancho de más. El tipo B es 1 : 1: 4 + 6 + 6 = 16 pies." }
            ] },
          c3: { speaker: "tasha",
            text: "<b>Corte 3 · Excavación para zapata, arcilla dura sin fisuras, sin vibración, nunca removida (tipo A, ¾ : 1).</b> 10 pies de profundidad, fondo de 4 pies. ¿Ancho arriba?",
            choices: [
              { text: "19 pies", next: "c4", tone: "good", fb: "Correcto. Retroceso 10 × ¾ = 7½ pies por lado. Arriba = 4 + 7½ + 7½ = 19 pies. <cite>App. B, Table B-1</cite>" },
              { text: "24 pies", next: "c4", tone: "ok", fb: "Ese es el talud del tipo B, 1 : 1. Es legal, solo que más grande de lo que necesitas. Tipo A: 10 × ¾ = 7½ por lado, 4 + 15 = 19 pies." },
              { text: "11½ pies", next: "c4", tone: "bad", fb: "Solo un lado. 10 × ¾ = 7½ pies de <b>cada</b> lado: 4 + 7½ + 7½ = 19 pies." }
            ] },
          c4: { speaker: "tasha",
            text: "<b>Corte 4 · La misma zapata tipo A, pero queda abierta menos de 24 horas.</b> El Apéndice B permite un talud de corto plazo de ½ : 1 en tipo A hasta 12 pies de profundidad. A 10 pies, ¿cuál es el retroceso por lado?",
            choices: [
              { text: "5 pies", next: "c5", tone: "good", fb: "Correcto. 10 × ½ = 5 pies por lado, arriba = 4 + 10 = 14 pies. Solo tipo A, solo 12 pies o menos, solo abierta 24 horas o menos. <cite>App. B, Table B-1 note</cite>" },
              { text: "7½ pies", next: "c5", tone: "ok", fb: "Ese es el ¾ : 1 normal. Está bien y es legal. El de corto plazo, ½ : 1, da 10 × ½ = 5 pies por lado." },
              { text: "Corto plazo quiere decir que puedes cortarla vertical", next: "c5", tone: "bad", fb: "No. El tipo A de corto plazo sigue siendo ½ : 1, unos 63°. Vertical es solo para roca estable. 10 × ½ = 5 pies por lado." }
            ] },
          c5: { speaker: "tasha",
            text: "<b>Corte 5 · La conexión en la calle, en Riverside Avenue. Relleno viejo y arena, vibración del tráfico, agua a 9 pies (tipo C).</b> 11 pies de profundidad, fondo de 4 pies. ¿Ancho arriba?",
            choices: [
              { text: "37 pies", next: "fit", tone: "good", fb: "Correcto. 11 × 1½ = 16½ pies por lado. Arriba = 4 + 16½ + 16½ = 37 pies." },
              { text: "26 pies", next: "fit", tone: "bad", fb: "Eso es 1 : 1. La calle es tipo C: 11 × 1½ = 16½ pies por lado, 4 + 33 = 37 pies." },
              { text: "20½ pies", next: "fit", tone: "bad", fb: "Solo un lado. 16½ pies de <b>cada</b> lado: 4 + 33 = 37 pies." }
            ] },
          fit: { speaker: "marco",
            text: "\"¿Treinta y siete pies? El cierre de carril nos da como 24, del bordillo a la raya del centro. Y del otro lado hay una acera y una línea principal de gas.\"",
            choices: [
              { text: "Entonces aquí el talud no es opción. Ponemos un escudo, una caja clasificada para 11 pies en tipo C, y la hoja de datos va en la camioneta.", next: "end", tone: "good", fb: "Buena decisión. Cuando el talud no cabe, apuntalas o pones escudo. <cite>1926.652(c)(2); App. F</cite>" },
              { text: "Hacer talud donde quepa y empinar un poco el resto", next: "end_bad", tone: "bad", fb: "Más empinado que 1½ : 1 en tipo C no es una opción de talud. Es una pared sin protección." },
              { text: "Hacer el talud por debajo de la acera y parcharla después", next: "end_bad", tone: "bad", fb: "Socavar la acera necesita su propio sistema de soporte. Y la línea principal de gas está justo ahí. <cite>1926.651(i)(3)</cite>" }
            ] },
          end: { end: true, outcome: "good", title: "Sabes hacer la cuenta, y sabes cuándo no cabe",
            text: "Retroceso = profundidad × proporción. Arriba = fondo + 2 × retroceso. Tipo C a 11 pies necesita 37 pies de superficie. Cuando no los tienes, la respuesta es apuntalamiento o escudo, no un talud más empinado.",
            cite: "1926.652(b); App. B, Table B-1" },
          end_bad: { end: true, outcome: "bad", title: "Un talud que no cabe no es talud",
            text: "El Apéndice B da el talud más empinado permitido. Cualquier cosa más empinada es una pared sin protección, y socavar la acera agrega un segundo peligro. En la calle, la respuesta es un escudo clasificado o apuntalamiento diseñado por ingeniero.",
            cite: "1926.652(b)(1)–(2); 1926.651(i)(3)" }
        },
        narration: "Calculadora de talud. Cinco cortes en Riverside. Calcula cada uno y luego escoge la respuesta. Las respuestas incorrectas te enseñan la cuenta completa.",
        sb: { visual: "Corte transversal que se vuelve a dibujar en cada nodo: color del suelo según el tipo, profundidad y medida del fondo rotuladas, ancho de arriba mostrado después de responder.",
              build: "Storyline: una diapositiva por corte. Variables numéricas Depth, Bottom, Ratio; Setback = Depth × Ratio; Top = Bottom + 2 × Setback (disparadores Adjust variable al iniciar la diapositiva). 3 botones de opción por corte; la capa de retroalimentación muestra la cuenta completa con las referencias %Setback% y %Top%. El último corte lleva a la diapositiva de Marco '¿cabe?'. Versión opcional de respuesta libre: campo numérico con tolerancia de ±0.5 pies." } },

      { type: "text", heading: "Escalonado: escalones en vez de rampa",
        body: "El escalonado recorta la pared hacia atrás en escalones. Se permite en tipo A, y en tipo B solo en suelo cohesivo. Los escalones tienen que quedar dentro de la línea del talud de ese suelo. El tipo C no lleva escalonado nunca.",
        narration: "El escalonado recorta la pared hacia atrás en escalones en vez de una sola rampa. Se permite en tipo A, y en tipo B solo en suelo cohesivo. Los escalones tienen que quedar dentro de la línea del talud de ese suelo. El tipo C no lleva escalonado nunca." },

      { type: "art", src: "assets/art/m6-benching.svg", alt: "Tres cortes transversales: tipo A con varios escalones dentro de un talud de tres cuartos a uno, cada escalón de no más de 4 pies de alto; tipo B con escalones en suelo cohesivo dentro de un talud de uno a uno; tipo C con el escalonado tachado y, en su lugar, un talud de uno y medio a uno.",
        caption: "Los escalones van dentro de la línea del talud. Tipo C: talud de 1½ : 1, o apuntalamiento o escudo.",
        narration: "Los escalones van dentro de la línea del talud. En tipo C, talud de uno y medio a uno, o apuntalamiento o escudo.",
        sb: { visual: "assets/art/m6-benching.svg", build: "Bloque de imagen de Rise." } },

      { type: "accordion", items: [
        { title: "Altura del escalón", body: "Cada escalón en los dibujos del Apéndice B mide 4 pies de alto o menos. Revisa la figura de tu suelo antes de cortar. <cite>App. B, Figures B-1.1, B-1.2</cite>" },
        { title: "Parte baja vertical (tipo A)", body: "Un lado vertical sin soporte en el fondo mide 3½ pies como máximo en una zanja de 8 pies o menos. De 8 a 12 pies de profundidad: 1 : 1 arriba de él, y siempre 3½ pies como máximo. <cite>App. B, Figure B-1.1</cite>" },
        { title: "Caja o apuntalamiento abajo, talud arriba", body: "El soporte o escudo tiene que sobresalir por lo menos 18 pulgadas arriba del borde del lado vertical. Luego haces el talud arriba según el tipo de suelo. <cite>App. B, Figures B-1.1–B-1.3</cite>" },
        { title: "Trabajar en la cara", body: "Nadie trabaja en una cara con talud o escalonada arriba de otros trabajadores, salvo que los de abajo estén protegidos de lo que caiga, ruede o se deslice. <cite>1926.652(f)</cite>" }
      ],
        narration: "Algunos detalles. Cada escalón mide cuatro pies de alto o menos en los dibujos del Apéndice B. En tipo A, un lado vertical sin soporte en el fondo mide tres pies y medio como máximo. Si pones una caja o apuntalamiento abajo y haces talud arriba, la caja sobresale por lo menos dieciocho pulgadas arriba del lado vertical. Y nadie trabaja en un talud arriba de otros trabajadores, salvo que los de abajo estén protegidos.",
        sb: { build: "Acordeón de Rise, 4 elementos." } },

      { type: "continue" }
    ]},

    /* ------------------------------------------------------------------ */
    { id: "m6-l3", title: "Apuntalamiento", minutes: 8, blocks: [
      { type: "text", heading: "Si no la puedes tender, sostenla",
        body: "El apuntalamiento empuja las paredes para que no se puedan mover. Madera, puntales hidráulicos de aluminio, neumáticos, gatos de tornillo. Cada uno vale lo que valen los datos con que se instaló.",
        narration: "Si no la puedes tender, la sostienes. El apuntalamiento empuja las paredes para que no se puedan mover: madera, puntales hidráulicos de aluminio, neumáticos, gatos de tornillo. Cada uno vale lo que valen los datos con que se instaló." },

      { type: "tabs", items: [
        { title: "Hidráulico de aluminio", media: "img_hydraulic_shoring",
          body: "Primero van los datos tabulados del fabricante: espaciado, tamaño del cilindro, forro, profundidad, tipo de suelo. El Apéndice D es el respaldo solo cuando no se pueden usar los datos del fabricante. El tipo C necesita forro detrás de los largueros horizontales. <cite>1926.652(c)(1)–(2); App. D</cite>" },
        { title: "Madera", body: "Las tablas del Apéndice C dan el tamaño de los largueros verticales, largueros horizontales y crucetas según el tipo de suelo y la profundidad, para zanjas de hasta 20 pies. Una sobrecarga extra, como una máquina pesada en el borde, puede dejar chicas las piezas de la tabla. <cite>1926.652(c)(1); App. C</cite>" },
        { title: "Otros sistemas", body: "Puntales neumáticos e hidráulicos, gatos de zanja, escudos: el Apéndice E los muestra. Cada uno se instala según sus propios datos tabulados o el diseño de un ingeniero. <cite>App. E; 1926.652(c)(2)–(4)</cite>" }
      ],
        narration: "Tres familias. Puntales hidráulicos de aluminio: primero los datos tabulados del fabricante, el Apéndice D solo cuando esos datos no se pueden usar, y el tipo C necesita forro. Madera: las tablas del Apéndice C, hasta veinte pies. Todo lo demás: sus propios datos tabulados o el diseño de un ingeniero.",
        sb: { visual: "Foto por pestaña: puntales hidráulicos de aluminio con forro de triplay; largueros verticales y crucetas de madera; gatos de zanja.", search: "hydraulic trench shoring; timber shoring trench", build: "Bloque de pestañas de Rise, 3 pestañas." } },

      { type: "sequence", id: "m6-seq-shore", title: "El apuntalamiento se pone y se quita en orden",
        prompt: "Pon en orden los pasos para instalar un puntal hidráulico, desde que llegas a la zanja hasta el relleno.",
        items: [
          "Revisar los datos tabulados del fabricante para esta profundidad y tipo de suelo",
          "Inspeccionar los puntales, cilindros y forro para ver si hay daños",
          "Colocar los puntales desde arriba, sin nadie dentro de la zanja sin protección",
          "Presurizar y confirmar que cada puntal quede apretado contra la pared",
          "La cuadrilla entra solo dentro de la sección apuntalada",
          "Quitar de abajo hacia arriba, rellenando conforme salen los puntales"
        ],
        fb: "Primero los datos, luego la inspección, luego instalar desde fuera de la zanja. El retiro empieza abajo y el relleno va subiendo detrás. <cite>1926.652(c)(2); 1926.652(d); 1926.652(e)(1)</cite>",
        narration: "El apuntalamiento se pone y se quita en orden. Pon estos pasos en secuencia.",
        sb: { build: "Secuencia de arrastrar y soltar en Storyline (6 elementos) u ordenamiento en Rise." } },

      { type: "callout", variant: "warning", title: "¿Dañado? Fuera de servicio.",
        body: "Un riel doblado, un cilindro que gotea o un larguero vertical rajado lo examina la persona competente. Si hay duda, queda fuera de servicio hasta que lo apruebe un ingeniero. Etiquétalo y ponlo aparte.",
        cite: "1926.652(d)(3)",
        narration: "Un riel doblado, un cilindro que gotea, un larguero vertical rajado: yo lo examino. Si hay cualquier duda, queda fuera de servicio hasta que lo apruebe un ingeniero. Etiquétalo y ponlo aparte." },

      { type: "callout", variant: "field-check", title: "El hueco de 2 pies abajo",
        body: "Puedes excavar hasta 2 pies debajo de la parte baja de los puntales, pero solo si el sistema está clasificado para la profundidad total y no hay señal de suelo saliendo por detrás o por debajo. Vigila el pie de la pared.",
        cite: "1926.652(e)(2)(i)",
        narration: "Revisión en campo. Puedes excavar hasta dos pies debajo de la parte baja de los puntales, pero solo si el sistema está clasificado para la profundidad total de la zanja y no hay señal de suelo saliendo por detrás o por debajo. Vigila el pie de la pared." },

      { type: "continue" }
    ]},

    /* ------------------------------------------------------------------ */
    { id: "m6-l4", title: "Escudos y datos tabulados", minutes: 10, blocks: [
      { type: "quote", speaker: "nina", mood: "calm",
        text: "La caja es mi oficina. Paso ocho horas ahí adentro. Nomás quiero saber que alguien revisó la placa.",
        narration: "La caja es mi oficina. Paso ocho horas ahí adentro. Nomás quiero saber que alguien revisó la placa." },

      { type: "text", heading: "Un escudo no detiene la tierra. Protege a quien está adentro.",
        body: "Una caja de zanja deja que la pared se caiga alrededor mientras la cuadrilla sigue segura adentro. Eso solo funciona si está clasificada para la profundidad y el suelo, bien colocada, y la cuadrilla se queda adentro.",
        narration: "Un escudo no detiene la tierra. Protege a quien está adentro. Una caja de zanja deja que la pared se caiga alrededor mientras la cuadrilla sigue segura. Eso solo funciona si está clasificada para la profundidad y el suelo, bien colocada, y la cuadrilla se queda adentro." },

      { type: "labeled", src: "assets/art/m6-trench-box.svg",
        alt: "Corte transversal de un escudo de zanja en suelo tipo C: paneles laterales de acero con orejas de izaje, dos separadores, una placa de datos, una escalera dentro de la caja, un tubero trabajando, un hueco abierto detrás del panel derecho, la caja sobresaliendo arriba del lado vertical de la zanja, suelo con talud arriba, un montón de material excavado retirado del borde, y el piso excavado un poco por debajo de la caja.",
        markers: [
          { x: 38.9, y: 65, title: "Placa de datos y datos tabulados", body: "Profundidad máxima según el tipo de suelo. Los datos tabulados del fabricante se quedan en la obra, y cumples cada límite que marcan. Cualquier desviación necesita la aprobación por escrito del fabricante. <cite>1926.652(c)(2)</cite>" },
          { x: 38.9, y: 35.3, title: "Puntos de izaje", body: "Se engancha solo de las orejas. Nadie adentro mientras la caja se instala, se retira o se mueve verticalmente. <cite>1926.652(g)(1)(iv)</cite>" },
          { x: 48.4, y: 42.9, title: "Separadores", body: "Del tamaño correcto y con su perno. Nunca quites uno para hacer espacio para el tubo, salvo que los datos del fabricante lo permitan." },
          { x: 60.6, y: 66.7, title: "Hueco contra la pared", body: "Coloca la caja de modo que limite el movimiento lateral. Un hueco grande deja correr la pared y mover la caja. Rellénalo o ciérralo. <cite>1926.652(g)(1)(ii)</cite>" },
          { x: 65, y: 41.3, title: "18 pulgadas arriba del lado vertical", body: "Si el suelo de arriba tiene talud, la caja sobresale por lo menos 18 pulgadas arriba del borde de la pared vertical. <cite>App. B</cite>" },
          { x: 36.1, y: 87.8, title: "No más de 2 pies abajo", body: "Excavar debajo de la caja: 2 pies como máximo, solo si está clasificada para la profundidad total y no se está saliendo nada por debajo. <cite>1926.652(g)(2)</cite>" },
          { x: 55.3, y: 27.8, title: "Escalera dentro de la caja", body: "Entra y sal dentro de la protección, a no más de 25 pies de recorrido. Trepar por el extremo o por las paredes es como la gente queda atrapada. <cite>1926.652(g)(1)(iii); 1926.651(c)(2)</cite>" },
          { x: 6.9, y: 21.7, title: "Material excavado retirado", body: "Por lo menos a 2 pies del borde, y la clasificación de la caja tiene que cubrir la sobrecarga que agregue. <cite>1926.651(j)(2)</cite>" }
        ],
        narration: "Toca cada marcador en la caja de zanja. La placa de datos, los puntos de izaje, los separadores, el hueco contra la pared, la regla de las dieciocho pulgadas, la regla de los dos pies, la escalera y el material excavado.",
        sb: { visual: "assets/art/m6-trench-box.svg", build: "Gráfico rotulado de Rise, 8 marcadores. Storyline: 8 zonas activas con capas." } },

      { type: "match", id: "m6-box", title: "Revisa la caja",
        src: "assets/art/m6-trench-box.svg",
        alt: "Corte transversal de un escudo de zanja con su placa de datos, orejas de izaje, separadores, el hueco detrás de un panel, la parte de arriba de la caja sobre la pared vertical, el piso debajo de la caja, la escalera y el montón de material excavado.",
        targets: [
          { id: "t-plate", x: 38.9, y: 65 },
          { id: "t-lug", x: 38.9, y: 35.3 },
          { id: "t-gap", x: 60.6, y: 66.7 },
          { id: "t-18", x: 65, y: 41.3 },
          { id: "t-2ft", x: 36.1, y: 87.8 },
          { id: "t-ladder", x: 55.3, y: 27.8 }
        ],
        tags: [
          { text: "Profundidad clasificada ≥ profundidad de la zanja, en este suelo", target: "t-plate", fb: "La placa y los datos tabulados fijan el límite. Una caja clasificada para 8 pies en tipo C no entra en una zanja tipo C de 11 pies. 1926.652(c)(2)." },
          { text: "Nadie adentro mientras se mueve", target: "t-lug", fb: "Nadie dentro del escudo mientras se instala, se retira o se mueve verticalmente. 1926.652(g)(1)(iv)." },
          { text: "Cerrar o rellenar el hueco", target: "t-gap", fb: "Instalado para limitar el movimiento lateral. 1926.652(g)(1)(ii)." },
          { text: "≥ 18 pulg. arriba del lado vertical", target: "t-18", fb: "¿Talud arriba de un escudo? El escudo sobresale por lo menos 18 pulgadas arriba del lado vertical. Apéndice B." },
          { text: "≤ 2 pies debajo de la caja", target: "t-2ft", fb: "Solo si está clasificada para la profundidad total y no hay pérdida de suelo por detrás o por debajo. 1926.652(g)(2)." },
          { text: "Entrar y salir dentro de la caja", target: "t-ladder", fb: "Protegido contra derrumbes al entrar y al salir; medio de salida a no más de 25 pies. 1926.652(g)(1)(iii); 1926.651(c)(2)." }
        ],
        narration: "Revisa la caja. Arrastra cada regla a la parte del dibujo donde aplica.",
        sb: { visual: "assets/art/m6-trench-box.svg, el mismo del gráfico rotulado.", build: "Arrastrar y soltar en Storyline: 6 etiquetas arrastrables, 6 destinos invisibles en las posiciones en %. Ajustar al centro; botón Enviar; retroalimentación por etiqueta con la cita." } },

      { type: "scenario", id: "m6-sc-plate", title: "Lunes, 6:40 a. m.: la caja que llegó",
        start: "q",
        nodes: {
          q: { speaker: "wes", media: "img_trench_box",
            text: "\"De la renta mandaron la de 8 pies. La de 12 está en otra obra. El corte de la calle es de 11 pies. Nomás lo excavamos un poco menos hondo junto a la caja.\"",
            choices: [
              { text: "Revisa los datos tabulados. Si la de 8 pies no está clasificada para 11 pies en tipo C, no entra. Llama a la renta o apila una extensión clasificada según los datos.", next: "good", tone: "good", fb: "Los datos fijan el límite, no la altura de la caja ni el horario." },
              { text: "Usarla. Total, se permite excavar 2 pies debajo de la caja.", next: "bad", tone: "bad", fb: "Solo si la caja está clasificada para la profundidad total. Una caja de 8 pies en una zanja de 11 pies deja 3 pies." },
              { text: "Usarla y hacer talud en los 3 pies de arriba", next: "ok", tone: "ok", fb: "Podría funcionar, si los datos lo permiten y la caja queda 18 pulgadas arriba del lado vertical. Todavía no has revisado ninguna de las dos cosas." }
            ] },
          good: { end: true, outcome: "good", title: "Cuarenta minutos tarde, 11 pies protegidos",
            text: "La renta manda un kit para apilar aprobado en los datos tabulados. La cuadrilla de Nina empieza a las 7:20. Marco se queja de los cuarenta minutos. Nadie vuelve a hablar de eso.",
            cite: "1926.652(c)(2); 1926.652(g)(1)(i)" },
          bad: { end: true, outcome: "bad", title: "Tres pies de pared sin clasificar",
            text: "Los 2 pies permitidos debajo de un escudo solo aplican cuando el escudo está clasificado para la profundidad total de la zanja. Esta caja no lo está. Los 3 pies de abajo son una pared tipo C sin protección.",
            cite: "1926.652(g)(2)" },
          ok: { end: true, outcome: "ok", title: "Tal vez. Revisa primero.",
            text: "Hacer talud arriba de un escudo es una opción real. La caja tiene que quedar por lo menos 18 pulgadas arriba del lado vertical, el talud de arriba tiene que ser 1½ : 1 en tipo C, y los datos tabulados tienen que permitir ese arreglo. Revisa antes de excavar.",
            cite: "App. B; 1926.652(c)(2)" }
        },
        narration: "Lunes, seis y cuarenta. De la renta mandaron la caja equivocada. ¿Qué haces?",
        sb: { build: "Ramificación en Storyline, 1 decisión, 3 capas de resultado." } },

      { type: "cards", title: "¿Mito o verdad de campo?", mode: "myth",
        cards: [
          { front: "\"La caja hace segura toda la zanja.\"", back: "Solo adentro. Si pasas del extremo abierto para colocar tubo, estás en una zanja sin protección.", verdict: "myth", cite: "1926.652(g)(1)(iii)" },
          { front: "\"Los datos tabulados se pueden quedar en la renta.\"", back: "Se quedan en la obra mientras el sistema esté en uso, y cumples cada límite que marcan.", verdict: "myth", cite: "1926.652(c)(2)" },
          { front: "\"Puedes excavar un poco debajo de la caja.\"", back: "Hasta 2 pies, solo si está clasificada para la profundidad total y no se está saliendo nada por debajo.", verdict: "truth", cite: "1926.652(g)(2)" },
          { front: "\"Quédate en la caja mientras el operador la jala hacia adelante. Ahorra tiempo.\"", back: "Nadie adentro mientras un escudo se instala, se retira o se mueve verticalmente. Sal, muévela, vuelve a entrar.", verdict: "myth", cite: "1926.652(g)(1)(iv)" },
          { front: "\"Menos de 5 pies, sin protección, sin excepciones.\"", back: "A menos de 5 pies, decide tu revisión. Cualquier señal de derrumbe y se protege.", verdict: "myth", cite: "1926.652(a)(1)(ii)" }
        ],
        narration: "¿Mito o verdad de campo? Voltea cada tarjeta." },

      { type: "image", media: "img_box_rigged", size: "inline", caption: "Amarrada en los puntos de izaje y lejos de la gente. Nadie se queda en una caja mientras la colocan, la levantan o la mueven verticalmente.", narration: "Bien amarrada, levantada sin nadie cerca. Y nadie está dentro de una caja mientras se mueve." },

      { type: "video", media: "vid_m6_box", caption: "Escudos de zanja: cómo colocarlos, moverlos y trabajar dentro de ellos (video en inglés).",
        watchFor: "Fíjate dónde se para la cuadrilla mientras levantan la caja, y cómo entran y salen.",
        narration: "Fíjate dónde se para la cuadrilla mientras levantan la caja, y cómo entran y salen." },

      { type: "continue" }
    ]},

    /* ------------------------------------------------------------------ */
    { id: "m6-l5", title: "Cómo escoger el sistema", minutes: 8, blocks: [
      { type: "process", title: "El Apéndice F, como yo lo pienso",
        steps: [
          { title: "1 · Decisiones preliminares", body: "¿Qué tan hondo? ¿Menos de 5 pies y sin señales? ¿Totalmente en roca estable? Más de 20 pies quiere decir ingeniero, y punto. Si no, escoge talud o soporte." },
          { title: "2 · Opciones de talud", body: "Clasifica el suelo (Apéndice A). Usa el talud del Apéndice B, el 1½ : 1 por defecto si no clasificas, otros datos tabulados, o el diseño de un ingeniero. Revisa que tengas el espacio." },
          { title: "3 · Apuntalamiento y escudos", body: "¿No hay espacio para talud? Datos tabulados del fabricante para el escudo o los puntales, madera del Apéndice C o aluminio del Apéndice D, otros datos tabulados, o el diseño de un ingeniero." }
        ],
        narration: "Así manejo yo el Apéndice F. Uno: decisiones preliminares. Profundidad, señales, roca estable. Más de veinte pies quiere decir ingeniero. Dos: opciones de talud. Clasifica el suelo, usa el Apéndice B, o el uno y medio a uno por defecto, o datos tabulados, o un ingeniero. Tres: ¿no hay espacio para talud? Apuntalamiento o escudo según datos tabulados, el Apéndice C o D, o un ingeniero.",
        sb: { visual: "Diagrama de flujo simplificado del Apéndice F: tres columnas (Preliminares, Talud, Apuntalamiento/Escudo).", build: "Bloque de proceso de Rise; diagrama de flujo en Storyline con rombos de decisión que se pueden tocar." } },

      { type: "scenario", id: "m6-select", title: "Tres hoyos, una mañana",
        intro: "Jordan me pidió que firmara los sistemas de protección de las tres excavaciones de esta semana antes de la reunión de arranque de las 6:30. Tú tomas las decisiones.",
        start: "pit",
        nodes: {
          pit: { speaker: "tasha", media: "img_sloped_excavation",
            text: "<b>El foso del elevador.</b> 8 pies de profundidad, arena y relleno viejo (tipo C), terreno abierto por los cuatro lados, sin tráfico cerca. ¿Qué se pone?",
            choices: [
              { text: "Talud de 1½ : 1 en los cuatro lados. Tenemos el espacio: 12 pies hacia atrás de cada lado, más 2 pies para el material excavado.", next: "lateral", tone: "good", fb: "Tipo C a 8 pies: 8 × 1½ = 12 pies por lado. El terreno está abierto, así que cabe. <cite>App. B, Table B-1</cite>" },
              { text: "Escalonarlo en escalones de 4 pies. Es más rápido que el talud.", next: "pit_bench", tone: "bad", fb: "El escalonado no es opción del Apéndice B en tipo C." },
              { text: "Cortarlo vertical. Arena que lleva años ahí está bien compacta.", next: "pit_bench", tone: "bad", fb: "Vertical es solo para roca estable." }
            ] },
          pit_bench: { speaker: "safety",
            text: "Jordan pasa por ahí: \"El tipo C no se escalona ni se corta vertical. Talud de 1½ : 1, o apuntalamiento o escudo. ¿Qué quieres hacer?\"",
            choices: [
              { text: "Talud de 1½ : 1. Tenemos el espacio.", next: "lateral", tone: "ok", fb: "Llegaste, con ayuda. Tipo C: talud, apuntalamiento o escudo. <cite>App. B</cite>" }
            ] },
          lateral: { speaker: "ray", media: "img_pipe_laying",
            text: "<b>El lateral pluvial.</b> 5½ pies, arcilla firme, una grieta de tensión a 2 pies del borde este. Ray: \"Son cinco pies y medio. La arcilla aguanta todo el día. Sin caja. Salimos antes del almuerzo.\"",
            choices: [
              { text: "\"5½ es más de 5, y esa grieta me dice que la arcilla está fisurada, así que es tipo B cuando mucho. Talud de 1 : 1 o la caja de 6 pies. Tú escoges.\"", next: "street", tone: "good", fb: "La profundidad lo exige, la grieta baja la clasificación, y le diste a Ray dos maneras de decir que sí. <cite>1926.652(a)(1); App. A</cite>" },
              { text: "\"Está bien, sin caja. Pero que nadie se acerque a la pared este.\"", next: "lat_bad", tone: "bad", fb: "A más de 5 pies, no existe la opción de 'aléjense de esa pared'." },
              { text: "\"Excávala un pie menos para que quede debajo de 5.\"", next: "lat_ok", tone: "ok", fb: "A menos de 5 pies también necesita protección si ves señales. Viste una grieta." }
            ] },
          lat_ok: { speaker: "ray",
            text: "Ray: \"El nivel lo fija el ingeniero, Tasha. El tubo va donde va el tubo.\" Tiene razón, y la grieta sigue ahí de todos modos. ¿Ahora qué?",
            choices: [
              { text: "\"Entonces es 1 : 1 o la caja de 6 pies. Escoge una y empezamos.\"", next: "street", tone: "ok", fb: "De vuelta en el camino. La profundidad y la grieta dicen las dos que hay que protegerla. <cite>1926.652(a)(1)</cite>" }
            ] },
          lat_bad: { end: true, outcome: "bad", title: "10:50 a. m.",
            text: "La pared este se suelta a lo largo de la grieta mientras Dee está hincada colocando la cama del tubo. La agarra hasta las rodillas. La cuadrilla la saca en dos minutos, golpeada y temblando. Una caja de zanja de 6 pies estuvo en el tráiler todo el tiempo.",
            cite: "1926.652(a)(1); 1926.651(k)(2)" },
          street: { speaker: "marco", media: "img_street_work",
            text: "<b>La conexión en la calle.</b> 11 pies, tipo C, cierre de carril de unos 24 pies de ancho, línea principal de gas del otro lado. Marco: \"Lo que sea más rápido. La ventana del permiso no se mueve.\"",
            choices: [
              { text: "Una caja de zanja clasificada para por lo menos 11 pies en tipo C, colocada según sus datos tabulados, la hoja de datos en la obra, escalera dentro de la caja.", next: "deep", tone: "good", fb: "El talud no cabe (37 pies). Un escudo clasificado es la respuesta rápida y legal. <cite>1926.652(c)(2); 1926.652(g)</cite>" },
              { text: "Apuntalamiento de madera con las tablas del Apéndice C", next: "deep", tone: "ok", fb: "Es legal hasta 20 pies, pero lento con el tráfico al lado, y el tipo C pide forro cerrado. Aquí la caja es mejor opción." },
              { text: "Hacer talud de 1½ : 1 metiéndose en la acera", next: "street_bad", tone: "bad", fb: "37 pies no caben en 24, y socavarías la acera y la línea principal de gas." }
            ] },
          street_bad: { end: true, outcome: "bad", title: "No cabe",
            text: "Tipo C a 11 pies necesita 37 pies arriba. La calle te da 24. Cortar dentro de la acera la socava y deja expuesta la línea principal de gas sin soporte. La ciudad te para la obra antes del almuerzo.",
            cite: "App. B; 1926.651(i)(3); 1926.651(b)(4)" },
          deep: { speaker: "marco",
            text: "Marco te llama a las 9:15: \"La ciudad dice que la tubería principal vieja está más honda en el pozo de visita: como 22 pies. La misma caja, ¿no? Nomás excavamos más hondo.\"",
            choices: [
              { text: "\"A más de 20 pies, el sistema lo diseña un ingeniero profesional registrado. Ahorita llamo a Jordan y al ingeniero; mientras, trabajamos la parte baja.\"", next: "end_good", tone: "good", fb: "A más de 20 pies, los Apéndices B, C y D no aplican. Diseño de ingeniero profesional registrado, por escrito, en la obra. <cite>1926.652(b)(4), (c)(4); App. F</cite>" },
              { text: "\"Apila una segunda caja encima y dale.\"", next: "end_ok", tone: "ok", fb: "Tal vez, si los datos tabulados del fabricante cubren esa profundidad y ese apilado. No lo has revisado." },
              { text: "\"La misma caja, excava 2 pies debajo, ya casi.\"", next: "end_bad", tone: "bad", fb: "La regla de los 2 pies necesita una caja clasificada para la profundidad total. Y a más de 20 pies se necesita un ingeniero." }
            ] },
          end_good: { end: true, outcome: "good", title: "Tres hoyos, tres respuestas correctas",
            text: "El foso con talud de 1½ : 1. El lateral protegido por la profundidad y la grieta. La calle con un escudo clasificado. Y el pozo de visita de 22 pies espera el diseño escrito de un ingeniero. Ese día la cuadrilla trabaja la parte baja y no pierde nada importante.",
            cite: "1926.652(a)–(c); App. B, F" },
          end_ok: { end: true, outcome: "ok", title: "Revisa los datos primero",
            text: "Los escudos apilados son comunes, pero solo como lo permitan los datos tabulados del fabricante, y a 22 pies el sistema lo tiene que diseñar o aprobar un ingeniero profesional registrado. Decide después de verlo por escrito.",
            cite: "1926.652(c)(2), (c)(4); App. F" },
          end_bad: { end: true, outcome: "bad", title: "Sin clasificar, más de 20, y nadie lo sabe",
            text: "Una caja clasificada para 11 pies en un corte de 22 pies deja 11 pies de pared tipo C sin protección. A más de 20 pies, el sistema necesita un ingeniero profesional registrado. Aquí no hay ninguna de las dos cosas.",
            cite: "1926.652(g)(2); 1926.652(c)(4); App. F" }
        },
        narration: "Tres hoyos, una mañana. Jordan quiere tus sistemas de protección antes de la reunión de arranque. Toma las decisiones.",
        sb: { visual: "Plano de la obra de Riverside con tres excavaciones resaltadas una por una: foso del elevador, lateral pluvial (estacionamiento norte), conexión en la calle (Riverside Ave).",
              build: "Ramificación en Storyline, 8 diapositivas de decisión + 5 capas de final. Variable M6_SelectPath. Las diapositivas de recuperación (pit_bench, lat_ok) regresan al camino principal con tono 'ok'. Al repetir se reinicia en 'pit'." } },

      { type: "video", media: "vid_m6", caption: "Sistemas de protección: talud, apuntalamiento y escudos.",
        watchFor: "Fíjate quién decide qué sistema se pone, y qué revisa primero.",
        narration: "Fíjate quién decide qué sistema se pone, y qué revisa primero." },

      { type: "reflect", id: "m6-gut", prompt: "Pregúntate: en tu última obra con zanjas, ¿le podrías haber enseñado a alguien los datos tabulados de la caja o los puntales que se usaban? ¿Dónde estaban?",
        placeholder: "p. ej., en la oficina de la renta, no en la obra…",
        narration: "Pregúntate. En tu última obra con zanjas, ¿le podrías haber enseñado a alguien los datos tabulados de la caja o los puntales? ¿Dónde estaban? Esto es privado." },

      { type: "download", title: "Guía para escoger el sistema de protección", file: "jobaids/protective-system-selection.html", pdf: "jobaids/pdf/protective-system-selection.pdf",
        desc: "El Apéndice F como flujo de campo, la tabla de taludes y la cuenta del ancho de arriba, las revisiones de apuntalamiento y escudo, y cuándo llamar al ingeniero." },

      { type: "callout", variant: "monday", title: "Para el lunes",
        body: "Antes de que entre nadie, busca los datos tabulados de cada caja y puntal en la obra. Compara la profundidad clasificada con la profundidad real y el tipo de suelo. Si los datos no están en la obra, haz que lleguen antes de que entre la cuadrilla.",
        narration: "Para el lunes. Antes de que entre nadie, busca los datos tabulados de cada caja y puntal en la obra. Compara la profundidad clasificada con la profundidad real y el tipo de suelo. Si los datos no están en la obra, haz que lleguen antes de que entre la cuadrilla." }
    ]}
  ],

  kc: { title: "Repaso de conocimientos: sistemas de protección", questions: [
    { id: "m6-kc1", question: "¿Cuándo se requiere un sistema de protección?", options: [
      { text: "5 pies o más, salvo que sea totalmente roca estable, y a menos de 5 pies cuando la persona competente ve señales de un posible derrumbe", correct: true, fb: "Correcto. Esas son las dos únicas excepciones." },
      { text: "Solo a partir de 6 pies", correct: false, fb: "Seis pies es el límite para protección contra caídas. La protección contra derrumbes empieza a los 5 pies." },
      { text: "Solo cuando el suelo es tipo C", correct: false, fb: "Todo tipo de suelo necesita protección a los 5 pies. Solo la roca estable está exenta." }],
      explain: "1926.652(a)(1): se requiere protección, excepto totalmente en roca estable, o a menos de 5 pies sin señales de un posible derrumbe.", cite: "1926.652(a)(1)" },
    { id: "m6-kc2", question: "Suelo tipo C, 8 pies de profundidad, fondo de 4 pies, con el talud máximo que permite el Apéndice B. ¿Qué tan ancho queda arriba?", options: [
      { text: "28 pies", correct: true, fb: "8 × 1½ = 12 pies por lado; 4 + 12 + 12 = 28 pies." },
      { text: "16 pies", correct: false, fb: "Eso es solo un lado." },
      { text: "20 pies", correct: false, fb: "Eso es 1 : 1, tipo B." }],
      explain: "Retroceso = profundidad × proporción; ancho arriba = ancho del fondo + 2 × retroceso. Talud máximo del tipo C: 1½ : 1.", cite: "App. B, Table B-1" },
    { id: "m6-kc3", question: "Tu caja de zanja está clasificada para 10 pies en tipo C. La zanja tiene 11 pies. ¿Puede trabajar la cuadrilla dentro de ella?", options: [
      { text: "No. El escudo tiene que estar clasificado para la profundidad total antes de que alguien excave debajo de él.", correct: true, fb: "Correcto. Los 2 pies permitidos debajo de un escudo solo aplican si está clasificado para la profundidad total de la zanja." },
      { text: "Sí. Siempre puedes excavar 2 pies debajo de un escudo.", correct: false, fb: "Solo si el escudo está diseñado para la profundidad total y no se pierde suelo por detrás o por debajo." },
      { text: "Sí, mientras se queden en medio de la caja", correct: false, fb: "La posición no arregla un escudo con clasificación insuficiente." }],
      explain: "1926.652(g)(2): hasta 2 pies debajo del escudo solo si está diseñado para resistir las fuerzas de la profundidad total de la zanja.", cite: "1926.652(g)(2)" },
    { id: "m6-kc4", question: "¿Quién diseña el sistema de protección para una excavación de 24 pies de profundidad?", options: [
      { text: "Un ingeniero profesional registrado", correct: true, fb: "Correcto. A más de 20 pies, los Apéndices B, C y D no aplican." },
      { text: "La persona competente, con el Apéndice B", correct: false, fb: "El Apéndice B cubre 20 pies o menos." },
      { text: "El operador de la excavadora, por experiencia", correct: false, fb: "La experiencia no reemplaza el diseño escrito de un ingeniero." }],
      explain: "Los Apéndices B, C y D cubren excavaciones de 20 pies o menos; Apéndice F: las excavaciones más hondas las tiene que diseñar un ingeniero profesional registrado.", cite: "1926.652(b)(4), (c)(4); App. B, F" },
    { id: "m6-kc5", question: "Se van a instalar puntales hidráulicos de aluminio. ¿Con base en qué los instalas?", options: [
      { text: "Los datos tabulados del fabricante, y el Apéndice D solo si esos datos no se pueden usar", correct: true, fb: "Correcto. Primero los datos del fabricante." },
      { text: "Las tablas de madera del Apéndice C", correct: false, fb: "El Apéndice C es para madera." },
      { text: "El espaciado que funcionó en la última obra", correct: false, fb: "El espaciado sale de los datos para esta profundidad y este suelo." }],
      explain: "1926.652(c)(1)–(2): puntales hidráulicos de aluminio según los datos tabulados del fabricante; el Apéndice D cuando esos datos no se pueden usar.", cite: "1926.652(c)(2); App. D" }
  ]}
});
