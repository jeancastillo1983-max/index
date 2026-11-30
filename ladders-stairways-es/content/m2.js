/* ==========================================================================
   Module 2 — Auditar escaleras fijas (15 min) · Nivel persona competente (v2)
   Spanish edition of ladders-stairways/content/m2.js. Same ids, structure and answer keys.
   The learner is the competent person: audits Stair 2, then opens it, corrects it first, or closes it now.
   Voice: Tasha (newly designated CP), first person, peer to peer ("tú").
   Facts: docs/ladders-stairways/BUILD-SPEC.md §7 (1926.1051, 1926.1052, 1926.32(f)).
   ========================================================================== */
COURSE.addModule({
  id: "m2", num: 2, title: "Auditar escaleras fijas", minutes: 15,
  build: "Storyline + Rise",
  tagline: "Una escalera está abierta porque tú lo dijiste. Audítala como si tu nombre estuviera en ella.",
  hero: "img_m2_hero",
  objectives: [
    "Auditar una escalera fija temporal o permanente según 1926.1052: bandejas rellenas o con escalones sólidos, pasamanos y baranda de escalera con 4 o más peraltes o más de 30 pulgadas, alturas de las barandas, barandales en los descansos, plataformas en las puertas, escalones libres y secos.",
    "Decidir cuándo auditar: antes de que una escalera se use por primera vez, después de cualquier cambio y en tus recorridos de siempre mientras sea temporal.",
    "Tomar la decisión en cada escalera (abrirla, arreglarla primero o cerrarla ya) y sostenerla ante la presión del programa de un subcontratista o del superintendente."
  ],
  citations: ["1926.32(f)", "1926.1050(b)", "1926.1051(a)(1)", "1926.1051(a)(3)", "1926.1051(b)", "1926.1052(a)(1)", "1926.1052(a)(4)–(7)", "1926.1052(b)(1)–(3)", "1926.1052(c)(1)", "1926.1052(c)(3)–(7)", "1926.1052(c)(11)–(12)"],
  jobAids: [{ title: "Lista de verificación para auditar escaleras fijas", file: "jobaids/stair-ladder-walk-checklist.html", pdf: "jobaids/pdf/stair-ladder-walk-checklist.pdf",
              desc: "La auditoría de escaleras fijas de la persona competente: bandejas, barandas, alturas, descansos, puertas, escalones libres, tu decisión en cada escalera y un registro de acciones correctivas." }],

  lessons: [
    /* ------------------------------------------------------------------ */
    { id: "m2-l1", title: "Primero decide: la Escalera 2 a las 6:40", minutes: 5, blocks: [
      { type: "hero", kicker: "Módulo 2 · Auditar escaleras fijas", title: "Ábrela, arréglala o ciérrala",
        text: "La Escalera 2 son bandejas de acero todavía sin concreto. La cuadrilla de Nate la quiere hoy. La decisión es tuya, y tu nombre está en ella.",
        media: "img_m2_hero",
        narration: "Módulo dos. La Escalera 2 son bandejas de acero que todavía no tienen concreto. La cuadrilla de Nate la quiere esta mañana. La decisión es mía como persona competente, y hoy es tuya.",
        sb: { visual: "Ilustración a sangre completa de la Escalera 2: escalera de bandejas de acero, descanso intermedio, puerta del nivel 3.", search: "construction stairway steel stairs building interior", build: "Bloque banner de Rise con imagen superpuesta." } },

      { type: "scenario", id: "m2-sc-nate-stair", title: "Nate quiere la Escalera 2",
        intro: "Tú eres yo, Tasha, la persona competente en Riverside. Son las 6:40. La cuadrilla de tablaroca de Nate está formada al pie de la Escalera 2 con postes.",
        start: "n1",
        nodes: {
          n1: { speaker: "nate",
            text: "\"La Escalera 1 queda hasta el otro lado del núcleo. Doce muchachos, cincuenta vueltas cada uno. Nos vamos por la 2.\" Miras hacia arriba: bandejas vacías y ninguna baranda en el lado derecho del primer tramo. ¿Qué decides?",
            choices: [
              { text: "Cierro la Escalera 2 ya. Barricada, mando a la cuadrilla a la Escalera 1, y se ponen escalones y la baranda antes de reabrirla.", next: "n2", tone: "good", fb: "Esa es la decisión. Las bandejas vacías y un lado abierto son peligros existentes que tienes autoridad para corregir en el momento. Primero cierras, luego arreglas.", cite: "1926.32(f); 1926.1052(b)(1)" },
              { text: "Los dejo usarla si suben despacio y con una mano en la baranda izquierda.", next: "n2b", tone: "bad", fb: "Acabas de aprobar el paso sobre bandejas sin rellenar con un lado abierto. Ir despacio no rellena una bandeja, y los postes les ocupan las manos." },
              { text: "Le digo a Nate que es su cuadrilla y su decisión. Lo menciono en la reunión de arranque.", next: "n2b", tone: "bad", fb: "En esta obra, aprobar la escalera te toca a ti. Pasársela al capataz del subcontratista no es usar la autoridad que te dieron." }
            ] },
          n2: { speaker: "marco",
            text: "Marco por el radio: \"Me dijeron que cerraste la 2. La inspección de tablaroca es el jueves. ¿Cuánto tiempo?\"",
            choices: [
              { text: "\"Cuarenta minutos. Una hoja de triplay para escalones, se vuelve a poner la baranda, la recorro y la reabro. La Escalera 1 está abierta ya.\"", next: "end_good", tone: "good", fb: "Dale al superintendente la solución y el tiempo, no solo el no. Eso es lo que sostiene una parada.", cite: "1926.1052(b)(1), (b)(3); 1926.1052(c)(1)" },
              { text: "\"Está bien, la reabro en el receso y la arreglamos después de la inspección.\"", next: "end_ok", tone: "ok", fb: "La aguantaste una hora y luego la devolviste sin arreglar nada. Las bandejas siguen igual de vacías en el receso." }
            ] },
          n2b: { speaker: "dee",
            text: "Diez minutos después Dee va a medio camino con un manojo. Su bota se atora en el borde de una bandeja, los postes se resbalan y busca una baranda que no está en el lado derecho. Alcanza la izquierda.",
            choices: [
              { text: "Cierro la escalera ya y luego arreglo las bandejas y la baranda antes de que suba alguien más.", next: "end_ok", tone: "ok", fb: "La solución correcta, con un casi accidente de retraso. La auditoría debió cerrarla a las 6:40.", cite: "1926.1052(b)(1)" },
              { text: "Le ayudo a volver a acomodar los postes y dejo que la cuadrilla siga.", next: "end_bad", tone: "bad", fb: "No cambió nada. El siguiente que suba tiene las mismas bandejas y el mismo lado abierto." }
            ] },
          end_good: { end: true, outcome: "good", title: "Cerrada, arreglada y reabierta a las 7:20",
            text: "Escalones de triplay cortados a la medida de las bandejas, la baranda de vuelta, una prueba de empujón arriba. La recorres y quitas la barricada. Nate perdió cuarenta minutos, no a una persona. Marco tiene su respuesta por escrito.", cite: "1926.1052(b)(1); 1926.1052(c)(1)" },
          end_ok: { end: true, outcome: "ok", title: "Arreglada, pero tarde",
            text: "Al final la escalera se arregla. Pero una decisión que tomaste, o que no tomaste, dejó a la gente sobre bandejas vacías con un lado abierto más tiempo del que tomaba arreglarlo." },
          end_bad: { end: true, outcome: "bad", title: "La aprobaste al irte",
            text: "Bandejas vacías, un lado abierto y una cuadrilla completa cargando postes. Si lo ves y lo dejas seguir, lo aprobaste. Regresa y ciérrala." }
        },
        narration: "Tú eres yo, Tasha, la persona competente en Riverside. Son las seis cuarenta. La cuadrilla de Nate está formada en la Escalera 2 con postes. Toma la decisión.",
        sb: { visual: "Escenario: punto de vista de Tasha al pie de la Escalera 2; Nate (casco amarillo) con su cuadrilla; se ven las bandejas vacías. Marco por el radio en el nodo 2.", search: "construction foreman stairs crew", build: "Ramificación en Storyline: 4 diapositivas de decisión + 3 de resultado. Variable M2_StairCall (good/ok/bad) para el repaso del M4. Capa de retroalimentación por opción con cita." } },

      { type: "callout", variant: "receipt", title: "El comprobante", cite: "1926.32(f); 1926.1052(b)(1)",
        body: "Una persona competente identifica los peligros existentes y previsibles, y tiene autoridad para tomar medidas correctivas inmediatas. Aquí eso significa que nadie camina sobre bandejas sin rellenar hasta que cada una se rellene o se le ponga material sólido hasta su borde superior.",
        narration: "Aquí está el comprobante. Como persona competente, identificas los peligros existentes y previsibles, y tienes autoridad para corregirlos de inmediato. En la Escalera 2, eso significa que nadie camina sobre bandejas sin rellenar hasta que cada una se rellene, o se le ponga material sólido hasta su borde superior." },

      { type: "hotspot", id: "m2-hs-stair", scene: "stair", title: "Audita la Escalera 2",
        intro: "Esta es tu auditoría. Toca todo lo que impide abrir la Escalera 2. Dos cosas parecen estar mal y están bien. Encuentra por lo menos cuatro y luego ordena las tres que corregirías primero.",
        timeLimit: 75, minFind: 4, rank: true,
        hazards: ["pan-unfilled-in-use", "stairrail-missing", "handrail-missing", "landing-edge-open", "door-swing-landing", "stair-materials"],
        narration: "Esta es tu auditoría. Toca todo lo que impide abrir la Escalera 2. Dos cosas parecen estar mal y en realidad están bien. Encuentra por lo menos cuatro y luego ordena las tres que corregirías primero.",
        sb: { visual: "Escena ilustrada assets/art/scene-stair.svg (1600×900); regiones de content/scenes.js 'stair'.", search: "n/a (custom illustration)",
              build: "Storyline: una diapositiva, 6 zonas de peligro (opacidad 0) + 2 distractores (stairrail-good, pan-wood-filled). Variable HazFound. Temporizador suave de 75 s. Estado encontrado + capa de por qué/solución/cita por peligro. Cuando HazFound ≥ 4 o se acaba el tiempo: capa de ordenar (arrastrar los 3 principales), planteada como 'lo que corriges primero'." } },

      { type: "callout", variant: "field-check", title: "Revisión en campo", input: true,
        body: "¿Qué escalera de tu obra se usa antes de estar terminada? ¿Quién aprobó que se usara, y cuándo se revisó por última vez?",
        narration: "¿Qué escalera de tu obra se usa antes de estar terminada? ¿Quién aprobó que se usara, y cuándo la revisó alguien por última vez? Nadie lo ve más que tú." },

      { type: "testout", id: "m2-testout-rails", title: "Probablemente ya sabes esto",
        text: "La siguiente lección es lo que revisas en las barandas, y las alturas. Contesta bien las tres y te la puedes saltar.",
        skips: ["m2-l2"],
        questions: [
          { question: "Estás auditando una escalera temporal de 3 peraltes que sube 24 pulgadas. ¿La puedes abrir sin barandas?", options: [
            { text: "Sí: menos de 4 peraltes y 30 pulgadas o menos", correct: true, fb: "Correcto. El límite es 4 o más peraltes o más de 30 pulgadas, lo que ocurra primero." },
            { text: "No: toda escalera necesita barandas antes de abrirla", correct: false, fb: "No según 1926.1052(c)(1). Por debajo de ambos límites no se exigen barandas, aunque siguen siendo buena idea." },
            { text: "Solo si nadie carga material por ella", correct: false, fb: "Cargar material no cambia el límite: 4 peraltes o más de 30 pulgadas." }] },
          { question: "Mides un pasamanos en el tramo. ¿Qué rango pasa?", options: [
            { text: "De 30 a 37 pulgadas", correct: true, fb: "Correcto, medido desde el escalón en la línea de la nariz." },
            { text: "42 pulgadas, más o menos 3", correct: false, fb: "Eso es un barandal, como el de la orilla de un descanso. Los pasamanos van de 30 a 37." },
            { text: "Por lo menos 24 pulgadas", correct: false, fb: "Muy bajo. De 30 a 37 pulgadas." }] },
          { question: "El lado abierto de un descanso tiene un pasamanos y nada más. ¿Pasa o no pasa?", options: [
            { text: "No pasa: las orillas de los descansos necesitan sistema de barandal", correct: true, fb: "Correcto. Los descansos llevan barandal, construido según la Subparte M." },
            { text: "Pasa: un pasamanos basta en un descanso", correct: false, fb: "El pasamanos es para el tramo. La orilla del descanso necesita barandal." },
            { text: "Pasa, si el descanso está a menos de 12 pies de altura", correct: false, fb: "No hay excepción de altura para las orillas de los descansos según 1926.1052(c)(12)." }] }
        ],
        narration: "La siguiente lección es lo que revisas en las barandas, y las alturas. Contesta bien las tres y te la puedes saltar.",
        sb: { build: "Cuestionario de 3 preguntas en Storyline; si aprueba, Skip_M2L2 = True y se marca la lección como completa; si no, continúa a la lección 2." } },

      { type: "continue", label: "Continuar a la lección 2" }
    ] },

    /* ------------------------------------------------------------------ */
    { id: "m2-l2", title: "Lo que revisas: barandas, descansos, puertas", minutes: 5, blocks: [
      { type: "text", heading: "Cuatro peraltes o 30 pulgadas. Lo que llegue primero.",
        body: ["Con 4 o más peraltes, o más de 30 pulgadas de altura, una escalera no pasa tu auditoría sin por lo menos un <b>pasamanos</b> y una <b>baranda de escalera</b> en cada lado abierto.",
               "El pasamanos es para la mano. La baranda de escalera evita que un cuerpo se vaya por el lado. Una sola baranda puede hacer las dos cosas si mide de 36 a 37 pulgadas. <cite>1926.1052(c)(1), (c)(7)</cite>"],
        narration: "Cuatro peraltes, o más de treinta pulgadas de altura, lo que llegue primero. A partir de ahí, la escalera no pasa tu auditoría sin por lo menos un pasamanos y una baranda de escalera en cada lado abierto. El pasamanos es para la mano. La baranda de escalera evita que un cuerpo se vaya por el lado. Una sola baranda puede hacer los dos trabajos si queda a treinta y seis o treinta y siete pulgadas." },

      { type: "match", id: "m2-match-rails", title: "Los números de tu auditoría",
        src: "assets/art/m2-stair-rails.svg",
        alt: "Vista lateral de un tramo de escalera y un descanso: un pasamanos del lado de la pared, una baranda de escalera con riel intermedio del lado abierto, un barandal en la orilla del descanso, una línea punteada de la nariz a lo largo de las orillas de los escalones y una llave que muestra la altura total.",
        targets: [
          { id: "t-handrail", x: 30, y: 50 },
          { id: "t-stairrail", x: 55, y: 32 },
          { id: "t-midrail", x: 55, y: 50 },
          { id: "t-landing", x: 86, y: 18 },
          { id: "t-nosing", x: 42, y: 72 },
          { id: "t-rise", x: 12, y: 62 }
        ],
        tags: [
          { text: "30–37 pulg.", target: "t-handrail", fb: "Altura del pasamanos: de 30 a 37 pulgadas desde el escalón. <cite>1926.1052(c)(6)</cite>" },
          { text: "36 pulg. mín.", target: "t-stairrail", fb: "Barandas de escalera instaladas después de 1991: por lo menos 36 pulgadas. Si también sirve de pasamanos, de 36 a 37. <cite>1926.1052(c)(3), (c)(7)</cite>" },
          { text: "A media altura, aberturas ≤ 19 pulg.", target: "t-midrail", fb: "Riel intermedio, malla, rejilla o balaustres entre el riel superior y los escalones. Ninguna abertura de más de 19 pulgadas. <cite>1926.1052(c)(4)</cite>" },
          { text: "Barandal de 42 pulg. ± 3", target: "t-landing", fb: "Las orillas abiertas de los descansos llevan sistema de barandal según la Subparte M: 42 pulgadas, más o menos 3. <cite>1926.1052(c)(12)</cite>" },
          { text: "Mide desde aquí", target: "t-nosing", fb: "Las alturas de las barandas se miden desde la superficie del escalón, en línea con la cara del peralte, en la orilla delantera del escalón. <cite>1926.1052(c)(6)</cite>" },
          { text: "4+ peraltes o > 30 pulg. → barandas", target: "t-rise", fb: "Ese es el límite para pasamanos más baranda de escalera en cada lado abierto. <cite>1926.1052(c)(1)</cite>" }
        ],
        narration: "Arrastra cada número a la parte de la escalera donde lo revisarías. Mide como lo hace un inspector: desde la orilla delantera del escalón.",
        sb: { visual: "assets/art/m2-stair-rails.svg, vista lateral estilo plano (sin números en la imagen).", search: "n/a (custom diagram)", build: "Arrastrar y soltar en Storyline: 6 etiquetas, 6 zonas de destino invisibles en las posiciones en % indicadas. Ajustar al centro, una etiqueta por zona, Enviar, capa de retroalimentación por etiqueta con cita." } },

      { type: "callout", variant: "tip", title: "Tu auditoría: el empujón y el espacio",
        body: "Empuja hacia abajo y hacia afuera el riel superior cerca de arriba del tramo: tiene que aguantar 200 libras. Luego revisa que un pasamanos temporal tenga por lo menos 3 pulgadas de espacio a la pared para que quepa la mano.",
        cite: "1926.1052(c)(5); 1926.1052(c)(11)",
        narration: "Dos revisiones de diez segundos. Empuja hacia abajo y hacia afuera el riel superior cerca de arriba del tramo. Tiene que aguantar doscientas libras sin fallar. Luego asegúrate de que un pasamanos temporal tenga por lo menos tres pulgadas de espacio a la pared, para que la mano de verdad quepa alrededor." },

      { type: "cards", title: "Mito o verdad de campo: la auditoría", mode: "myth",
        cards: [
          { front: "La cinta de precaución en el lado abierto está bien mientras la baranda está quitada por una entrega.", back: "La cinta es una advertencia, no una baranda de escalera. Cierra la escalera o vuelve a poner la baranda en cuanto pase la entrega.", verdict: "myth", cite: "1926.1052(c)(1)" },
          { front: "Una puerta que abre sobre el escalón de arriba hace que la escalera no pase tu auditoría hasta que haya una plataforma.", back: "Verdad. Una puerta que abre hacia una escalera necesita una plataforma, y la puerta abierta no puede dejarle menos de 20 pulgadas de ancho útil.", verdict: "truth", cite: "1926.1052(a)(4)" },
          { front: "Una escalera de caracol firme está bien como acceso temporal.", back: "Las escaleras de caracol solo se permiten cuando van a ser parte permanente del edificio.", verdict: "myth", cite: "1926.1051(a)(1)" },
          { front: "Los manojos de postes en el descanso son problema del oficio, no de la auditoría.", back: "Escalones y descansos libres son parte de la auditoría. El material en una escalera bloquea el punto de acceso y hace que la gente se tropiece. Los lugares resbalosos se corrigen antes de usarla.", verdict: "myth", cite: "1926.1051(a)(3); 1926.1052(a)(7)" }
        ],
        narration: "Mito o verdad de campo. Voltea cada tarjeta.",
        sb: { build: "Cuadrícula de tarjetas de Rise, 4 tarjetas; frente = afirmación, reverso = veredicto + por qué + cita." } },

      { type: "continue" }
    ] },

    /* ------------------------------------------------------------------ */
    { id: "m2-l3", title: "Cuándo auditar, y sostener tu decisión", minutes: 5, blocks: [
      { type: "timeline", title: "Cuándo audita una escalera la persona competente",
        items: [
          { label: "Antes del primer uso", title: "Se instala una escalera temporal", body: "Nadie la usa hasta que la recorras: bandejas rellenas o con escalones, barandas puestas, descansos protegidos, un descanso por lo menos cada 12 pies de altura. <cite>1926.1052(a)(1); 1926.1051(b)</cite>" },
          { label: "En cada recorrido", title: "Mientras sea temporal", body: "Se quitan barandas para las entregas, los escalones se mueven, se amontona material. Revísala en tu recorrido de siempre, cada día que se use." },
          { label: "Después de un cambio", title: "Algo se movió", body: "Una baranda quitada, una puerta colgada, una entrega, un colado programado. Eso es un peligro previsible: revísala otra vez antes de que la use el siguiente turno. <cite>1926.32(f)</cite>" },
          { label: "Entrega", title: "Escalera permanente", body: "Ya terminada y rellena, sigue necesitando sus pasamanos, barandas de escalera y escalones libres y secos hasta que el dueño la reciba." }
        ],
        narration: "¿Cuándo auditas una escalera? Antes de que alguien use una escalera temporal por primera vez. En cada recorrido mientras sea temporal. Después de cualquier cambio, como una baranda quitada para una entrega o un colado que viene. Y una escalera terminada se sigue revisando hasta que el dueño la recibe.",
        sb: { visual: "Línea de tiempo de cuatro pasos con íconos de escalera.", build: "Bloque de línea de tiempo de Rise, 4 elementos." } },

      { type: "dialogue", title: "Sostener la decisión",
        lines: [
          { speaker: "nate", text: "El concreto entra la semana que viene. Mis muchachos han usado esas bandejas desde el martes. Nadie se ha lastimado." },
          { speaker: "tasha", text: "Nadie se ha lastimado todavía. Con una hoja de triplay tienes escalones a las 7:20. Mientras, es la Escalera 1." },
          { speaker: "ray", text: "¿Vas a parar a doce muchachos cuarenta minutos?" },
          { speaker: "tasha", text: "Estoy parando una escalera. Los muchachos pueden darle la vuelta. Si la dejo seguir, la aprobé." }
        ],
        narration: "El concreto entra la semana que viene. Mis muchachos han usado esas bandejas desde el martes. Nadie se ha lastimado. Nadie se ha lastimado todavía. Con una hoja de triplay tienes escalones a las siete veinte. Mientras, es la Escalera 1. ¿Vas a parar a doce muchachos cuarenta minutos? Estoy parando una escalera. Los muchachos pueden darle la vuelta. Si la dejo seguir, la aprobé.",
        sb: { visual: "Diálogo: Nate (casco amarillo), Tasha y Ray al pie de la Escalera 2.", search: "construction foreman discussion", build: "Diapositiva de diálogo en Storyline, clic para avanzar." } },

      { type: "process", title: "Corregir la Escalera 2 antes del colado",
        steps: [
          { title: "Ciérrala", body: "Barricada abajo y arriba, un letrero, y la gente pasa por la Escalera 1. Avísales a los oficios y al superintendente." },
          { title: "Asegura las bandejas", body: "Los escalones y descansos de bandeja metálica se aseguran en su lugar antes de ponerles cualquier cosa. <cite>1926.1052(a)(5)</cite>" },
          { title: "Pon escalones sólidos", body: "Madera u otro material sólido, de todo el ancho y fondo, por lo menos hasta el borde superior de cada bandeja. <cite>1926.1052(b)(1), (b)(3)</cite>" },
          { title: "Barandas y protección del descanso", body: "Pasamanos y baranda de escalera en cada lado abierto; barandal en las orillas abiertas del descanso. <cite>1926.1052(c)(1), (c)(12)</cite>" },
          { title: "Audítala y luego ábrela", body: "Alturas, la prueba de empujón, salientes, la puerta, escalones libres y secos. Anótalo. Luego quita la barricada." }
        ],
        narration: "Así se corrige. Ciérrala. Asegura las bandejas. Pon escalones sólidos hasta el borde superior de cada bandeja. Pon las barandas y la protección del descanso. Luego audítala, anótalo, y solo entonces ábrela.",
        sb: { visual: "Cinco pasos, uno a la vez, un ícono pequeño por paso.", search: "plywood stair treads construction", build: "Bloque de proceso de Rise, 5 pasos." } },

      { type: "sort", id: "m2-sort-stairs", title: "Tu decisión en cada escalera",
        prompt: "Escaleras de Riverside esta semana. Toca cada una y luego toma la decisión.",
        buckets: [
          { id: "open", label: "Ábrela", hint: "Pasa la auditoría" },
          { id: "fix", label: "Arréglala primero", hint: "Todavía no se usa" },
          { id: "close", label: "Ciérrala ya", hint: "Hay gente en ella" }
        ],
        items: [
          { text: "Escalera 1: permanente, rellena de concreto, pasamanos y baranda de escalera en ambos lados, escalones libres", bucket: "open", fb: "Pasa. Aquí mandas a todos mientras la Escalera 2 está cerrada." },
          { text: "Tramo de abajo de la Escalera 2: bandejas con triplay hasta el borde superior, baranda de escalera con riel intermedio, pasamanos a 34 pulgadas", bucket: "open", fb: "Escalones temporales sólidos, barandas completas, alturas correctas. Ábrela y anótalo." },
          { text: "Tramo de arriba de la Escalera 2: bandejas vacías, dos plomeros en ella ahorita", bucket: "close", fb: "Gente sobre bandejas sin rellenar. Para eso ya y luego pon escalones. 1926.1052(b)(1)." },
          { text: "Andén de carga: escalera nueva de madera de 3 escalones, 24 pulgadas de altura, sin baranda", bucket: "open", fb: "Menos de 4 peraltes y menos de 30 pulgadas: no se exigen barandas. Una baranda sigue siendo buena idea." },
          { text: "Descanso del nivel 3: lado abierto, sin barandal, la escalera todavía no se abre", bucket: "fix", fb: "Todavía no hay nadie. Barandal en la orilla abierta antes de abrirla. 1926.1052(c)(12)." },
          { text: "Pasamanos de la Escalera 2 a 27 pulgadas sobre la línea de la nariz, escalera en uso", bucket: "close", fb: "Muy bajo para agarrarlo cuando hace falta, y la gente la está usando. Ciérrala hasta que el pasamanos quede de 30 a 37 pulgadas. 1926.1052(c)(6)." },
          { text: "Puerta nueva del nivel 2 que abre sobre el escalón de arriba, colgada esta mañana, la escalera todavía no se reabre", bucket: "fix", fb: "Se necesita una plataforma, con 20 pulgadas útiles con la puerta abierta, antes de reabrir. 1926.1052(a)(4)." }
        ],
        narration: "Escaleras de Riverside esta semana. Toca cada una y luego toma la decisión: ábrela, arréglala primero o ciérrala ya.",
        sb: { visual: "Siete tarjetas de texto con íconos de escalera; tres zonas de destino (verde / ámbar / rojo).", build: "Arrastrar y soltar en Storyline, 3 zonas de destino, capa de retroalimentación por elemento, enviar cuando todos estén colocados. Alternativa en Rise: actividad de clasificación." } },

      { type: "callout", variant: "monday", title: "Para el lunes",
        body: "Audita cada escalera de tu obra antes de la reunión de arranque. Toma una decisión en cada una (ábrela, arréglala primero o ciérrala ya) y anótala. Si un subcontratista se resiste, dale la solución y el tiempo.",
        narration: "Esto es para el lunes. Audita cada escalera de tu obra antes de la reunión de arranque. Toma una decisión en cada una, ábrela, arréglala primero o ciérrala ya, y anótala. Si un subcontratista se resiste, dale la solución y el tiempo, no solo el no." },

      { type: "download", title: "Lista de verificación para auditar escaleras fijas",
        desc: "La auditoría de escaleras fijas de la persona competente, tu decisión en cada escalera y un registro de acciones correctivas.",
        file: "jobaids/stair-ladder-walk-checklist.html", pdf: "jobaids/pdf/stair-ladder-walk-checklist.pdf",
        narration: "Imprime esta. Es toda la auditoría en una página, con un espacio para anotar tu decisión y lo que corregiste." },

      { type: "continue" }
    ] }
  ],

  kc: { title: "Repaso de conocimientos: auditar escaleras fijas", questions: [
    { id: "m2-kc1", question: "Tu auditoría encuentra una escalera temporal de 5 peraltes con un lado abierto sin baranda. Todavía nadie la usa. ¿Qué decides?", options: [
      { text: "Arreglarla primero: baranda de escalera en el lado abierto y por lo menos un pasamanos antes de abrirla", correct: true, fb: "Correcto. 4 o más peraltes activan las dos cosas, y todavía no hay nadie expuesto." },
      { text: "Abrirla con cinta de precaución en el lado abierto", correct: false, fb: "La cinta no es una baranda. No pasa tu auditoría." },
      { text: "Abrirla: las barandas solo importan arriba de 6 pies", correct: false, fb: "El límite es 4 peraltes o más de 30 pulgadas, no 6 pies." }],
      explain: "Las escaleras con 4 o más peraltes o que suben más de 30 pulgadas necesitan por lo menos un pasamanos y una baranda de escalera en cada lado desprotegido.", cite: "1926.1052(c)(1)" },
    { id: "m2-kc2", question: "La cuadrilla de Nate ya está subiendo postes por las bandejas vacías de la Escalera 2. Falta una semana para el concreto. ¿Qué haces?", options: [
      { text: "Paro el paso ya y pongo escalones sólidos hasta el borde superior de cada bandeja antes de reabrirla", correct: true, fb: "Correcto. Primero paras, luego corriges. Esa es la autoridad que te da 1926.32(f)." },
      { text: "Los dejo terminar esta carga y luego la cierro", correct: false, fb: "Cada vuelta sobre bandejas vacías es una exposición que puedes parar ya." },
      { text: "Pongo un letrero que diga Úsela bajo su propio riesgo", correct: false, fb: "Un letrero no rellena una bandeja, y no es una corrección." }],
      explain: "Nadie camina sobre escaleras de bandejas hasta que las bandejas se rellenen o se les ponga temporalmente material sólido por lo menos hasta el borde superior. Una persona competente toma medidas correctivas inmediatas.", cite: "1926.1052(b)(1); 1926.32(f)" },
    { id: "m2-kc3", question: "Ayer quitaron una baranda de la Escalera 2 para una entrega y la volvieron a poner anoche. ¿Cuándo la vuelves a auditar?", options: [
      { text: "Antes de que el siguiente turno use la escalera", correct: true, fb: "Correcto. Un cambio en la escalera es un peligro previsible. Revísala antes de que haya gente en ella." },
      { text: "Al final de la semana", correct: false, fb: "Muy tarde. La escalera cambió; revísala antes de que se use." },
      { text: "Solo si alguien reporta un problema", correct: false, fb: "Esperar un reporte no es identificar peligros previsibles." }],
      explain: "Una persona competente identifica los peligros existentes y previsibles. Una baranda quitada y vuelta a poner es un cambio: verifícala antes de que la escalera se vuelva a usar.", cite: "1926.32(f); 1926.1052(c)(5)" },
    { id: "m2-kc4", question: "Mides el pasamanos de un tramo en uso a 39 pulgadas sobre la línea de la nariz. ¿Pasa o no pasa?", options: [
      { text: "No pasa: los pasamanos van de 30 a 37 pulgadas", correct: true, fb: "Correcto. Muy alto está tan mal como muy bajo: no queda donde va la mano." },
      { text: "Pasa: más alto es más seguro", correct: false, fb: "El pasamanos tiene que estar donde está la mano. De 30 a 37 pulgadas." },
      { text: "Pasa: el rango es de 39 a 45 pulgadas", correct: false, fb: "Ese es el rango del barandal. Los pasamanos van de 30 a 37 pulgadas." }],
      explain: "La altura del pasamanos es de 30 a 37 pulgadas desde la superficie del escalón, en línea con la cara del peralte, en la orilla delantera del escalón.", cite: "1926.1052(c)(6)" }
  ] }
});
