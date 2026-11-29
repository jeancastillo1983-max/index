/* ==========================================================================
   Module 3 — Reading the site: where falls happen (45 min)
   Voice: Tasha (newly designated competent person), first person, peer to peer.
   Spanish edition (fall-protection-cp-es).
   ========================================================================== */
COURSE.addModule({
  id: "m3", num: 3, title: "Leer la obra: dónde ocurren las caídas", minutes: 45,
  build: "Storyline",
  tagline: "No puedes arreglar lo que ya dejaste de ver.",
  hero: "img_m3_hero",
  objectives: [
    "Identificar los peligros de caída de 6 pies o más que cubre 1926.501: lados y bordes desprotegidos, bordes de avance, huecos, tragaluces, techos de poca pendiente y empinados, aberturas en la pared y bordes de cimbra y de excavaciones.",
    "Reconocer los peligros previsibles que todavía no existen: los huecos de mañana y los bordes de losa que van cambiando.",
    "Reconocer cuándo aplican otras subpartes (andamios, escaleras, montaje de acero) y cuándo traer ese conjunto de reglas."
  ],
  citations: ["1926.500(a)", "1926.500(b)", "1926.501(b)(1)–(15)", "1926.502(f)", "1926.502(i)", "Subpart L scope", "Subpart R scope (1926.760)", "Subpart X scope"],
  jobAids: [{ title: "Lista de verificación del recorrido diario", file: "jobaids/daily-walk-checklist.html", pdf: "jobaids/pdf/daily-walk-checklist.pdf",
              desc: "Una página, por los dos lados de una tabla con clip. Bordes, huecos, techos, aberturas, qué cambió desde ayer y a quién le avisaste." }],

  lessons: [
    /* ------------------------------------------------------------------ */
    { id: "m3-l1", title: "Decide primero: el recorrido de las 7:40", minutes: 10, blocks: [
      { type: "hero", kicker: "Módulo 3 · Leer la obra", title: "Dónde ocurren las caídas",
        text: "Antes de explicarte nada, recorre la losa conmigo. Tienes los mismos 90 segundos que tuve yo.",
        media: "img_m3_hero",
        narration: "Módulo tres. Antes de explicarte nada, recorre la losa conmigo. Tienes los mismos noventa segundos que tuve yo esta mañana.",
        sb: { visual: "Foto de obra a sangre completa: colado de una losa de concreto, trabajadores con equipo de protección personal.", search: "construction concrete deck pour workers hard hats", build: "Bloque de banner en Rise; no hace falta Storyline." } },

      { type: "quote", speaker: "tasha", mood: "calm",
        text: "El colado empieza a las siete. Marco quiere el recorrido hecho antes de las ocho. Traigo el café en una mano y la tabla en la otra. Igual que tú el lunes.",
        narration: "El colado empieza a las siete. Marco quiere el recorrido hecho antes de las ocho. Traigo el café en una mano y la tabla en la otra. Igual que tú el lunes." },

      { type: "hotspot", id: "m3-hs-deck", scene: "deck", title: "Encuentra el peligro: colado de la losa del Nivel 3",
        intro: "Toca cada peligro de caída que veas. Algunas cosas se ven mal y no lo están. Cuando encuentres cinco, o se acabe el tiempo, ordena los tres que arreglarías primero.",
        timeLimit: 90, minFind: 5, rank: true,
        hazards: ["pump-hose-rail-removed", "ray-outside-rail", "deck-edge-open", "rebar-foot-tieoff", "floor-hole-open", "cover-unmarked", "leading-edge-unprotected"],
        narration: "Toca cada peligro de caída que veas. Algunas cosas se ven mal y no lo están. Cuando encuentres cinco, o se acabe el tiempo, ordena los tres que arreglarías primero.",
        sb: { visual: "Escena ilustrada assets/art/scene-deck.svg (1600×900). Regiones de content/scenes.js 'deck'.", search: "n/a (custom illustration)",
              build: "Storyline: una diapositiva, 7 formas de zona activa (opacidad 0) + 2 zonas señuelo. Variable HazFound (número). Temporizador: texto de cuenta regresiva de 90 s con la variable de tiempo transcurrido; límite flexible, el participante puede seguir. En cada zona activa: estado Found, capa con why/fix/cite. Cuando HazFound ≥ 5 o termine el tiempo: mostrar la capa Rank (arrastrar y soltar los 3 primeros en las casillas). La retroalimentación compara con el orden de gravedad." } },

      { type: "callout", variant: "note", title: "Lo que de verdad pone a prueba el recorrido",
        body: "Nadie pasa por alto a un señor colgado de una viga. Lo que agarra desprevenida a la gente es lo que parece resuelto: postes sin cables, una cubierta que se movió, un amarre a lo que no es. Que parezca protegido no quiere decir que esté protegido.",
        narration: "Nadie pasa por alto a un señor colgado de una viga. Lo que agarra desprevenida a la gente es lo que parece resuelto. Postes sin cables. Una cubierta que se movió. Un amarre a lo que no es. Que parezca protegido no quiere decir que esté protegido." },

      { type: "dialogue", title: "Ray, afuera del barandal",
        lines: [
          { speaker: "tasha", text: "Ray. Vente para adentro del cable." },
          { speaker: "ray", text: "Estoy guiando el paquete. El operador no ve el borde desde la cabina." },
          { speaker: "tasha", text: "Entonces guíalo con el cabo guía desde aquí adentro." },
          { speaker: "ray", text: "Tasha. Ya lo he hecho cien veces." },
          { speaker: "tasha", text: "Ya sé. Eso es lo que me preocupa." }
        ],
        narration: "Ray. Vente para adentro del cable. Estoy guiando el paquete, el operador no ve el borde desde la cabina. Entonces guíalo con el cabo guía desde aquí adentro. Tasha, ya lo he hecho cien veces. Ya sé. Eso es lo que me preocupa.",
        sb: { visual: "Diálogo de personajes: avatares de Tasha y Ray, globos de conversación.", search: "construction foreman older man hard hat; female construction worker hard hat", build: "Diapositiva de diálogo en Storyline, avanzar con clic; o 'Conversation' de Rise mediante el bloque de escenario." } },

      { type: "callout", variant: "receipt", title: "El comprobante", cite: "1926.501(b)(1)",
        body: "Todo lado o borde desprotegido a 6 pies o más sobre un nivel inferior necesita barandal, red de seguridad o un sistema personal de detención de caídas. El barandal de cable de Ray solo cuenta si él está del lado correcto.",
        narration: "Todo lado o borde desprotegido a seis pies o más sobre un nivel inferior necesita barandal, red de seguridad o un sistema personal de detención de caídas. El barandal de cable de Ray solo cuenta si él está del lado correcto." },

      { type: "callout", variant: "field-check", title: "Revisión en campo", input: true,
        body: "En tu última obra, ¿qué fue lo que parecía protegido pero no lo estaba? Anótalo. Nadie lo va a ver más que tú.",
        narration: "En tu última obra, ¿qué fue lo que parecía protegido pero no lo estaba? Anótalo. Nadie lo va a ver más que tú." },

      { type: "testout", id: "m3-testout-defs", title: "Seguramente ya sabes esto",
        text: "La siguiente lección trata del límite de 6 pies y de qué cuenta como hueco o como abertura. Contesta bien las tres y te la puedes saltar.",
        skips: ["m3-l2"],
        questions: [
          { question: "En construcción, la protección contra caídas de la Subparte M empieza a los…", options: [
            { text: "4 pies", correct: false, fb: "4 pies es para la industria general (1910). En construcción son 6." },
            { text: "6 pies", correct: true, fb: "Correcto. 6 pies a un nivel inferior, según 1926.501(b)." },
            { text: "10 pies", correct: false, fb: "10 pies es el límite para andamios de la Subparte L, no de la Subparte M." }] },
          { question: "Según la Subparte M, un “hueco” en un piso o techo es un espacio o vacío de por lo menos…", options: [
            { text: "2 pulgadas en su dimensión más pequeña", correct: true, fb: "Correcto. 2 pulgadas o más, 1926.500(b)." },
            { text: "12 pulgadas de ancho", correct: false, fb: "Mucho más pequeño que eso: 2 pulgadas en su dimensión más pequeña." },
            { text: "Lo bastante grande para que quepa una persona", correct: false, fb: "No. Un espacio de 2 pulgadas ya es un hueco: atora los pies y por ahí se caen las herramientas." }] },
          { question: "Una abertura de ventana en el Nivel 2 tiene un antepecho de 12 pulgadas y una caída de 14 pies hacia afuera. ¿Necesita protección?", options: [
            { text: "Sí: el antepecho está a menos de 39 pulgadas y la caída es de 6 pies o más", correct: true, fb: "Correcto. 1926.501(b)(14), aberturas en la pared." },
            { text: "No: es una abertura en la pared, no un borde", correct: false, fb: "Las aberturas en la pared están cubiertas cuando el borde inferior está a menos de 39 pulgadas y la caída es de 6 pies o más." },
            { text: "Solo si alguien está trabajando en la ventana", correct: false, fb: "Cualquiera que trabaje cerca está expuesto. La abertura necesita protección." }] }
        ],
        narration: "La siguiente lección trata del límite de seis pies y de qué cuenta como hueco o como abertura. Contesta bien las tres y te la puedes saltar.",
        sb: { build: "Cuestionario de 3 preguntas en Storyline; si aprueba, poner la variable Skip_M3L2 = True y marcar la lección como completa en Rise mediante la finalización de Storyline; si no aprueba, continuar a la lección 2." } },

      { type: "continue", label: "Continuar a la lección 2" }
    ]},

    /* ------------------------------------------------------------------ */
    { id: "m3-l2", title: "Qué cuenta: 6 pies, huecos y aberturas", minutes: 8, blocks: [
      { type: "text", heading: "Seis pies. A cualquier nivel inferior.",
        body: ["En construcción, el número es 6 pies. No hasta el suelo. Hasta cualquier nivel inferior: la losa de abajo, un descanso de escalera, el fondo de un foso, un montón de varilla.",
               "Mide desde donde tienes los pies hasta donde caerías. Si son 6 o más, la Subparte M pide barandal, redes o un sistema personal de detención de caídas."],
        narration: "En construcción, el número es seis pies. No hasta el suelo. Hasta cualquier nivel inferior. La losa de abajo, un descanso de escalera, el fondo de un foso, un montón de varilla. Mide desde donde tienes los pies hasta donde caerías." },

      { type: "image", media: "img_hole_cover", size: "wide", caption: "Una cubierta solo cuenta si aguanta el doble de la carga, no se puede deslizar y está marcada “HOLE” o “COVER” (HUECO / CUBIERTA).",
        sb: { visual: "Foto de una cubierta de triplay marcada sobre un hueco en la losa.", search: "construction hole cover plywood marked" } },

      { type: "sort", id: "m3-sort-holes", title: "¿Hueco, abertura en la pared o ninguno?",
        prompt: "Toca cada elemento y luego toca dónde va. Todos están en Riverside ahorita mismo.",
        buckets: [
          { id: "hole", label: "Hueco (piso o techo)", hint: "Espacio de 2 pulg. o más en su dimensión más pequeña" },
          { id: "opening", label: "Abertura en la pared", hint: "30 pulg. de alto y 18 pulg. de ancho o más" },
          { id: "neither", label: "No entra en ninguna definición" }
        ],
        items: [
          { text: "Hueco de ducto de 3 pies × 2 pies en la losa del Nivel 3", bucket: "hole", fb: "Un hueco. Cúbrelo, ponle barandal o PFAS para cualquiera que esté cerca." },
          { text: "Brocal de tragaluz en el techo, con el domo instalado", bucket: "hole", fb: "Los tragaluces son huecos. El domo no es una cubierta." },
          { text: "Puerta del cubo del elevador, Nivel 2, todavía sin puertas", bucket: "opening", fb: "Una abertura en la pared hacia el cubo. Ponle barricada." },
          { text: "Hueco de ventana sin terminar, antepecho de 12 pulgadas, Nivel 2", bucket: "opening", fb: "Abertura en la pared con antepecho a menos de 39 pulgadas sobre una caída de 14 pies. Protégela." },
          { text: "Camisa de 4 pulgadas para una columna de plomería en la losa", bucket: "hole", fb: "2 pulgadas o más es un hueco. Una camisa de 4 pulgadas tuerce tobillos y se traga herramientas." },
          { text: "Salida de conduit de 1 pulgada en la losa", bucket: "neither", fb: "Menos de 2 pulgadas: no es un hueco de la Subparte M. Igual es un peligro de tropiezo, así que márcalo." },
          { text: "Hueco de escalera entre el Nivel 2 y el 3", bucket: "hole", fb: "Es un hueco en el piso hasta que la escalera y los barandales estén terminados." }
        ],
        narration: "Toca cada elemento y luego toca dónde va. Todos están en Riverside ahorita mismo.",
        sb: { visual: "Siete tarjetas de texto con íconos pequeños; tres contenedores de destino.", build: "Arrastrar y soltar en Storyline (libre), arrastrar los elementos a 3 destinos; 'Snap to' activado; capa de retroalimentación por elemento; enviar cuando todos estén colocados. Alternativa en Rise: bloque Sorting activity." } },

      { type: "accordion", title: "Los 15 lugares que nombra 1926.501(b)",
        items: [
          { title: "(1) Lados y bordes desprotegidos", body: "Bordes de losa, bordes de concreto, mezzanines, perímetros de piso. Barandal, red o PFAS." },
          { title: "(2) Bordes de avance", body: "El borde que se mueve conforme construyes: deck, cimbra. Si la protección convencional no es factible, solo con un plan escrito por una persona calificada." },
          { title: "(3) Áreas de montacargas", body: "Por donde sube el material. Si se quita el barandal para recibir cargas, PFAS o una puerta." },
          { title: "(4) Huecos, incluidos los tragaluces", body: "Cubierta, barandal o PFAS. Las cubiertas también evitan que se caigan herramientas por el hueco." },
          { title: "(5) Cimbra y acero de refuerzo", body: "En la cara de la cimbra o de la varilla: PFAS, redes o dispositivos de posicionamiento." },
          { title: "(6)–(8) Rampas, excavaciones, equipo peligroso", body: "Los pasillos a 6 pies de altura llevan barandal. Los bordes de excavación de 6 pies de hondo que no se ven bien llevan barricadas. Sobre equipo peligroso, protección a cualquier altura." },
          { title: "(9)–(13) Albañilería, techado, prefabricados, residencial", body: "Techos de poca pendiente: barandal, red, PFAS o combinaciones con línea de advertencia. Techos empinados: barandal con rodapiés, redes o PFAS." },
          { title: "(14) Aberturas en la pared", body: "Borde inferior a menos de 39 pulg. y 6 pies o más hacia afuera: barandal, red o PFAS." },
          { title: "(15) Todo lo demás", body: "Cualquier superficie para caminar o trabajar a 6 pies o más que no aparezca arriba también está cubierta." }
        ],
        narration: "Estos son los quince lugares que nombra la norma. No tienes que aprendértelos de memoria. Tienes que saber que la lista existe, y que el número quince dice: todo lo demás a seis pies de altura también está cubierto.",
        sb: { visual: "Acordeón de Rise con un ícono pequeño por fila.", build: "Bloque de acordeón de Rise." } },

      { type: "callout", variant: "tip", title: "Dos definiciones que vale la pena traer contigo",
        body: "Hueco: un espacio o vacío de 2 pulgadas o más en su dimensión más pequeña, en un piso, techo u otra superficie para caminar. Abertura: de 30 pulgadas o más de alto y 18 pulgadas o más de ancho, en una pared o muro divisorio.",
        cite: "1926.500(b)",
        narration: "Dos definiciones que vale la pena traer contigo. Un hueco mide dos pulgadas o más en su dimensión más pequeña. Una abertura mide treinta pulgadas de alto y dieciocho de ancho, en una pared." },

      { type: "continue" }
    ]},

    /* ------------------------------------------------------------------ */
    { id: "m3-l3", title: "Dos recorridos más: techo e interior", minutes: 12, blocks: [
      { type: "text", heading: "Otro piso, otros puntos ciegos",
        body: "En el techo, el borde es obvio y los huecos no. Adentro es al revés: los bordes se esconden detrás de las paredes y hay huecos por todos lados. Recorre los dos.",
        narration: "En el techo el borde es obvio y los huecos no. Adentro es al revés. Los bordes se esconden detrás de las paredes y hay huecos por todos lados. Recorre los dos." },

      { type: "hotspot", id: "m3-hs-roof", scene: "roof", title: "Encuentra el peligro: el techo a las 10:15",
        intro: "Techo de poca pendiente de TPO, de 96 pies de ancho. Los techadores están tendiendo membrana. Toca cada peligro de caída. Fíjate en los que se ven bien.",
        timeLimit: 90, minFind: 4, rank: false,
        hazards: ["hoist-gap", "worker-outside-line", "warning-line-close", "skylight-open", "roof-hatch-open", "parapet-low"],
        narration: "Techo de poca pendiente, de noventa y seis pies de ancho. Los techadores están tendiendo membrana. Toca cada peligro de caída. Fíjate en los que se ven bien.",
        sb: { visual: "assets/art/scene-roof.svg; regiones de scenes.js 'roof'.", build: "Diapositiva de zonas activas en Storyline, misma plantilla que la losa. 6 peligros + 2 señuelos (skylight-screened, inside-line-ok). Temporizador flexible de 90 s." } },

      { type: "cards", title: "Mito o verdad de campo: techos", mode: "myth",
        cards: [
          { front: "Un domo de tragaluz te aguanta si te sientas en él.", back: "Los domos están hechos para que no entre la lluvia, no para detener a un hombre de 200 libras que da un paso para atrás. Trata cada tragaluz como un hueco.", verdict: "myth", cite: "1926.501(b)(4)" },
          { front: "Adentro de una línea de advertencia bien puesta, un techador no necesita arnés.", back: "En un techo de poca pendiente, haciendo trabajo de techado, el área adentro de una línea de advertencia a 6 pies o más del borde es el área de trabajo protegida.", verdict: "truth", cite: "1926.501(b)(10)" },
          { front: "Un pretil de 24 pulgadas cuenta como barandal.", back: "La altura del barandal es de 42 pulgadas, más o menos 3. Un pretil de 24 pulgadas es un borde a la altura de la rodilla para tropezarse.", verdict: "myth", cite: "1926.502(b)(1)" }
        ],
        narration: "Mito o verdad de campo. Voltea cada tarjeta.",
        sb: { build: "Cuadrícula de tarjetas de Rise, 3 tarjetas; frente = afirmación, reverso = veredicto + por qué + cita." } },

      { type: "image", media: "img_skylight", size: "inline", caption: "Con malla, con cubierta o con barandal. Son las únicas tres formas en que un tragaluz está protegido." },

      { type: "hotspot", id: "m3-hs-shaft", scene: "shaft", title: "Encuentra el peligro: interior del Nivel 2",
        intro: "Ya empieza la tablaroca en el Nivel 2. Seis oficios, un solo piso. Toca cada peligro de caída. Uno de ellos pertenece a otro conjunto de reglas. Tócalo de todos modos.",
        timeLimit: 75, minFind: 4, rank: false,
        hazards: ["elevator-shaft-open", "stair-caution-tape", "stair-open", "wall-opening-low", "cover-displaced", "bucket-ladder"],
        narration: "Ya empieza la tablaroca en el Nivel 2. Seis oficios, un solo piso. Toca cada peligro de caída. Uno de ellos pertenece a otro conjunto de reglas. Tócalo de todos modos.",
        sb: { visual: "assets/art/scene-shaft.svg; regiones de scenes.js 'shaft'.", build: "Diapositiva de zonas activas en Storyline; 6 peligros + 2 señuelos (stair-rail-good, cover-secured); temporizador flexible de 75 s." } },

      { type: "quote", speaker: "dee", mood: "worried",
        text: "Nadie me dijo que la cinta quería decir “no pases”. Yo pensé que quería decir “pintura fresca”. Iba cargando postes. De todos modos no me veía los pies.",
        narration: "Nadie me dijo que la cinta quería decir no pases. Yo pensé que quería decir pintura fresca. Iba cargando postes. De todos modos no me veía los pies." },

      { type: "callout", variant: "warning", title: "La cinta de precaución es un aviso, no un barandal",
        body: "La cinta le avisa a la gente que ahí hay algo. No va a detener a alguien que va caminando de espaldas, cargando algo o que es nuevo en la obra. Si es un hueco o un borde a 6 pies de altura, lleva barandal, cubierta o PFAS.",
        cite: "1926.502(b)(3)",
        narration: "La cinta de precaución es un aviso, no un barandal. No va a detener a alguien que va de espaldas, cargando algo o que es nuevo en la obra." },

      { type: "callout", variant: "field-check", title: "Revisión en campo", input: true,
        body: "¿Cuál es el peligro de tu obra junto al que todos pasan todos los días? Anótalo. El lunes lo vas a ver con otros ojos.",
        narration: "¿Cuál es el peligro de tu obra junto al que todos pasan todos los días? Anótalo." },

      { type: "continue" }
    ]},

    /* ------------------------------------------------------------------ */
    { id: "m3-l4", title: "Lo previsible: la obra de mañana", minutes: 8, blocks: [
      { type: "text", heading: "La palabra que casi todos se saltan",
        body: ["La definición de OSHA de persona competente dice que identificas peligros existentes <em>y previsibles</em>. Existente es hoy. Previsible es lo que el trabajo está a punto de crear.",
               "Las losas avanzan. Se descimbra. Las entregas necesitan quitar el barandal. Si solo recorres lo que ya está ahí, siempre vas a ir un día atrás."],
        cite: "1926.32(f)",
        narration: "La definición de OSHA de persona competente dice que identificas peligros existentes y previsibles. Existente es hoy. Previsible es lo que el trabajo está a punto de crear. Si solo recorres lo que ya está ahí, siempre vas a ir un día atrás." },

      { type: "callout", variant: "receipt", cite: "1926.32(f)", title: "El comprobante",
        body: "Una persona competente puede identificar peligros existentes y previsibles, y tiene la autoridad para tomar medidas correctivas rápidas para eliminarlos.",
        narration: "Una persona competente puede identificar peligros existentes y previsibles, y tiene la autoridad para corregirlos." },

      { type: "mcq", id: "m3-predict-deck", multi: true,
        question: "Esta noche: el colado termina a las 2 p. m., la cuadrilla de deck avanza una crujía, los plomeros empiezan a poner camisas y una grúa baja paquetes de deck a las 7 a. m. ¿Qué exposiciones debes esperar mañana en la losa del Nivel 3? Selecciona todas las que apliquen.",
        options: [
          { text: "El hueco que dejó la manguera de la bomba en el barandal sigue abierto", correct: true, fb: "Seguramente. La cuadrilla que lo abrió ya se fue. Ahora nadie se hace cargo." },
          { text: "Un nuevo borde de avance una crujía más afuera", correct: true, fb: "Sí. El plan de ayer cubría el borde de ayer." },
          { text: "Huecos nuevos donde quitan las cimbras de hueco", correct: true, fb: "Sí. Cada cimbra de hueco que se quita es un hueco nuevo hasta que se cubre." },
          { text: "Cables desenganchados en la zona de desembarque para la entrega", correct: true, fb: "Sí. Alguien va a abrir el borde para bajar esos paquetes." },
          { text: "Ninguna exposición nueva: el colado ya terminó", correct: false, fb: "Justo cuando termina el colado es cuando entran todos los oficios." }
        ],
        explain: "Cada una de esas se puede prever con el programa de esta noche. Ese es el trabajo: leer el programa como un mapa de peligros.",
        cite: "1926.32(f)",
        narration: "Lee el programa de esta noche como un mapa de peligros. ¿Qué exposiciones debes esperar mañana?",
        sb: { build: "Pregunta de respuesta múltiple en Storyline, un solo intento, retroalimentación por opción; alternativa en Rise: repaso de conocimientos de respuesta múltiple." } },

      { type: "hotspot", id: "m3-hs-deck-tomorrow", scene: "deck-tomorrow", title: "Comprueba tu predicción: a la mañana siguiente",
        intro: "La misma losa, 6:45 de la mañana siguiente. Toca lo que cambió durante la noche. Esta vez no hay tiempo límite.",
        minFind: 4, rank: false,
        hazards: ["dt-rail-not-replaced", "dt-landing-zone-open", "dt-new-leading-edge", "dt-blockout-stripped", "dt-chase-still-open"],
        narration: "La misma losa, seis cuarenta y cinco de la mañana siguiente. Toca lo que cambió durante la noche.",
        sb: { visual: "assets/art/scene-deck-tomorrow.svg", build: "Diapositiva de zonas activas en Storyline, sin temporizador; 5 peligros + 2 señuelos." } },

      { type: "art", src: "assets/art/scene-roof-tomorrow.svg", alt: "El techo de Riverside a la mañana siguiente: techadores trabajando en la esquina noroeste más allá de la línea de advertencia vieja, un tragaluz sin malla para hacer los tapajuntas, una grúa colocando una unidad de techo junto al pretil bajo del lado este y la escotilla cerrada.",
        caption: "El techo, a la mañana siguiente. El techado se movió a la esquina noroeste. La cuadrilla de tapajuntas está en el tragaluz que tenía malla. El subcontratista mecánico está colocando una unidad nueva." },

      { type: "mcq", id: "m3-predict-roof", multi: true,
        question: "Viendo el techo esta mañana, ¿qué exposiciones creó el programa? Selecciona todas las que apliquen.",
        options: [
          { text: "Cuadrilla trabajando más allá de la línea de advertencia vieja", correct: true, fb: "El trabajo se movió. La línea no." },
          { text: "Quitaron la malla del tragaluz para la cuadrilla de tapajuntas", correct: true, fb: "Su trabajo la necesita fuera. Entonces necesitan PFAS o una cubierta temporal." },
          { text: "El del cabo guía asomándose sobre el pretil de 24 pulgadas por la unidad", correct: true, fb: "Todo izaje con grúa cerca de un borde necesita un plan contra caídas." },
          { text: "La escotilla del techo", correct: false, fb: "Hoy está cerrada y con el seguro puesto. Alguien la arregló. Dale las gracias." }
        ],
        explain: "La misma regla que en la losa: lo que cambió desde ayer es donde está la caída de hoy.",
        cite: "1926.501(b)(4); 1926.501(b)(10)",
        narration: "¿Qué exposiciones creó el programa en el techo?" },

      { type: "callout", variant: "tip", title: "Tres preguntas para cada reunión de arranque",
        body: "¿Qué borde se mueve hoy? ¿Qué abertura se va a hacer hoy? ¿Quién necesita quitar el barandal hoy? Hazlas a las 6:30 a. m. y vas a detectar la mayoría de los peligros de mañana antes de que existan.",
        narration: "Tres preguntas para cada reunión de arranque. ¿Qué borde se mueve hoy? ¿Qué abertura se va a hacer hoy? ¿Quién necesita quitar el barandal hoy?" },

      { type: "continue" }
    ]},

    /* ------------------------------------------------------------------ */
    { id: "m3-l5", title: "El recorrido diario y el conjunto de reglas correcto", minutes: 7, blocks: [
      { type: "tabs", title: "Cuando no es la Subparte M",
        items: [
          { title: "Andamios", body: "Los andamios van por la Subparte L. Ahí la protección contra caídas empieza a los 10 pies, y los andamios tienen su propia persona competente. Detéctalo y llama a la persona competente de andamios. Ese es otro curso." },
          { title: "Escaleras", body: "Las escaleras de mano y las escaleras de obra son de la Subparte X. Un trabajador sobre una cubeta o una escalera de tijera igual se puede caer, pero la solución viene de la X: la escalera correcta y pasamanos en escaleras con 4 o más peraltes." },
          { title: "Montaje de acero", body: "El montaje de acero, incluido el deck metálico, va por la Subparte R: protección en general arriba de 15 pies, con reglas especiales para los conectores y para zonas de colocación de deck controladas hasta 30 pies. Pídele su plan al montador." },
          { title: "Todo lo demás", body: "Grúas y torres de izaje, túneles, trabajo en líneas de transmisión eléctrica: otra vez, otras subpartes. Tu trabajo no es saberte todas las reglas. Es notar la exposición y traer el conjunto de reglas correcto." }
        ],
        narration: "No toda exposición a caídas es de la Subparte M. Los andamios son de la Subparte L. Las escaleras son de la Subparte X. El montaje de acero, incluido el deck metálico, es de la Subparte R. Tu trabajo es notar la exposición y traer el conjunto de reglas correcto.",
        sb: { build: "Bloque de pestañas de Rise, 4 pestañas.", search: "scaffold construction; ironworker steel erection" } },

      { type: "image", media: "img_ironworker", size: "inline", caption: "Colocar deck y conectar son montaje de acero. Esas reglas las pone la Subparte R." },

      { type: "checkreview", id: "m3-walk-review", title: "La hoja de recorrido de ayer: ¿qué se pasó por alto?",
        intro: "Esta es la hoja del recorrido diario que llenó Kenny ayer en la tarde, el mismo día que tú recorriste la losa y el techo. Toca las tres líneas donde dio por bueno algo que no estaba bien.",
        columns: ["Elemento", "Ubicación", "Dictamen de Kenny", "Nota"],
        rows: [
          { cells: ["Barandal de cable perimetral", "N3 oeste", "OK", "Todos los postes puestos"], error: { text: "Postes puestos, cables en el piso. La crujía del frente izquierdo estaba completamente abierta. “Postes puestos” no es un barandal.", cite: "1926.502(b)(1)" } },
          { cells: ["Barandal de cable perimetral", "N3 norte / este", "OK", "Con banderolas, tensado"] },
          { cells: ["Huecos en el piso cubiertos", "N3", "OK", "Todos cubiertos"], error: { text: "El hueco de ducto en la malla de varilla no tenía ninguna cubierta, y la cubierta junto a la columna se había resbalado.", cite: "1926.501(b)(4)(i); 1926.502(i)" } },
          { cells: ["Barandal del hueco de escalera", "N3 escalera 2", "OK", "RS, RI, rodapié"] },
          { cells: ["Línea de advertencia", "Techo oeste", "Hay que reponerla", "Muy cerca al frente. Le avisé al capataz de techado a las 2:10 p. m."] },
          { cells: ["Tragaluces protegidos", "Techo", "N/A", "No hay trabajo cerca de los tragaluces"], error: { text: "Un techador iba desenrollando membrana de espaldas justo al lado del tragaluz sin malla. Para el mediodía, “no hay trabajo cerca” ya era falso.", cite: "1926.501(b)(4)(i)" } },
          { cells: ["Escotilla del techo", "Techo", "Abierta", "Reportado al superintendente del contratista general"] },
          { cells: ["Barricada del cubo del elevador", "N2", "OK", "Fija, 42 pulg."] }
        ],
        findCount: 3,
        narration: "Esta es la hoja de recorrido que llenó Kenny ayer en la tarde. Toca las tres líneas donde dio por bueno algo que no estaba bien.",
        sb: { visual: "Gráfico tipo formulario en tabla con clip, con fuente de letra manuscrita para las anotaciones.", build: "Storyline: tabla hecha con formas; cada fila es un botón con estado Selected; Submit revisa las 3 filas con error (variables Row1Sel...); la capa de retroalimentación muestra las 3 con sus razones." } },

      { type: "callout", variant: "note", title: "Lo que Kenny hizo bien",
        body: "Fíjate en la línea de advertencia y en la escotilla: anotó qué estaba mal, a quién le avisó y a qué hora. Ese es el hábito. Una hoja de recorrido que dice “OK” en todo casi siempre quiere decir que nadie revisó.",
        narration: "Fíjate en la línea de advertencia y en la escotilla. Anotó qué estaba mal, a quién le avisó y a qué hora. Ese es el hábito. Una hoja de recorrido que dice OK en todo casi siempre quiere decir que nadie revisó." },

      { type: "video", media: "vid_m3", caption: "Peligros de caída en una obra de edificación (video en inglés).",
        watchFor: "Fíjate en los peligros que parecen resueltos: cubiertas, barandales y amarres que están ahí pero mal puestos.",
        narration: "Fíjate en los peligros que parecen resueltos." },

      { type: "download", title: "Lista de verificación del recorrido diario", file: "jobaids/daily-walk-checklist.html", pdf: "jobaids/pdf/daily-walk-checklist.pdf",
        desc: "Bordes, huecos, techos, aberturas, qué cambió desde ayer y a quién le avisaste. Una página. Lista para la tabla con clip.",
        sb: { build: "Rise: archivo adjunto en un bloque de texto o 'Button' de Rise con enlace al PDF dentro del paquete del LMS." } },

      { type: "callout", variant: "monday", title: "Para el lunes",
        body: "Recorre un área que creas que está bien. Usa la lista de verificación. Anota una cosa que parezca protegida y no lo esté, y arréglala o avísale a alguien que pueda arreglarla, antes de las 9 a. m.",
        narration: "Para el lunes. Recorre un área que creas que está bien. Usa la lista de verificación. Anota una cosa que parezca protegida y no lo esté. Arréglala o avísale a alguien que pueda, antes de las nueve." }
    ]}
  ],

  kc: { title: "Repaso de conocimientos: leer la obra", questions: [
    { id: "m3-kc1", question: "¿Cuál de estos es un “hueco” según la Subparte M?", options: [
      { text: "Un espacio de 3 pulgadas entre láminas de deck", correct: true, fb: "2 pulgadas o más en su dimensión más pequeña es un hueco." },
      { text: "Una camisa de conduit de 1 pulgada", correct: false, fb: "Menos de 2 pulgadas. No es un hueco de la Subparte M." },
      { text: "Un hueco de ventana de 4 pies de ancho con antepecho de 12 pulgadas", correct: false, fb: "Eso es una abertura en la pared, otra definición con su propia regla." }],
      explain: "Hueco: espacio o vacío de 2 pulgadas o más en su dimensión más pequeña, en un piso, techo u otra superficie para caminar o trabajar.", cite: "1926.500(b)" },
    { id: "m3-kc2", question: "Una persona competente es alguien que puede identificar peligros existentes y ______, y tiene autoridad para corregirlos.", options: [
      { text: "previsibles", correct: true, fb: "Correcto. Los peligros de mañana son parte del trabajo." },
      { text: "reportados", correct: false, fb: "No solo los que alguien reportó. Tú los encuentras." },
      { text: "graves", correct: false, fb: "La definición dice previsibles, y abarca todos." }],
      explain: "1926.32(f): peligros existentes y previsibles, más la autoridad para tomar medidas correctivas rápidas.", cite: "1926.32(f)" },
    { id: "m3-kc3", question: "Tu hoja de recorrido diario de ayer dice “cable perimetral OK”. Esta mañana ves en una crujía los postes parados y los cables tirados en la losa. ¿Qué haces primero?", options: [
      { text: "Paras el trabajo en esa crujía hasta que vuelvan a colgar y tensar los cables", correct: true, fb: "Correcto. El papel no protege a nadie. El barandal sí." },
      { text: "Lo anotas en la hoja de hoy y sigues recorriendo", correct: false, fb: "Anotarlo está bien. Dejar a la gente expuesta mientras terminas el recorrido, no." },
      { text: "Les pones cinta de precaución a los postes", correct: false, fb: "La cinta es un aviso, no un barandal." }],
      explain: "Borde abierto a 6 pies o más: barandal, red o PFAS antes de que alguien trabaje ahí.", cite: "1926.501(b)(1)" },
    { id: "m3-kc4", question: "Una cuadrilla está armando un andamio apoyado a lo largo de la pared norte. ¿Qué conjunto de reglas rige su protección contra caídas?", options: [
      { text: "Subparte L (andamios)", correct: true, fb: "Correcto. La Subparte L, con protección a más de 10 pies y su propia persona competente." },
      { text: "Subparte M, igual que la losa", correct: false, fb: "1926.500(a) excluye los andamios de la Subparte M." },
      { text: "Subparte X (escaleras)", correct: false, fb: "La X cubre escaleras de mano y escaleras de obra, no andamios." }],
      explain: "1926.500(a) manda los andamios a la Subparte L, las escaleras de mano y de obra a la Subparte X y el montaje de acero a la Subparte R.", cite: "1926.500(a)(2); 1926.451(g)" }
  ]}
});
