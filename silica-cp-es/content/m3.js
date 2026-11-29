/* ==========================================================================
   Module 3 — The written plan and the daily walk (15 min)
   Voice: Tasha (designated silica competent person), first person, peer to peer.
   Facts: docs/silica-cp/BUILD-SPEC.md §7 — housekeeping 1926.1153(f), ECP (g)(1)–(g)(4).
   Spanish edition (silica-cp-es).
   ========================================================================== */
COURSE.addModule({
  id: "m3", num: 3, title: "El plan escrito y el recorrido diario", minutes: 15,
  build: "Storyline + Rise",
  tagline: "Un plan en una carpeta no detiene el polvo. Tu recorrido sí.",
  hero: "img_m3_hero",
  objectives: [
    "Detectar peligros de sílice en un recorrido: corte en seco, controles que no funcionan, barrer en seco, aire comprimido, falta de extracción en interiores y gente parada en el polvo de otros.",
    "Revisar que un plan escrito de control de exposición tenga sus cuatro partes obligatorias, su revisión anual y una persona competente con nombre.",
    "Parar el barrido en seco y la limpieza con aire comprimido con una alternativa que cumpla, y restringir el acceso para que menos gente respire el polvo, incluido el polvo de otros empleadores."
  ],
  citations: ["1926.1153(c)(2)(i)", "1926.1153(f)(1)", "1926.1153(f)(2)", "1926.1153(g)(1)(i)–(iv)", "1926.1153(g)(2)", "1926.1153(g)(3)", "1926.1153(g)(4)"],
  jobAids: [
    { title: "Lista de verificación de inspección diaria de la persona competente", file: "jobaids/cp-inspection-checklist.html", pdf: "jobaids/pdf/cp-inspection-checklist.pdf",
      desc: "Tareas de hoy contra el plan, controles de las herramientas, respiradores, limpieza, acceso y gente alrededor, y lo que arreglaste. Una hoja para la tabla, por los dos lados." },
    { title: "Plantilla del plan escrito de control de exposición", file: "jobaids/exposure-control-plan-template.html", pdf: "jobaids/pdf/exposure-control-plan-template.pdf",
      desc: "Las cuatro secciones obligatorias, la designación de la persona competente, la revisión anual y la disponibilidad, con un ejemplo lleno del proyecto Riverside." }
  ],

  lessons: [
    /* ------------------------------------------------------------------ */
    { id: "m3-l1", title: "Decide primero: encuéntralo en el recorrido", minutes: 6, blocks: [
      { type: "hero", kicker: "Módulo 3 · El plan escrito y el recorrido diario", title: "Recórrelo antes de leerlo",
        text: "Nivel 1, 9:20 a. m. Tres oficios están levantando polvo. Tienes 90 segundos. Encuentra lo que está mal antes de que te diga nada.",
        media: "img_m3_hero",
        narration: "Módulo tres. Nivel uno, nueve y veinte de la mañana. Tres oficios están levantando polvo. Tienes noventa segundos. Encuentra lo que está mal antes de que te diga nada.",
        sb: { visual: "Foto a sangre completa: trabajo de concreto en interiores con control de polvo, todos con su equipo de protección completo.", search: "construction worker concrete dust control indoor", build: "Bloque de banner en Rise." } },

      { type: "hotspot", id: "m3-hs-level1", scene: "level1", title: "Encuentra el peligro: losa del Nivel 1",
        intro: "Toca cada peligro de sílice que veas. Algunas cosas se ven mal y no lo están. Encuentra cinco, o deja que se acabe el tiempo, y luego ordena los tres que arreglarías primero.",
        timeLimit: 90, minFind: 5, rank: true,
        hazards: ["dry-cut-saw", "dry-sweep", "vac-wrong-filter", "bystander-downwind", "compressed-air", "water-off", "no-exhaust"],
        narration: "Toca cada peligro de sílice que veas. Algunas cosas se ven mal y no lo están. Encuentra cinco, o deja que se acabe el tiempo, y luego ordena los tres que arreglarías primero.",
        sb: { visual: "Escena ilustrada assets/art/scene-level1.svg (1600×900). Regiones de content/scenes.js 'level1': 7 peligros, 3 señuelos (taladro sacanúcleos en húmedo, extractor HEPA, respirador puesto).", search: "n/a (custom illustration)",
              build: "Storyline: una diapositiva, 7 formas de zona activa (opacidad 0) + 3 zonas señuelo. Variable M3_HazFound (número). Cuenta regresiva de 90 s (límite flexible). En cada zona activa: estado Found + capa con por qué / arreglo / cita. La capa del señuelo explica por qué está bien. Cuando M3_HazFound ≥ 5 o termine el tiempo: capa Rank (arrastrar los 3 primeros). La retroalimentación compara con la gravedad." } },

      { type: "callout", variant: "note", title: "Lo que de verdad pone a prueba el recorrido",
        body: "Nadie pasa por alto a un señor cortando en seco en una nube blanca. Lo que agarra a la gente es lo que parece resuelto: una aspiradora conectada con el filtro equivocado, una manguera puesta pero sin agua, un electricista que \"no es parte del trabajo\" parado en la nube.",
        narration: "Nadie pasa por alto a un señor cortando en seco en una nube blanca. Lo que agarra a la gente es lo que parece resuelto. Una aspiradora conectada con el filtro equivocado. Una manguera puesta pero sin agua. Un electricista que no es parte del trabajo, parado en la nube de polvo." },

      { type: "dialogue", title: "Dee y la escoba",
        lines: [
          { speaker: "tasha", text: "Dee, espérate. Deja la escoba un segundo." },
          { speaker: "dee", text: "Ray me dijo que limpiara esto antes de que regresen los del piso." },
          { speaker: "ray", text: "Llevo cuarenta años barriendo polvo de concreto, Tasha. Es una escoba." },
          { speaker: "tasha", text: "En seco es un cañón de polvo, y Dee tiene la cara justo encima. Mójalo y barre, o agarra la aspiradora HEPA del carrito de Sal." },
          { speaker: "ray", text: "La aspiradora es más lenta." },
          { speaker: "tasha", text: "¿Más lenta que explicarle por qué anda tosiendo? Aspíralo." }
        ],
        narration: "Dee, espérate. Deja la escoba un segundo. Ray me dijo que limpiara esto antes de que regresen los del piso. Llevo cuarenta años barriendo polvo de concreto, Tasha. Es una escoba. En seco es un cañón de polvo, y Dee tiene la cara justo encima. Mójalo y barre, o agarra la aspiradora HEPA del carrito de Sal. La aspiradora es más lenta. ¿Más lenta que explicarle por qué anda tosiendo? Aspíralo.",
        sb: { visual: "Diálogo de personajes: avatares de Tasha, Dee y Ray, globos de conversación sobre un fondo oscurecido del Nivel 1.", search: "female construction worker sweeping concrete dust", build: "Diapositiva de diálogo en Storyline, avanzar con clic (6 líneas), cada línea con la voz de su personaje." } },

      { type: "callout", variant: "receipt", title: "El comprobante: barrer", cite: "1926.1153(f)(1)",
        body: "Nada de barrer en seco ni cepillar en seco donde pueda aumentar la exposición de alguien a la sílice, a menos que barrer en húmedo, aspirar con HEPA u otro método de poco polvo de verdad no sea factible. En una losa de concreto, casi siempre lo es.",
        narration: "Nada de barrer en seco ni cepillar en seco donde pueda aumentar la exposición de alguien a la sílice, a menos que barrer en húmedo, aspirar con HEPA u otro método de poco polvo de verdad no sea factible. En una losa de concreto, casi siempre lo es." },

      { type: "callout", variant: "receipt", title: "El comprobante: aire comprimido", cite: "1926.1153(f)(2)",
        body: "Nada de limpiar ropa o superficies con aire comprimido donde pueda aumentar la exposición, a menos que un sistema de ventilación capture la nube de polvo que levanta, o no haya otra alternativa factible. Usa la aspiradora HEPA en la ropa, o un trapo húmedo.",
        narration: "Nada de limpiar ropa o superficies con aire comprimido donde pueda aumentar la exposición, a menos que un sistema de ventilación capture la nube de polvo que levanta, o no haya otra alternativa factible. Usa la aspiradora HEPA en la ropa, o un trapo húmedo." },

      { type: "callout", variant: "field-check", title: "Revisión en campo", input: true,
        body: "En tu último trabajo de concreto, ¿cómo se limpiaba el piso al final del día? ¿Quién lo hacía y con qué? Anótalo. Nadie lo ve más que tú.",
        narration: "En tu último trabajo de concreto, ¿cómo se limpiaba el piso al final del día? ¿Quién lo hacía y con qué? Anótalo. Nadie lo ve más que tú." }
    ]},

    /* ------------------------------------------------------------------ */
    { id: "m3-l2", title: "Encuentra lo que le falta al plan", minutes: 5, blocks: [
      { type: "text", heading: "El plan que yo pongo en práctica",
        body: [
          "Jordan escribió el plan de control de exposición de Riverside. Mi trabajo como persona competente es hacerlo realidad en el piso, todos los días.",
          "Eso solo funciona si el plan coincide con el trabajo. Si el plan dice \"agua\" y la cuadrilla de Wes llega con esmeriladoras y una aspiradora, el que está mal es el plan, no el piso."
        ],
        narration: "Jordan escribió el plan de control de exposición de Riverside. Mi trabajo como persona competente es hacerlo realidad en el piso, todos los días. Eso solo funciona si el plan coincide con el trabajo. Si el plan dice agua, y la cuadrilla de Wes llega con esmeriladoras y una aspiradora, el que está mal es el plan, no el piso." },

      { type: "accordion", title: "Lo que tiene que contener el plan escrito",
        items: [
          { title: "1 · Las tareas", body: "Cada tarea del trabajo que implica exposición a sílice: sacar núcleos, cortar con sierra, esmerilar, rejuntado (tuckpointing), perforar para anclas. <cite>1926.1153(g)(1)(i)</cite>" },
          { title: "2 · Controles para cada tarea", body: "Los controles de ingeniería, prácticas de trabajo y respiradores que se usan para limitar la exposición, tarea por tarea. Para las tareas de la Tabla 1, eso es el renglón. <cite>1926.1153(g)(1)(ii)</cite>" },
          { title: "3 · Limpieza", body: "Cómo se limpia el polvo: barrer en húmedo, aspiradoras HEPA, nada de barrer en seco ni de aire comprimido. <cite>1926.1153(g)(1)(iii)</cite>" },
          { title: "4 · Restringir el acceso", body: "Cómo mantienes a la gente fuera del polvo cuando hace falta, para bajar cuántos se exponen y cuánto les toca, incluido el polvo que hacen otros empleadores. <cite>1926.1153(g)(1)(iv)</cite>" },
          { title: "Además: revisión, disponibilidad, una persona competente con nombre", body: "Se revisa su eficacia por lo menos una vez al año y se actualiza cuando haga falta. Disponible a petición de cada trabajador cubierto, sus representantes designados y OSHA/NIOSH. Una persona competente designada que inspecciona para ponerlo en práctica. <cite>1926.1153(g)(2)–(g)(4)</cite>" }
        ],
        narration: "Cuatro partes, como mínimo. Las tareas. Los controles para cada tarea: controles de ingeniería, prácticas de trabajo y respiradores. La limpieza. Y cómo restringes el acceso, incluido el polvo que hacen otros empleadores. Además, una revisión anual, que esté disponible para cada trabajador cubierto, y una persona competente con nombre que inspecciona para que se cumpla." },

      { type: "checkreview", id: "m3-ecp-review", title: "El borrador del plan de Riverside: encuentra lo que falta",
        intro: "Este es el borrador del plan de control de exposición para la fase del Nivel 1. Toca cada renglón que esté mal o al que le falte algo. Son seis.",
        columns: ["Sección", "Lo que dice el borrador"],
        rows: [
          { cells: ["Tareas", "Perforación de núcleos para penetraciones MEP (Sal, subcontratista de corte); corte de juntas en la losa, sierra de empuje (walk-behind saw), en interiores; perforación para anclas con rotomartillos (cuadrilla del contratista general); esmerilado de partes altas de la losa (subcontratista de pisos); rejuntado (tuckpointing), clínica de al lado (cuadrilla de albañiles)"] },
          { cells: ["Controles: perforación de núcleos", "Taladro sacanúcleos montado en base con agua integrada a la superficie de corte. No se requiere respirador."] },
          { cells: ["Controles: corte de juntas", "Sierra de empuje con agua integrada al disco. En interiores: respirador APF 10 por cualquier duración. Ventilador de extracción en la puerta de carga del lado este."] },
          { cells: ["Controles: esmerilado de la losa", "Esmeriladoras manuales con cubierta y colector de polvo, 25 cfm o más por pulgada de disco, filtro del 99 %, limpieza del filtro. Respirador: ninguno."],
            error: { text: "En interiores, una esmeriladora manual con cubierta no necesita respirador por 4 horas o menos, pero sí APF 10 por más de 4. La cuadrilla de Wes esmerila todo el día. El plan tiene que decir APF 10.", cite: "1926.1153(c)(1) Table 1 (xii)" } },
          { cells: ["Controles: perforación para anclas", "Rotomartillos con cubierta y aspiradora común (shop vac). Aspiradora HEPA para limpiar los hoyos."],
            error: { text: "\"Shop vac\" no es una especificación. El colector de polvo tiene que mover el flujo de aire que pide el fabricante de la herramienta, con un filtro del 99 % o más y un mecanismo de limpieza del filtro. Escríbelo, o alguien compra una aspiradora de bolsa.", cite: "1926.1153(c)(1) Table 1 (vii)" } },
          { cells: ["Limpieza", "Barrer la losa en seco al final del turno. Sopletear herramientas y ropa con aire de compresor antes del almuerzo."],
            error: { text: "Las dos cosas son justo lo que la norma dice que no se haga. Barre en húmedo o aspira la losa con HEPA; aspira con HEPA o limpia con trapo húmedo la ropa y las herramientas.", cite: "1926.1153(f)(1); 1926.1153(f)(2)" } },
          { cells: ["Restringir el acceso", "Solo la cuadrilla que hace la tarea puede estar en el área de corte."],
            error: { text: "Se queda corto. Quién pone el límite, cómo se marca y cómo se maneja el polvo de otros empleadores: los electricistas del Nivel 1, la clínica abierta de al lado y sus tomas de aire.", cite: "1926.1153(g)(1)(iv)" } },
          { cells: ["Persona competente", "La asigna el campo."],
            error: { text: "El plan necesita una persona competente designada: un nombre, con autoridad para hacer inspecciones frecuentes y regulares y corregir problemas. \"El campo\" no puede parar la sierra de nadie.", cite: "1926.1153(g)(4)" } },
          { cells: ["Revisión", "Última revisión del plan: marzo de 2024 (proyecto anterior)."],
            error: { text: "La eficacia del plan se tiene que revisar por lo menos una vez al año y actualizar cuando haga falta. Un plan de hace dos años de otro trabajo no sabe que existen las esmeriladoras de Wes.", cite: "1926.1153(g)(2)" } },
          { cells: ["Disponibilidad", "Copia en la oficina de la obra; cualquier trabajador cubierto o su representante puede pedir verla o copiarla."] }
        ],
        findCount: 6,
        summary: "Un plan puede estar completo en papel y mal en el piso. Compáralo con lo que de verdad está pasando hoy.",
        narration: "Este es el borrador del plan de control de exposición para la fase del Nivel uno. Toca cada renglón que esté mal o al que le falte algo. Son seis.",
        sb: { visual: "Gráfico tipo formulario de un documento de plan de 2 columnas; fuente manuscrita para lo escrito; encabezado de Riverside.", search: "n/a (custom form graphic)",
              build: "Storyline: tabla hecha con formas; cada renglón es un botón con estado Selected; Enviar revisa los 6 renglones con error (variables Row1Sel…Row10Sel); la capa de retroalimentación enumera los encontrados y los que faltaron, con razones y citas." } },

      { type: "callout", variant: "tip", title: "Quién corrige el plan",
        body: "Yo no reescribo el plan de Jordan en una tabla con clip. Le digo a Jordan qué cambió, hoy, con detalles: \"Wes está esmerilando 8 horas adentro y el plan dice que sin respirador\". El plan se actualiza, y yo hago que el piso coincida con él.",
        narration: "Yo no reescribo el plan de Jordan en una tabla con clip. Le digo a Jordan qué cambió, hoy, con detalles. Wes está esmerilando ocho horas adentro, y el plan dice que sin respirador. El plan se actualiza, y yo hago que el piso coincida con él." }
    ]},

    /* ------------------------------------------------------------------ */
    { id: "m3-l3", title: "Limpieza, acceso y el hábito de inspeccionar", minutes: 4, blocks: [
      { type: "sort", id: "m3-sort-housekeeping", title: "¿Se permite o no?",
        prompt: "Ocho maneras en que la cuadrilla de Riverside limpia. Pon cada una donde va.",
        buckets: [
          { id: "ok", label: "Adelante", hint: "Reduce la exposición al mínimo" },
          { id: "no", label: "Páralo", hint: "No se permite cuando hay un método mejor que sea factible" }
        ],
        items: [
          { text: "Rociar agua en la losa y luego barrer", bucket: "ok", fb: "Bien. Barrer en húmedo deja el polvo fino en el piso. <cite>1926.1153(f)(1)</cite>" },
          { text: "Aspiradora con filtro HEPA en la losa después de esmerilar", bucket: "ok", fb: "Bien. Eso es lo primero que hay que usar en una losa en interiores. <cite>1926.1153(f)(1)</cite>" },
          { text: "Escoba en seco porque la aspiradora está en otro piso", bucket: "no", fb: "Páralo. \"La aspiradora está arriba\" no quiere decir que no sea factible. Ve por ella, o moja y barre. <cite>1926.1153(f)(1)</cite>" },
          { text: "Sacudir el polvo de una chamarra con la pistola de aire del compresor", bucket: "no", fb: "Páralo. Aspira la ropa con HEPA o límpiala en húmedo. <cite>1926.1153(f)(2)</cite>" },
          { text: "Aire comprimido dentro de una cabina cuya ventilación captura la nube de polvo", bucket: "ok", fb: "Se permite. El aire comprimido está bien cuando un sistema de ventilación captura bien la nube. <cite>1926.1153(f)(2)(i)</cite>" },
          { text: "Palear la lechada del taladro sacanúcleos a una cubeta", bucket: "ok", fb: "Bien. La lechada mojada no anda en el aire. Nada más no dejes que se seque en el piso y luego alguien la barra." },
          { text: "Cepillar en seco el polvo de esmerilado del borde de la losa \"nomás para terminar\"", bucket: "no", fb: "Páralo. Cepillar en seco cuenta igual que barrer en seco. <cite>1926.1153(f)(1)</cite>" },
          { text: "Sopladora de hojas para limpiar el piso del Nivel 1 antes de que llegue la cuadrilla de pisos", bucket: "no", fb: "Páralo. Eso vuelve a poner en el aire todo el polvo fino para todos los que están en el piso." }
        ],
        narration: "Ocho maneras en que la cuadrilla de Riverside limpia. Pon cada una donde va.",
        sb: { visual: "Una tarjeta por método de limpieza con un ícono pequeño (escoba, atomizador, aspiradora HEPA, pistola de aire, pala, sopladora de hojas).", search: "HEPA vacuum construction; push broom concrete dust; compressed air nozzle",
              build: "Arrastrar y soltar en Storyline: 8 elementos para arrastrar, 2 destinos. Capa de retroalimentación por elemento. Alternativa en Rise: actividad Sorting." } },

      { type: "text", heading: "Restringe el acceso: menos gente en el polvo",
        body: [
          "El mejor respirador para el electricista de la escalera es no estar en la dirección del viento de la esmeriladora de Wes.",
          "Cuando una tarea levanta polvo, pongo un límite, lo marco, saco a la gente que no tiene que estar ahí y coloco el ventilador de extracción donde jale el polvo lejos de la gente y lejos de las tomas de aire de la clínica."
        ],
        narration: "El mejor respirador para el electricista de la escalera es no estar en la dirección del viento de la esmeriladora de Wes. Cuando una tarea levanta polvo, pongo un límite, lo marco, saco a la gente que no tiene que estar ahí, y coloco el ventilador de extracción donde jale el polvo lejos de la gente, y lejos de las tomas de aire de la clínica." },

      { type: "art", src: "assets/art/m3-restricted-area.svg",
        alt: "Vista en planta del Nivel 1 de Riverside: una zona de esmerilado dentro de un límite de acceso restringido marcado, flechas de flujo de aire que jalan el polvo hacia un ventilador de extracción en la puerta de carga del lado este, otros oficios trabajando fuera del límite, y la clínica de al lado con su toma de aire del otro lado.",
        caption: "Límite, flujo de aire, la gente afuera, las tomas protegidas. El polvo de otros empleadores también cuenta.",
        narration: "Este es el Nivel uno visto desde arriba. La zona de esmerilado está acordonada y marcada. El ventilador jala el polvo hacia la puerta de carga abierta, lejos de los otros oficios y lejos de la toma de aire de la clínica. El polvo de otros empleadores también cuenta.",
        sb: { visual: "Ilustración en vista de planta assets/art/m3-restricted-area.svg.", search: "n/a (custom illustration)", build: "Rise: bloque de imagen con pie de foto. Storyline: animar las flechas de flujo de aire al entrar." } },

      { type: "callout", variant: "receipt", title: "El comprobante", cite: "1926.1153(g)(1)(iv); 1926.1153(c)(2)(i)",
        body: "El plan tiene que decir cómo restringes el acceso para bajar el número de personas expuestas, y su exposición, incluido el polvo de otros empleadores. En interiores, las tareas de la Tabla 1 necesitan extracción según haga falta para que no se acumule polvo visible.",
        narration: "El plan tiene que decir cómo restringes el acceso, para bajar el número de personas expuestas y su exposición, incluido el polvo de otros empleadores. En interiores, las tareas de la Tabla uno necesitan extracción según haga falta para que no se acumule polvo visible." },

      { type: "checklist", id: "m3-cp-daily", title: "Mi recorrido diario de sílice (la versión corta)",
        items: [
          "Las tareas con polvo de hoy coinciden con el plan. Cualquier cosa nueva va con Jordan antes de empezar.",
          "Cada herramienta con agua: el agua de verdad llega al disco o a la broca, sin partes secas, sin polvo visible.",
          "Cada aspiradora y cubierta: el colector correcto, filtro del 99 %, limpieza del filtro funcionando, manguera entera, cubierta bien puesta.",
          "Los respiradores coinciden con el renglón de la Tabla 1 y las horas, y quien lo usa está en el programa de protección respiratoria.",
          "Nada de barrer en seco, cepillar en seco ni aire comprimido. Aspiradora HEPA y agua para rociar a la mano.",
          "Límites marcados; la gente y los otros oficios fuera del polvo; extracción funcionando en interiores.",
          "Lo que arreglé, a quién le avisé y cuándo: por escrito."
        ],
        narration: "Este es mi recorrido diario, la versión corta. Las tareas coinciden con el plan. El agua llega al disco. Aspiradoras y cubiertas bien. Los respiradores coinciden con el renglón y las horas. Nada de barrer en seco ni aire comprimido. Límites marcados y la gente afuera. Y lo que arreglé, por escrito.",
        sb: { build: "Rise: lista de verificación en un bloque de texto, o lista de casillas en Storyline (solo estado local)." } },

      { type: "download", title: "Lista de verificación de inspección diaria de la persona competente", file: "jobaids/cp-inspection-checklist.html", pdf: "jobaids/pdf/cp-inspection-checklist.pdf",
        desc: "Tareas contra el plan, controles de las herramientas, respiradores, limpieza, acceso y gente alrededor, y un registro de qué encontraste, qué arreglaste y a quién le avisaste. Una hoja, por los dos lados.",
        sb: { build: "Rise: archivo adjunto, o un botón que enlace al PDF en el paquete del LMS." } },

      { type: "download", title: "Plantilla del plan escrito de control de exposición", file: "jobaids/exposure-control-plan-template.html", pdf: "jobaids/pdf/exposure-control-plan-template.pdf",
        desc: "Las cuatro secciones obligatorias, la designación de la persona competente, la revisión anual y la disponibilidad. Incluye un ejemplo lleno de Riverside.",
        sb: { build: "Rise: archivo adjunto, o un botón que enlace al PDF en el paquete del LMS." } },

      { type: "callout", variant: "monday", title: "Para el lunes",
        body: "Consigue una copia del plan escrito de tu obra. Léelo contra lo que de verdad se está cortando, perforando y esmerilando esta semana. Encuentra un hueco, y llévaselo a quien sea dueño del plan antes de que empiece la tarea.",
        narration: "Para el lunes. Consigue una copia del plan escrito de tu obra. Léelo contra lo que de verdad se está cortando, perforando y esmerilando esta semana. Encuentra un hueco, y llévaselo a quien sea dueño del plan antes de que empiece la tarea." }
    ]}
  ],

  kc: { title: "Repaso de conocimientos: el plan y el recorrido", questions: [
    { id: "m3-kc1", question: "Al final del turno, la aspiradora está en el Nivel 3 y Dee agarra una escoba para la losa del Nivel 1. ¿Qué decides?", options: [
      { text: "Está bien, si barre despacio", correct: false, fb: "Barrer en seco despacio sigue siendo barrer en seco." },
      { text: "Parar el barrido en seco: rociar agua y barrer, o bajar la aspiradora HEPA", correct: true, fb: "Correcto. Existe un método de poco polvo que es factible, así que no se permite barrer en seco." },
      { text: "Está bien, si se pone una mascarilla contra polvo", correct: false, fb: "Una mascarilla no hace que barrer en seco esté permitido, y una mascarilla contra polvo no es un respirador dentro de un programa." }],
      explain: "No se permite barrer ni cepillar en seco donde pueda aumentar la exposición, a menos que barrer en húmedo, aspirar con HEPA u otro método de poco polvo no sea factible.", cite: "1926.1153(f)(1)" },
    { id: "m3-kc2", question: "¿Cuál de estas NO es una de las cuatro cosas que debe describir un plan escrito de control de exposición?", options: [
      { text: "Las tareas que implican exposición a sílice", correct: false, fb: "Eso es (g)(1)(i). Es obligatorio." },
      { text: "Las medidas de limpieza", correct: false, fb: "Eso es (g)(1)(iii). Es obligatorio." },
      { text: "La marca de disco que tiene que comprar la cuadrilla", correct: true, fb: "Correcto. El plan describe controles, no marcas de discos." },
      { text: "Los procedimientos para restringir el acceso, incluido el polvo de otros empleadores", correct: false, fb: "Eso es (g)(1)(iv). Es obligatorio." }],
      explain: "Tareas; controles (de ingeniería, prácticas de trabajo, respiradores) por tarea; limpieza; restringir el acceso, incluidas las exposiciones de otros empleadores.", cite: "1926.1153(g)(1)" },
    { id: "m3-kc3", question: "¿Cada cuánto debe el empleador revisar y evaluar la eficacia del plan?", options: [
      { text: "Por lo menos una vez al año, y actualizarlo cuando haga falta", correct: true, fb: "Correcto. Y en la práctica, antes, cuando cambia el trabajo." },
      { text: "Solo cuando OSHA lo pide", correct: false, fb: "No. Por lo menos una vez al año." },
      { text: "Cada tres años", correct: false, fb: "Tres años es el ciclo del examen médico, no el de la revisión del plan." }],
      explain: "Revisa y evalúa la eficacia del plan escrito por lo menos una vez al año y actualízalo cuando sea necesario.", cite: "1926.1153(g)(2)" },
    { id: "m3-kc4", question: "Unos electricistas de otra compañía están jalando cable justo en la nube de polvo del esmerilado de Wes. ¿De quién es el problema?", options: [
      { text: "De ellos: no son nuestros empleados", correct: false, fb: "Actúa. En una obra con varios empleadores, restringir el acceso y controlar el polvo protege a todos, y el plan tiene que cubrir la exposición de tu cuadrilla al polvo de otros empleadores." },
      { text: "Tuyo para actuar: muévelos a ellos o el límite, arregla el flujo de aire y mételo en el plan", correct: true, fb: "Correcto. Menos gente en el polvo, sea quien sea el que les paga." },
      { text: "De nadie, mientras la cuadrilla de Wes use respiradores", correct: false, fb: "Los respiradores de los que esmerilan no protegen a la gente parada en la dirección del viento." }],
      explain: "El plan escrito debe describir los procedimientos para restringir el acceso y reducir al mínimo el número de empleados expuestos, incluidas las exposiciones que generan otros empleadores.", cite: "1926.1153(g)(1)(iv)" }
  ]}
});
