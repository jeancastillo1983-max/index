/* ==========================================================================
   Module 1 — The dust you can't see (15 min · Rise + Storyline)
   Course orientation + why respirable crystalline silica matters, PEL/AL,
   scope, and the competent person's job under 1926.1153(g)(4).
   Voice: Tasha, the designated silica competent person, first person, peer to peer.
   Spanish edition (silica-cp-es).
   ========================================================================== */
COURSE.addModule({
  id: "m1", num: 1, title: "El polvo que no ves", minutes: 15,
  build: "Rise + Storyline",
  tagline: "La nube que ves es lo grueso. El polvo que te hace daño es el que no ves.",
  hero: "img_m1_hero",
  objectives: [
    "Explicar cómo la sílice cristalina respirable daña a los trabajadores (silicosis, cáncer de pulmón, EPOC, enfermedad renal, riesgo de tuberculosis) y por qué no puedes juzgar la exposición a simple vista.",
    "Decir el límite de exposición permisible (50 µg/m³) y el nivel de acción (25 µg/m³) como promedios ponderados en el tiempo de 8 horas, y cuándo aplica la norma.",
    "Describir el papel de la persona competente: inspecciones frecuentes y regulares de las obras, los materiales y el equipo para poner en práctica el plan escrito de control de exposición, con autoridad para tomar medidas correctivas inmediatas."
  ],
  citations: ["29 CFR 1926.1153(a)", "29 CFR 1926.1153(b)", "29 CFR 1926.1153(c)", "29 CFR 1926.1153(d)", "29 CFR 1926.1153(g)(4)", "29 CFR 1926.1153(i)(1)"],
  lessons: [

    /* ------------------------------------------------------------------ */
    { id: "m1-l1", title: "Decide primero: ¿qué hay en el aire a las 7:05?", minutes: 6, blocks: [
      { type: "hero", kicker: "Módulo 1 · El polvo que no ves", title: "¿Qué hay en el aire a las 7:05?",
        text: "Riverside, Nivel 1. El taladro sacanúcleos está trabajando y el piso se ve limpio. Antes de decirte nada, toma una decisión.",
        media: "img_m1_hero",
        narration: "Bienvenido de nuevo a Riverside. Nivel uno, las siete y cinco de la mañana. El taladro sacanúcleos está trabajando y el piso se ve limpio. Antes de decirte nada, quiero que tomes una decisión.",
        sb: { visual: "Foto a sangre completa: corte o perforación de concreto con agua, trabajador con todo su equipo de protección personal.", search: "concrete core drilling water construction worker", build: "Rise: página de portada + bloque de banner con imagen superpuesta." } },

      { type: "quote", speaker: "tasha", mood: "calm",
        text: "Soy Tasha. Líder de cuadrilla y la persona competente en sílice de esta obra. O sea, el plan escrito me toca a mí hacerlo funcionar, todos los días, en el piso.",
        narration: "Soy Tasha. Líder de cuadrilla y la persona competente en sílice de esta obra. O sea, el plan escrito me toca a mí hacerlo funcionar, todos los días, en el piso." },

      { type: "mcq", id: "m1-q-decide",
        question: "El taladro sacanúcleos de Sal está trabajando en húmedo. A 20 pies, Dee está barriendo con una escoba el polvo del esmerilado de ayer. El aire se ve limpio. ¿Alguien está por encima del nivel de acción?",
        options: [
          { text: "No. El aire se ve limpio, así que la exposición es baja.", correct: false, fb: "Esa es la trampa. El polvo que te hace daño es demasiado fino para verlo. Que el aire se vea limpio no prueba nada." },
          { text: "Solo Sal. Él es el que está cortando concreto.", correct: false, fb: "Sal trae agua en la broca, que es su control de la Tabla 1. La escoba en seco de Dee es la pregunta más grande." },
          { text: "No se puede saber a simple vista. Pero barrer en seco es una señal de alerta que yo arreglaría ahorita.", correct: true, fb: "Correcto. El polvo respirable no se ve. Lo que sí ves son las prácticas que lo generan, y barrer en seco es una de ellas." }
        ],
        explain: "La exposición se mide, o se controla siguiendo la Tabla 1. Tus ojos no la pueden medir. Lo que sí puedes hacer es detectar las prácticas que echan polvo al aire, como barrer en seco, y corregirlas.",
        cite: "1926.1153(f)(1)",
        narration: "Te toca decidir. El taladro sacanúcleos de Sal está trabajando en húmedo. A veinte pies, Dee está barriendo con escoba el polvo del esmerilado de ayer. El aire se ve limpio. ¿Alguien está por encima del nivel de acción?",
        sb: { visual: "Ilustración pequeña o foto de una losa que se ve limpia con una escoba; tres botones de respuesta.", search: "worker sweeping concrete floor broom", build: "Storyline: escoger una opción, sin calificación, capa de retroalimentación por opción. Alternativa en Rise: bloque Knowledge Check (opción múltiple)." } },

      { type: "text", heading: "Por qué te pregunté",
        body: ["Casi todos aprendimos a juzgar el polvo por la nube. Si lo veías, hacías algo. Si no lo veías, estabas bien.",
               "La sílice le dio la vuelta a eso. Las partículas que hacen el daño son las que <b>no</b> ves. Por eso controlamos el trabajo, no cómo se ve el aire."],
        narration: "Casi todos aprendimos a juzgar el polvo por la nube. Si lo veías, hacías algo. Si no lo veías, estabas bien. La sílice le da la vuelta a eso. Las partículas que hacen el daño son las que no ves. Por eso controlamos el trabajo, no cómo se ve el aire." },

      { type: "charintro", characters: ["tasha", "ray", "dee", "marco", "safety", "sal", "wes"],
        narration: "Te presento a la cuadrilla. Yo, Tasha, a cargo del plan de sílice. Ray, nuestro capataz, con veintiocho años en el oficio, que ha cortado mucho concreto en seco. Dee, nuestra aprendiz de segundo año, a la que siempre le toca barrer detrás de todos. Marco, nuestro superintendente, que lidia con el dueño y con el calendario. Jordan, nuestro gerente de seguridad, responsable del plan escrito y del programa de respiradores. Sal, el cortador de concreto, muy orgulloso de su sistema de agua. Y Wes, el capataz del subcontratista de pisos, que necesita esa losa esmerilada y seca para ayer.",
        sb: { visual: "Siete tarjetas de personajes con avatares ilustrados, nombre, puesto y una línea cada una.", search: "construction worker portrait hard hat", build: "Rise: cuadrícula de Flashcards o Image & Text x7. Storyline: estados de personaje para cada uno." } },

      { type: "quote", speaker: "ray", mood: "pushback",
        text: "Entre mi viejo y yo llevamos cuarenta años tragando polvo de concreto, y estamos bien los dos. ¿Y ahora hay un plan para barrer?",
        narration: "Entre mi viejo y yo llevamos cuarenta años tragando polvo de concreto, y estamos bien los dos. ¿Y ahora hay un plan para barrer?" },

      { type: "callout", variant: "note", title: "Sigue la historia",
        body: "Ray dice que está bien. Fíjate cuántas veces se detiene en las escaleras. Su historia sigue en los cuatro módulos, y también las oportunidades que alguien tiene para decirle algo.",
        narration: "Ray dice que está bien. Fíjate cuántas veces se detiene en las escaleras a recuperar el aire. Su historia sigue en los cuatro módulos." },

      { type: "coursemap",
        narration: "Este es el mapa. Cuatro módulos cortos y un examen de diez minutos, unos setenta y cinco minutos en total. El curso guarda dónde te quedaste, así que puedes hacer un módulo a la hora de la comida y seguir con el siguiente mañana.",
        sb: { visual: "Calendario del proyecto Riverside: los módulos como fases de la obra.", search: "construction schedule timeline", build: "Rise: bloque Process o Timeline generado a partir de la lista de módulos." } },

      { type: "process", title: "Cómo funciona este curso",
        steps: [
          { title: "Decide primero", body: "Casi todas las lecciones empiezan con una decisión. Algunas las vas a fallar a propósito. El error es lo que hace que se te quede." },
          { title: "Ve la regla detrás", body: "Después de decidir, ves el porqué. Las citas aparecen como comprobantes, no como sermones." },
          { title: "Llévate algo para el lunes", body: "Cada módulo termina con algo para la obra: la tarjeta de la Tabla 1, una lista de verificación para inspecciones, palabras para una conversación difícil." },
          { title: "Demuéstralo en la obra", body: "Quince preguntas de examen, y luego Jordan te ve hacerlo de verdad antes de que te designen." }
        ],
        narration: "Todos los módulos funcionan igual. Primero decides. Luego ves la regla detrás. Te llevas algo que puedas usar el lunes. Y al final lo demuestras en una obra de verdad.",
        sb: { build: "Rise: bloque Process, 4 pasos." } },

      { type: "callout", variant: "warning", title: "El certificado no es la designación",
        body: "Aprobar este curso cubre la parte de conocimientos. Te conviertes en la persona competente cuando tu empleador te designa y te da autoridad para tomar medidas correctivas inmediatas, después de que Jordan firme tu verificación en campo.",
        cite: "1926.1153(b); 1926.1153(g)(4)",
        narration: "Una cosa desde el principio. Aprobar este curso cubre la parte de conocimientos. Te conviertes en la persona competente cuando tu empleador te designa y te da la autoridad para corregir las cosas en el momento, después de que tu gerente de seguridad te apruebe en campo." },

      { type: "testout", id: "m1-testout-basics", title: "Esto probablemente ya lo sabes",
        text: "La siguiente lección explica lo que la sílice le hace al cuerpo. Si ya has sido la persona competente en sílice, contesta bien las tres y sáltala.",
        skips: ["m1-l2"],
        questions: [
          { question: "El límite de exposición permisible de OSHA para la sílice cristalina respirable en la construcción es…", options: [
            { text: "50 µg/m³ como promedio ponderado en el tiempo de 8 horas", correct: true, fb: "Correcto. El nivel de acción es la mitad: 25 µg/m³." },
            { text: "25 µg/m³ como promedio ponderado en el tiempo de 8 horas", correct: false, fb: "25 es el nivel de acción. El PEL es 50." },
            { text: "100 µg/m³ como límite de 15 minutos", correct: false, fb: "No. El PEL es 50 µg/m³ promediado en 8 horas." }] },
          { question: "La persona competente en sílice debe poder identificar peligros existentes y ______, y tener autoridad para tomar medidas correctivas inmediatas.", options: [
            { text: "previsibles", correct: true, fb: "Correcto. El polvo de mañana también es parte del trabajo." },
            { text: "reportados", correct: false, fb: "No solo los que te reportan. Tú sales a buscarlos." },
            { text: "medidos", correct: false, fb: "No necesitas una muestra para ver una sierra cortando en seco. Existentes y previsibles." }] },
          { question: "¿Cuál enfermedad NO es uno de los efectos que tiene que cubrir la capacitación sobre sílice?", options: [
            { text: "Pérdida del oído", correct: true, fb: "Correcto. Eso lo causa el ruido. La sílice ataca los pulmones, el sistema inmunológico y los riñones, y causa cáncer." },
            { text: "Efectos en los riñones", correct: false, fb: "Los efectos en los riñones están en la lista, junto con el cáncer, los efectos en los pulmones y en el sistema inmunológico." },
            { text: "Cáncer de pulmón", correct: false, fb: "El cáncer está en la lista. La sílice es una causa conocida de cáncer de pulmón." }] }
        ],
        narration: "Si ya has sido la persona competente en sílice, contesta estas tres. Si las contestas todas bien, te puedes saltar la siguiente lección.",
        sb: { build: "Storyline: cuestionario de 3 preguntas; con 100 % poner M1_TestOut = true y marcar la lección m1-l2 como completa. Rise: Knowledge Check x3 + botón Continuar con condición (bloque de Storyline)." } },

      { type: "continue", label: "Lo que hace el polvo" }
    ] },

    /* ------------------------------------------------------------------ */
    { id: "m1-l2", title: "Lo que hace el polvo", minutes: 5, blocks: [
      { type: "text", heading: "De dónde viene",
        body: ["El concreto, el block, el ladrillo, el mortero, la piedra y la loseta contienen sílice cristalina. Ahí en la losa, la piedra no hace daño.",
               "Córtala, perfórala, esmerílala, taládrala o cincélala, y generas polvo <b>respirable</b>: partículas tan pequeñas que pasan la nariz y la garganta y se quedan en lo profundo de los pulmones."],
        narration: "El concreto, el block, el ladrillo, el mortero, la piedra y la loseta contienen sílice cristalina. Ahí en la losa, no hace daño. Córtala, perfórala, esmerílala, taládrala o cincélala, y generas polvo respirable. Partículas tan pequeñas que pasan la nariz y la garganta y se quedan en lo profundo de los pulmones." },

      { type: "art", src: "assets/art/m1-dust-size.svg",
        alt: "Comparación de tamaño: un grano de arena de playa junto a una partícula de polvo respirable demasiado pequeña para verla.",
        caption: "OSHA: las partículas respirables son por lo menos 100 veces más pequeñas que la arena común de una playa o de un parque.",
        narration: "Fíjate en la escala. OSHA lo dice así: las partículas respirables son por lo menos cien veces más pequeñas que la arena común de playa. La nube que ves es casi todo lo grueso, que va cayendo. Lo que te hace daño se queda flotando en el aire, y no lo ves.",
        sb: { visual: "Ilustración plana assets/art/m1-dust-size.svg: grano de arena vs partícula respirable (por lo menos 100 veces más pequeña).", search: "sand grain dust particle size comparison", build: "Rise: bloque Image (ancho completo) con pie de foto." } },

      { type: "callout", variant: "tip", title: "El polvo que no ves",
        body: "Un cuarto que se ve limpio después de un corte no quiere decir que el aire esté limpio. Juzga los controles, no la neblina: agua llegando al disco, una cubierta en la herramienta, una aspiradora jalando, nadie barriendo en seco.",
        narration: "Un cuarto que se ve limpio después de un corte no quiere decir que el aire esté limpio. Así que no juzgues la neblina. Juzga los controles. Agua llegando al disco. Una cubierta en la herramienta. Una aspiradora que de verdad esté jalando. Nadie barriendo en seco." },

      { type: "tabs",
        items: [
          { title: "Silicosis", body: ["El polvo deja cicatrices en los pulmones. Cada vez cuesta más respirar, y no se cura. No tiene cura; puede dejarte incapacitado y matarte.", "Normalmente aparece después de 10 años o más. Una exposición fuerte la puede causar en 5 a 10 años, o hasta en meses.", "<b>Lo que haces tú:</b> parar el polvo en la herramienta, en cada corte."] },
          { title: "Cáncer de pulmón", body: ["La sílice causa cáncer de pulmón. Si además fumas, el riesgo se suma.", "<b>Lo que haces tú:</b> controles en cada tarea, y respiradores donde lo diga la Tabla 1."] },
          { title: "EPOC", body: ["Enfermedad pulmonar obstructiva crónica: una tos que no se quita, quedarte sin aire en las escaleras, un problema para respirar que va empeorando.", "<b>Lo que haces tú:</b> toma en serio la tos. Para eso es la vigilancia médica."] },
          { title: "Riñones", body: ["La exposición a la sílice está relacionada con la enfermedad renal. Es la que nadie en la cuadrilla se espera.", "<b>Lo que haces tú:</b> asegúrate de que la capacitación lo cubra. Está en la lista obligatoria."] },
          { title: "Riesgo de TB", body: ["La exposición a la sílice aumenta el riesgo de tuberculosis. Por eso el examen médico incluye una prueba de TB.", "<b>Lo que haces tú:</b> explícale el examen a tu cuadrilla, para que nadie le saque la vuelta."] }
        ],
        narration: "Esto es lo que hace, sin rodeos. La silicosis deja cicatrices en los pulmones, normalmente en diez años o más, más rápido con exposición fuerte, y no tiene cura. La sílice causa cáncer de pulmón. Causa EPOC, la tos que no se quita. Está relacionada con la enfermedad renal. Y aumenta el riesgo de tuberculosis. Abre cada pestaña. Cada una trae algo que tú puedes hacer.",
        sb: { visual: "Cinco pestañas, íconos sencillos (pulmones, riñón, escudo); sin imágenes médicas.", search: "lungs icon simple", build: "Rise: bloque Tabs (5 pestañas), cada una con el efecto en la salud + \"Lo que haces tú\"." } },

      { type: "callout", variant: "receipt", title: "El comprobante", cite: "1926.1153(i)(1)",
        body: "Tu capacitación de comunicación de peligros tiene que cubrir por lo menos el cáncer, los efectos en los pulmones, los efectos en el sistema inmunológico y los efectos en los riñones. Si tu cuadrilla solo oye \"es malo para los pulmones\", la plática está incompleta.",
        narration: "Tu capacitación de comunicación de peligros tiene que cubrir por lo menos cuatro cosas: el cáncer, los efectos en los pulmones, los efectos en el sistema inmunológico y los efectos en los riñones. Si tu cuadrilla solo oye que es malo para los pulmones, la plática no está completa." },

      { type: "stats",
        items: [
          { value: "2.3 millones", label: "de trabajadores en EE. UU. expuestos a la sílice cristalina respirable en el trabajo", source: "OSHA" },
          { value: "2 millones", label: "de ellos son trabajadores de la construcción", source: "Hoja informativa FS-3681 de OSHA" },
          { value: "600,000+", label: "lugares de trabajo donde esos trabajadores de la construcción están expuestos", source: "Hoja informativa FS-3681 de OSHA" }
        ],
        note: "La mayoría de la gente expuesta trabaja donde trabajamos nosotros. Los controles que bajan esos números ya se conocen, son baratos y ya vienen en casi todas nuestras herramientas.",
        narration: "Unos dos punto tres millones de trabajadores están expuestos a la sílice en el trabajo, y unos dos millones de ellos trabajan en la construcción. Esos somos nosotros, en más de seiscientos mil lugares de trabajo. Los controles solo protegen a alguien si alguien en la obra los hace funcionar.",
        sb: { visual: "Tres recuadros de estadísticas, los números van subiendo.", search: "construction concrete dust statistics icons", build: "Rise: bloque Statement o Image & Text de tres columnas; números de las páginas de sílice de OSHA y de la hoja informativa FS-3681." } },

      { type: "quote", speaker: "ray", mood: "worried",
        text: "Es el frío. En esta época del año todo el mundo anda con tos.",
        narration: "Es el frío. En esta época del año todo el mundo anda con tos." },

      { type: "cards", mode: "myth", title: "¿Mito o verdad de campo?",
        cards: [
          { front: "\"Si no veo el polvo, no pasa nada.\"", verdict: "myth",
            back: "Es al revés. Las partículas respirables son las que no ves. Juzga los controles, no la neblina." },
          { front: "\"Afuera, el viento se lo lleva.\"", verdict: "myth",
            back: "El viento mueve el polvo, muchas veces hacia el de al lado. La Tabla 1 igual exige agua o aspiradora afuera, y respirador en algunas tareas.", cite: "1926.1153(c)(1)" },
          { front: "\"Si cortas en húmedo, nunca necesitas respirador.\"", verdict: "myth",
            back: "Depende del renglón. Una sierra portátil con agua en interiores igual necesita APF 10. Revisa la Tabla 1 según la herramienta, el lugar y las horas.", cite: "1926.1153(c)(1) Table 1" },
          { front: "\"La mascarilla contra polvo de la troca es un respirador.\"", verdict: "myth",
            back: "Aquí, un respirador es uno que se usa dentro de un programa de protección respiratoria: evaluación médica, prueba de ajuste, capacitación.", cite: "1926.1153(e); 1910.134" },
          { front: "\"Solo a los que hacen chorro de arena les da silicosis.\"", verdict: "myth",
            back: "Cortar, perforar, esmerilar, cincelar y rejuntar concreto y mampostería generan sílice respirable. Ese es nuestro trabajo de todos los días." },
          { front: "\"Los trabajos cortos no cuentan.\"", verdict: "myth",
            back: "Las tareas cortas se van sumando. Si varias tareas de la Tabla 1 pasan de cuatro horas en un turno, todas pasan a la columna de más de 4 horas.", cite: "1926.1153(c)(3)" },
          { front: "\"Los controles en la herramienta son mejores que un respirador.\"", verdict: "truth",
            back: "El agua, o una cubierta con aspiradora, para el polvo para todos los que están cerca. Un respirador protege a una sola persona, si le queda bien." }
        ],
        narration: "Mito o verdad de campo. Todas estas las has oído en alguna obra. Voltea cada tarjeta.",
        sb: { visual: "Siete tarjetas que se voltean; frente = la frase entre comillas, reverso = sello con el veredicto + el porqué + chip de la cita.", search: "n/a", build: "Rise: cuadrícula de Flashcards (7 tarjetas). Storyline: estados de volteo." } },

      { type: "video", media: "vid_m1",
        caption: "Peligros de la sílice en la construcción (video en inglés).",
        watchFor: "Fíjate qué poquito polvo visible hace falta. Luego fíjate cómo se ven los controles en la herramienta.",
        narration: "Fíjate qué poquito polvo visible hace falta, y cómo se ven los controles directamente en la herramienta.",
        sb: { visual: "Video de YouTube incrustado con imagen de portada y pie de foto.", search: "n/a (web video)", build: "Rise: Multimedia > bloque Embed (YouTube). Alternativa en Storyline: Web Object." } },

      { type: "callout", variant: "field-check", title: "Revisión en campo", input: true,
        body: "¿Quién de tu cuadrilla tose más en las mañanas? ¿En qué tarea estuvo ayer, y era en húmedo, con aspiradora o en seco?",
        narration: "Piensa en tu propia cuadrilla. ¿Quién tose más en las mañanas? ¿Qué estuvo haciendo ayer, y era en húmedo, con aspiradora o en seco? Anótalo. Nadie lo ve más que tú." }
    ] },

    /* ------------------------------------------------------------------ */
    { id: "m1-l3", title: "Tu trabajo como persona competente", minutes: 4, blocks: [
      { type: "mcq", id: "m1-q-scope",
        question: "Dee está mezclando una bolsa chica de mortero para un resane, afuera, unos minutos a la semana. Wes dice: \"La regla de sílice cubre todo lo que tenga concreto\". ¿Tiene razón?",
        options: [
          { text: "Sí. Cualquier tarea con material que contenga sílice está cubierta.", correct: false, fb: "Casi, pero hay una excepción: la exposición que se queda por debajo de 25 µg/m³ en cualquier condición previsible." },
          { text: "No, si la exposición se va a quedar por debajo de 25 µg/m³ en cualquier condición previsible.", correct: true, fb: "Correcto. OSHA menciona mezclar cantidades pequeñas de mortero o concreto como una tarea que se espera que se quede por debajo de esa línea." },
          { text: "No. La regla solo cubre cortar y esmerilar.", correct: false, fb: "Perforar, taladrar, cincelar, barrer y más pueden echar sílice al aire. Lo que cuenta es la exposición, no la herramienta." }
        ],
        explain: "La norma cubre toda la exposición ocupacional a la sílice cristalina respirable en la construcción, excepto cuando la exposición se quede por debajo de 25 µg/m³ como TWA de 8 horas en cualquier condición previsible.",
        cite: "1926.1153(a)",
        narration: "Decide primero. ¿Tiene razón Wes?",
        sb: { build: "Storyline: escoger una opción, sin calificación, capa de retroalimentación por opción. Rise: bloque Knowledge Check." } },

      { type: "table", title: "Dos números que tienes que saber",
        headers: ["", "Nivel", "Qué significa para ti"],
        rows: [
          ["Nivel de acción", "25 µg/m³, TWA de 8 h", "La línea del alcance. Si queda por debajo en cualquier condición previsible, la regla no aplica. En ese nivel o arriba, en la ruta de evaluación empiezan las obligaciones de monitoreo."],
          ["Límite de exposición permisible (PEL)", "50 µg/m³, TWA de 8 h", "Nadie lo pasa, y se mide como si no trajeran respirador."]
        ],
        note: "µg/m³ = microgramos por metro cúbico de aire. Un TWA promedia la exposición durante una jornada de 8 horas.",
        narration: "Dos números. El nivel de acción es veinticinco microgramos por metro cúbico, promediado en ocho horas. El límite de exposición permisible es cincuenta. Y la exposición se cuenta como si el trabajador no trajera respirador. El respirador es el respaldo, no la medida.",
        sb: { build: "Rise: bloque Table." } },

      { type: "tabs",
        items: [
          { title: "Existentes", body: ["Lo que está echando polvo al aire <b>ahorita</b>.", "La escoba en seco de Dee. Una sierra con la manguera del agua doblada. Una aspiradora común (shop vac) en la cubierta de una esmeriladora."] },
          { title: "Previsibles", body: ["Lo que va a echar polvo al aire <b>más tarde hoy o mañana</b>.", "El subcontratista de pisos empieza a esmerilar al mediodía. Los del rejuntado se pasan al muro donde está la toma de aire de la clínica."] },
          { title: "Medidas correctivas inmediatas", body: ["Corrígelo <b>ya</b>, o para la exposición hasta que esté corregido.", "Cambia la escoba por una aspiradora HEPA. Vuelve a conectar el agua. Saca al electricista de donde le llega el polvo."] }
        ],
        narration: "La definición de persona competente tiene tres partes. Puedes detectar los peligros existentes. Puedes detectar los previsibles, el polvo que viene esta tarde. Y tienes la autoridad para corregirlos de inmediato. Abre cada pestaña.",
        sb: { build: "Rise: bloque Tabs (3 pestañas)." } },

      { type: "callout", variant: "receipt", title: "El comprobante", cite: "1926.1153(b); 1926.1153(g)(4)",
        body: "Tu empleador designa a una persona competente para hacer <b>inspecciones frecuentes y regulares de las obras, los materiales y el equipo</b> para poner en práctica el plan escrito de control de exposición. Ese es el trabajo: recorrer, revisar, corregir.",
        narration: "Aquí está el comprobante. Tu empleador designa a una persona competente para hacer inspecciones frecuentes y regulares de las obras, los materiales y el equipo, para poner en práctica el plan escrito de control de exposición. Ese es el trabajo. Recorrer, revisar, corregir." },

      { type: "process", title: "Dos formas de cumplir, un solo plan",
        steps: [
          { title: "Ruta 1: Tabla 1", body: "Busca el renglón de la tarea. Cumple completa y correctamente los controles y el respirador que indica. No hace falta muestreo del aire para esa tarea. <cite>1926.1153(c)</cite>" },
          { title: "Ruta 2: Evaluación de la exposición", body: "¿La tarea no está en la Tabla 1, o los controles no se cumplen completos? Mantén la exposición en el PEL o por debajo, y evalúala con muestreo o datos objetivos. <cite>1926.1153(d)</cite>" },
          { title: "En los dos casos: el plan escrito", body: "Tareas, controles, limpieza y cómo restringes el acceso. Tú eres quien lo hace realidad en la obra. <cite>1926.1153(g)</cite>" }
        ],
        narration: "Hay dos formas de cumplir. La ruta uno es la Tabla uno: busca el renglón de la tarea y cumple completos los controles y el respirador que indica. La ruta dos es una evaluación de la exposición, para tareas que no están en la tabla o cuando los controles no se cumplen completos. En los dos casos hay un plan escrito, y tú eres quien lo hace realidad en la obra. El módulo dos es todo sobre la Tabla uno.",
        sb: { build: "Rise: bloque Process, 3 pasos." } },

      { type: "reflect", id: "m1-gut-dry",
        prompt: "Pregúntate: ¿qué costumbre polvosa hay en tu obra que todos simplemente aceptan?",
        placeholder: "Solo tú ves esto. Sé específico: la tarea, la herramienta, quién.",
        narration: "Pregúntate. Solo tú vas a ver esto. ¿Qué costumbre polvosa hay en tu obra que todos simplemente aceptan? Sé específico.",
        sb: { build: "Entrada de texto en Storyline (variable GutCheck_M1), sin calificación; o Knowledge Check abierto en Rise." } },

      { type: "callout", variant: "monday", title: "Para el lunes",
        body: "Pídele a Jordan, o a quien sea responsable, el plan escrito de control de exposición de tu obra. Busca tu nombre en él, y las tres tareas más polvosas de esta semana. Si falta alguna de las dos cosas, esa es tu primera corrección.",
        narration: "Para el lunes. Pídele a tu gerente de seguridad el plan escrito de control de exposición de la obra. Busca tu nombre en él. Busca las tres tareas más polvosas que tienes esta semana. Si falta cualquiera de las dos cosas, esa es tu primera corrección." }
    ] }
  ],

  kc: { title: "Repaso de conocimientos: el polvo que no ves", questions: [
    { id: "m1-kc1", question: "Justo cuando Sal termina un corte, el cuarto se ve limpio. ¿Qué te dice eso sobre la exposición a la sílice respirable?", options: [
      { text: "Nada. Las partículas respirables son demasiado pequeñas para verlas.", correct: true, fb: "Correcto. Juzga los controles, no la neblina." },
      { text: "La exposición está por debajo del nivel de acción.", correct: false, fb: "Que el aire se vea limpio no es una medición. La parte dañina no se ve." },
      { text: "El polvo ya se asentó, así que se puede barrer en seco.", correct: false, fb: "Barrer en seco lo vuelve a echar al aire. Usa métodos húmedos o una aspiradora HEPA." }],
      explain: "La sílice cristalina respirable es la fracción fina que llega a lo profundo de los pulmones y no se ve. La exposición se controla con controles (Tabla 1) o con una evaluación, nunca a simple vista.",
      cite: "1926.1153(b); 1926.1153(c)" },
    { id: "m1-kc2", question: "¿Cuáles son el nivel de acción y el PEL para la sílice cristalina respirable en la construcción?", options: [
      { text: "Nivel de acción 25 µg/m³; PEL 50 µg/m³; los dos como TWA de 8 horas", correct: true, fb: "Correcto." },
      { text: "Nivel de acción 50 µg/m³; PEL 100 µg/m³; los dos como TWA de 8 horas", correct: false, fb: "Esos son el doble. Son 25 y 50." },
      { text: "Nivel de acción 25 µg/m³; PEL 50 µg/m³; los dos como límites de 15 minutos", correct: false, fb: "Los números están bien, pero el tiempo de promedio no: son promedios ponderados en el tiempo de 8 horas." }],
      explain: "Nivel de acción de 25 µg/m³ y PEL de 50 µg/m³, cada uno como promedio ponderado en el tiempo de 8 horas, medidos como si no se usara respirador.",
      cite: "1926.1153(b); 1926.1153(d)(1)" },
    { id: "m1-kc3", question: "¿Qué describe mejor el trabajo de la persona competente en sílice según la norma?", options: [
      { text: "Inspecciones frecuentes y regulares de las obras, los materiales y el equipo para poner en práctica el plan escrito de control de exposición", correct: true, fb: "Correcto, con autoridad para tomar medidas correctivas inmediatas." },
      { text: "Escribir el programa de protección respiratoria y hacer las pruebas de ajuste", correct: false, fb: "Eso es el programa de respiradores bajo 1910.134. Es bueno saberlo, pero no es el trabajo definido de la persona competente." },
      { text: "Tomar muestras de aire en cada turno", correct: false, fb: "El muestreo es parte de la ruta de evaluación, no la obligación definida de la persona competente." }],
      explain: "El empleador designa a una persona competente para hacer inspecciones frecuentes y regulares de las obras, los materiales y el equipo para poner en práctica el plan escrito de control de exposición.",
      cite: "1926.1153(g)(4)" },
    { id: "m1-kc4", question: "¿Qué lista corresponde a lo que la capacitación de comunicación de peligros sobre sílice tiene que cubrir como mínimo?", options: [
      { text: "Cáncer, efectos en los pulmones, efectos en el sistema inmunológico, efectos en los riñones", correct: true, fb: "Correcto. Los cuatro." },
      { text: "Solo efectos en los pulmones", correct: false, fb: "Los pulmones son lo principal, pero también se exigen el cáncer y los efectos en el sistema inmunológico y en los riñones." },
      { text: "Silicosis, pérdida del oído, irritación de la piel", correct: false, fb: "La pérdida del oído y la irritación de la piel no están en la lista de la sílice." }],
      explain: "El programa de comunicación de peligros tiene que cubrir por lo menos el cáncer, los efectos en los pulmones, los efectos en el sistema inmunológico y los efectos en los riñones.",
      cite: "1926.1153(i)(1)" }
  ] }
});
