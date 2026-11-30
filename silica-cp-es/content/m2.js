/* ==========================================================================
   Module 2 — Table 1: match the task to the controls (20 min)
   Voice: Tasha (designated silica competent person), first person, peer to peer.
   Spanish edition (silica-cp-es).
   Facts: docs/silica-cp/BUILD-SPEC.md §7 (29 CFR 1926.1153(c) Table 1, (c)(2), (c)(3), (d)).
   ========================================================================== */
COURSE.addModule({
  id: "m2", num: 2, title: "Tabla 1: cada tarea con sus controles", minutes: 20,
  build: "Storyline",
  tagline: "La Tabla 1 es un trato: cumple todo el renglón y el renglón hace las cuentas por ti.",
  hero: "img_m2_hero",
  objectives: [
    "Leer un renglón de la Tabla 1: el equipo o la tarea, los controles de ingeniería y prácticas de trabajo, y el respirador para 4 horas o menos y para más de 4 horas por turno.",
    "Relacionar las tareas y herramientas de Riverside con sus controles obligatorios: agua integrada, o una cubierta (shroud) con un colector de polvo que cumpla con el flujo de aire, el filtro del 99 % y el mecanismo de limpieza del filtro.",
    "Escoger el respirador obligatorio (ninguno, APF 10 o APF 25) para trabajo en interiores y exteriores, y aplicar la regla cuando varias tareas de la Tabla 1 suman más de 4 horas.",
    "Reconocer cuándo una tarea queda fuera de la Tabla 1 (no aparece, o no se cumple completa y correctamente) y qué exige la ruta de métodos alternativos de control."
  ],
  citations: ["1926.1153(c)(1) Table 1", "1926.1153(c)(2)", "1926.1153(c)(3)", "1926.1153(d)", "1926.1153(e)"],
  jobAids: [{ title: "Tarjeta de referencia rápida de la Tabla 1", file: "jobaids/table1-quick-reference.html", pdf: "jobaids/pdf/table1-quick-reference.pdf",
              desc: "Los renglones de la Tabla 1 que usan las cuadrillas de Riverside, con controles y respiradores para 4 horas o menos y más de 4 horas, la regla de varias tareas y cuándo quedas fuera de la tabla." }],

  lessons: [
    /* ------------------------------------------------------------------ */
    { id: "m2-l1", title: "Decide primero: ¿qué renglón es?", minutes: 6, blocks: [
      { type: "hero", kicker: "Módulo 2 · Tabla 1", title: "Cada tarea con sus controles",
        text: "Sal tiene un día largo cortando adentro. Decide qué respirador necesita antes de que te enseñe la tabla.",
        media: "img_m2_hero",
        narration: "Módulo dos. Sal tiene un día largo cortando adentro. Decide qué respirador necesita antes de que te enseñe la tabla.",
        sb: { visual: "Foto a sangre completa: corte de concreto con agua, operador con todo su equipo de protección personal.", search: "concrete saw cutting water construction worker", build: "Bloque de banner en Rise." } },

      { type: "mcq", id: "m2-open-sal",
        question: "Sal está cortando vanos de puerta en un muro de block (CMU) del Nivel 1 con una sierra eléctrica portátil (handheld power saw). Tiene agua integrada corriendo a la hoja. Es en interiores y le va a tomar unas 5 horas. ¿Qué respirador exige la Tabla 1?",
        options: [
          { text: "Ninguno. El agua es el control.", correct: false, fb: "Afuera y por menos de 4 horas, eso sería correcto. Adentro, el renglón de la sierra portátil exige APF 10 aunque haya agua, sin importar cuánto dure." },
          { text: "APF 10, un respirador de media cara o mejor", correct: true, fb: "Correcto. Sierra portátil, en interiores o lugar cerrado: APF 10, sea 1 hora u 8. Y el agua sigue prendida." },
          { text: "APF 25, porque son más de 4 horas", correct: false, fb: "APF 25 solo aparece en el renglón de la esmeriladora para rejuntado. Las sierras portátiles llegan hasta APF 10." }
        ],
        explain: "Sierras eléctricas portátiles (cualquier diámetro de hoja): agua integrada que alimente la hoja de forma continua. Respirador: en exteriores, ninguno por 4 horas o menos y APF 10 por más de 4 horas; en interiores o lugar cerrado, APF 10 en los dos casos.",
        cite: "1926.1153(c)(1) Table 1 (ii)",
        narration: "Sal está cortando vanos de puerta en un muro de block del Nivel uno con una sierra portátil. El agua corre a la hoja. Es adentro, unas cinco horas. ¿Qué respirador exige la Tabla uno?",
        sb: { visual: "Sal (avatar) con sierra portátil en húmedo frente a un muro de block; ícono de reloj que marca 5 h.", build: "Opción múltiple en Storyline, 3 opciones, capa de retroalimentación por opción; variable M2_OpenRight (T/F) para el cierre." } },

      { type: "quote", speaker: "sal", mood: "proud",
        text: "Agua en la hoja, en cada corte. Si ves que sale polvo de mi sierra, se me fue el agua. Primero arreglas el agua, luego cortas.",
        narration: "Agua en la hoja, en cada corte. Si ves que sale polvo de mi sierra, se me fue el agua. Primero arreglas el agua, luego cortas." },

      { type: "text", heading: "La Tabla 1 es un trato",
        body: ["Para 18 tareas comunes, OSHA ya hizo el muestreo del aire por ti. Si cumples completa y correctamente cada control del renglón, y usas el respirador que indica, no tienes que medir el aire.",
               "Si te falta una sola parte del renglón, se cae el trato."],
        narration: "Para dieciocho tareas comunes, OSHA ya hizo el muestreo del aire por ti. Si cumples completa y correctamente cada control del renglón, y usas el respirador que indica, no tienes que medir el aire. Si te falta una sola parte del renglón, se cae el trato." },

      { type: "labeled", src: "assets/art/m2-table1-row.svg",
        alt: "Partes de un renglón de la Tabla 1: la herramienta a la izquierda, el control obligatorio en el centro y dos columnas de respirador a la derecha, para 4 horas o menos y para más de 4 horas por turno.",
        markers: [
          { x: 14, y: 50, title: "1. Equipo o tarea", body: "Busca la herramienta, no el oficio. Una sierra portátil, una sierra de empuje, un taladro sacanúcleos, una esmeriladora. Algunos renglones dicen <b>solo en exteriores</b>." },
          { x: 46, y: 50, title: "2. Controles y prácticas de trabajo", body: "Agua a la hoja, o una cubierta con un colector de polvo que cumpla las especificaciones. Además: opera y mantén la herramienta como dice el fabricante." },
          { x: 74, y: 50, title: "3. Respirador: 4 horas o menos", body: "Se cuenta por turno. Algunos renglones separan interiores y exteriores. Muchas veces es ninguno." },
          { x: 90, y: 50, title: "4. Respirador: más de 4 horas", body: "Si pasas de 4 horas en esa tarea, o en todas tus tareas de la Tabla 1 sumadas, usa esta columna." }
        ],
        caption: "Toca cada marcador. Todos los renglones se leen igual, de izquierda a derecha.",
        narration: "Todos los renglones se leen igual, de izquierda a derecha. La herramienta. Los controles y las prácticas de trabajo. Luego el respirador, en dos columnas: cuatro horas o menos por turno, y más de cuatro horas.",
        sb: { visual: "assets/art/m2-table1-row.svg (generador de arte) con 4 marcadores numerados.", search: "n/a (custom illustration)", build: "Gráfico etiquetado en Rise, 4 marcadores; Storyline: 4 zonas activas con capas." } },

      { type: "table", title: "Las tareas de la Tabla 1 en Riverside este mes",
        headers: ["Tarea", "Quién", "Renglón", "Control"],
        rows: [
          ["Perforar con sacanúcleos las penetraciones de MEP", "Sal", "(vi) Taladro sacanúcleos montado en base (rig-mounted core drill)", "Agua a la superficie de corte"],
          ["Cortar juntas en la losa", "Sal", "(iv) Sierra de empuje (walk-behind saw)", "Agua a la hoja"],
          ["Cortar vanos en block", "Sal", "(ii) Sierra eléctrica portátil (handheld power saw)", "Agua a la hoja"],
          ["Perforaciones para anclas", "Ray, Dee", "(vii) Rotomartillo (rotary hammer)", "Cubierta + colector de polvo; aspiradora HEPA para limpiar las perforaciones"],
          ["Esmerilar las partes altas de la losa", "Cuadrilla de Wes", "(xii) Esmeriladora manual (handheld grinder) / (xiii) esmeriladora de piso (walk-behind floor grinder)", "Manual: cubierta + colector (el agua es solo para exteriores). De piso: agua o el colector del fabricante"],
          ["Rejuntado en la clínica", "Cuadrilla de albañiles", "(xi) Esmeriladora para remoción de mortero (tuckpointing)", "Cubierta + colector, 25 cfm por pulgada"]
        ],
        note: "Los números romanos son los números de renglón de la Tabla 1 en 1926.1153(c)(1).",
        narration: "Esto es lo que se está haciendo en Riverside este mes, y el renglón de cada tarea. Perforación con sacanúcleos, corte de juntas, vanos en block, perforaciones para anclas, esmerilado de partes altas y el rejuntado en el edificio de al lado." },

      { type: "callout", variant: "receipt", title: "El comprobante", cite: "1926.1153(c)(1)",
        body: "Por cada trabajador que hace una tarea de la Tabla 1, el empleador tiene que cumplir completa y correctamente los controles, las prácticas de trabajo y el respirador de ese renglón. Ese es todo el requisito. No hay medio crédito.",
        narration: "Por cada trabajador que hace una tarea de la Tabla uno, el empleador tiene que cumplir completa y correctamente los controles, las prácticas de trabajo y el respirador de ese renglón. No hay medio crédito." },

      { type: "continue" }
    ]},

    /* ------------------------------------------------------------------ */
    { id: "m2-l2", title: "Relaciona cada tarea con la Tabla 1", minutes: 8, blocks: [
      { type: "text", heading: "Ronda 1: ¿qué control lleva la herramienta?",
        body: "Dos tipos de control cubren casi toda la Tabla 1: agua a la superficie de corte, o una cubierta con colector de polvo. Las especificaciones del colector cambian para taladros y para esmeriladoras. Clasifícalas.",
        narration: "Ronda uno. Dos tipos de control cubren casi toda la Tabla uno. Agua a la superficie de corte, o una cubierta con colector de polvo. Las especificaciones del colector son distintas para taladros y para esmeriladoras. Clasifícalas." },

      { type: "sort", id: "m2-sort-controls", title: "Relaciona con la Tabla 1: tarea + herramienta → control",
        prompt: "Toca una tarea y luego toca el control que exige la Tabla 1. Todas están en Riverside esta semana.",
        buckets: [
          { id: "water", label: "Agua integrada", hint: "Llega de forma continua a la hoja o a la superficie de corte" },
          { id: "shroud", label: "Cubierta + colector de polvo", hint: "Flujo de aire del fabricante o más, filtro del 99 % o más, limpieza del filtro" },
          { id: "grinder", label: "Cubierta de esmeriladora + colector", hint: "25 cfm por pulgada de disco, filtro del 99 % o más, ciclón o limpieza del filtro" }
        ],
        items: [
          { text: "El taladro sacanúcleos montado en base de Sal, camisas de 6 pulgadas a través de la losa del Nivel 2", bucket: "water", fb: "Sierras y taladros sacanúcleos montados en base: agua integrada a la superficie de corte. <cite>Table 1 (vi)</cite>" },
          { text: "Sierra de empuje cortando juntas de control en la losa del Nivel 1", bucket: "water", fb: "Sierras de empuje: agua integrada que alimenta la hoja de forma continua. Este renglón no tiene opción en seco. <cite>Table 1 (iv)</cite>" },
          { text: "Sierra eléctrica portátil haciendo una muesca en un bordillo de concreto", bucket: "water", fb: "Sierras eléctricas portátiles, de cualquier tamaño de hoja: agua integrada a la hoja. <cite>Table 1 (ii)</cite>" },
          { text: "Sierra de mampostería fija cortando block en el área de acopio", bucket: "water", fb: "Sierras de mampostería fijas: agua integrada que alimenta la hoja de forma continua. <cite>Table 1 (i)</cite>" },
          { text: "Rotomartillo perforando para anclas en el techo, por encima de la cabeza", bucket: "shroud", fb: "Taladros manuales y montados en base, incluidos los rotomartillos: cubierta o capucha con colector de polvo, filtro del 99 % o más y mecanismo de limpieza del filtro. Limpia las perforaciones con aspiradora HEPA, no con pera para soplar. <cite>Table 1 (vii)</cite>" },
          { text: "La cuadrilla de Wes esmerilando partes altas de la losa con esmeriladora manual, en interiores", bucket: "grinder", fb: "Esmeriladoras manuales (no para remoción de mortero): la opción con agua es solo para exteriores. Adentro es cubierta con colector de 25 cfm o más por pulgada de disco, filtro del 99 %, ciclón o limpieza del filtro. <cite>Table 1 (xii)</cite>" },
          { text: "Esmeriladora de rejuntado sacando mortero de las juntas en el muro de la clínica", bucket: "grinder", fb: "Esmeriladoras para remoción de mortero: cubierta y colector de polvo, 25 cfm o más por pulgada de diámetro del disco, filtro del 99 %, preseparador ciclónico o limpieza del filtro. Un disco de 5 pulgadas necesita 125 cfm. <cite>Table 1 (xi)</cite>" },
          { text: "Esmeriladora de piso de empuje en seco, con el sistema de recolección de polvo del fabricante", bucket: "shroud", fb: "Esmeriladoras de piso de empuje: agua, o la recolección de polvo que recomienda el fabricante, con su flujo de aire o más, filtro del 99 % y limpieza del filtro. En interiores, aspira el polvo suelto con HEPA entre pasadas. <cite>Table 1 (xiii)</cite>" }
        ],
        narration: "Toca una tarea y luego toca el control que exige la Tabla uno. Todas estas están en Riverside esta semana.",
        sb: { visual: "Ocho tarjetas de tareas con íconos de herramientas; tres categorías con íconos de gota de agua, cubierta de taladro y cubierta de esmeriladora.", search: "core drill water; dust extractor rotary hammer; grinder dust shroud",
              build: "Arrastrar y soltar libre en Storyline: 8 elementos, 3 destinos, ajuste activado, 2 intentos por elemento. Variable M2_ControlsFirstTry (número). Capa de retroalimentación por elemento con cita. Alternativa en Rise: actividad de clasificación." } },

      { type: "callout", variant: "tip", title: "Saca la cuenta de los cfm en la caja",
        body: "Los renglones de esmeriladoras piden 25 cfm por pulgada de disco. Un disco de 4½ pulgadas necesita unos 113 cfm, uno de 5 pulgadas 125, uno de 7 pulgadas 175. Revisa el flujo de aire nominal de la aspiradora, no la etiqueta que dice 'extractor de polvo'.",
        cite: "1926.1153(c)(1) Table 1 (xi), (xii)",
        narration: "Saca la cuenta del flujo de aire. Los renglones de esmeriladoras piden veinticinco pies cúbicos por minuto por cada pulgada de disco. Un disco de cinco pulgadas necesita ciento veinticinco. Uno de siete pulgadas necesita ciento setenta y cinco. Revisa el flujo de aire nominal de la aspiradora, no la etiqueta." },

      { type: "image", media: "img_walkbehind_saw", size: "wide", caption: "Agua alimentando la hoja y una aspiradora recogiendo el lodo detrás. Todo el renglón, cada vez, no la mitad.",
        sb: { visual: "Foto: sierra de empuje cortando en húmedo, un segundo trabajador aspirando el lodo; todo el equipo de protección personal.", search: "walk behind concrete saw water slurry vacuum" } },

      { type: "text", heading: "Ronda 2: ¿qué respirador?",
        body: "Ahora las columnas de la derecha. La misma herramienta da otra respuesta según sea adentro o afuera y cuánto tiempo dure. Da por hecho que los controles del renglón están puestos y funcionando.",
        narration: "Ronda dos. Ahora las columnas de la derecha. La misma herramienta da otra respuesta según sea adentro o afuera y cuánto tiempo dure. Da por hecho que los controles del renglón están puestos y funcionando." },

      { type: "sort", id: "m2-sort-resp", title: "Relaciona con la Tabla 1: condiciones + horas → respirador",
        prompt: "Los controles están puestos y funcionando. Toca una tarea y luego toca el respirador que exige la Tabla 1.",
        buckets: [
          { id: "none", label: "No se requiere" },
          { id: "apf10", label: "APF 10", hint: "p. ej., media cara con filtros N95 o mejores" },
          { id: "apf25", label: "APF 25", hint: "p. ej., PAPR de ajuste holgado" }
        ],
        items: [
          { text: "Sal perforando con sacanúcleos y agua, 6 horas", bucket: "none", fb: "Taladro sacanúcleos montado en base con agua: ninguno, dure lo que dure. <cite>Table 1 (vi)</cite>" },
          { text: "Sierra de empuje con agua, losa del Nivel 1 (en interiores), 2 horas", bucket: "apf10", fb: "Sierra de empuje en interiores o lugar cerrado: APF 10 en las dos columnas. Afuera sería ninguno. <cite>Table 1 (iv)</cite>" },
          { text: "Sierra de empuje con agua, en la acera de afuera, 6 horas", bucket: "none", fb: "Sierra de empuje en exteriores: ninguno, aunque pase de 4 horas. <cite>Table 1 (iv)</cite>" },
          { text: "Sierra portátil con agua, en exteriores, 3 horas", bucket: "none", fb: "Sierra portátil en exteriores, 4 horas o menos: ninguno. Si pasas de 4 horas, es APF 10. <cite>Table 1 (ii)</cite>" },
          { text: "Sierra portátil con agua, en exteriores, 5 horas", bucket: "apf10", fb: "Sierra portátil en exteriores, más de 4 horas: APF 10. <cite>Table 1 (ii)</cite>" },
          { text: "Esmeriladora de rejuntado con cubierta y colector, 3 horas", bucket: "apf10", fb: "La remoción de mortero es el renglón que más polvo levanta: APF 10 incluso por 4 horas o menos. <cite>Table 1 (xi)</cite>" },
          { text: "Esmeriladora de rejuntado con cubierta y colector, 6 horas", bucket: "apf25", fb: "Remoción de mortero por más de 4 horas: APF 25. El único APF 25 de toda la tabla. <cite>Table 1 (xi)</cite>" },
          { text: "Esmeriladora manual con cubierta y colector, en interiores, 3 horas", bucket: "none", fb: "Esmeriladora (no para remoción de mortero) en interiores con cubierta y colector: ninguno por 4 horas o menos. <cite>Table 1 (xii)</cite>" },
          { text: "Esmeriladora manual con cubierta y colector, en interiores, 6 horas", bucket: "apf10", fb: "La misma esmeriladora en interiores por más de 4 horas: APF 10. <cite>Table 1 (xii)</cite>" },
          { text: "Rotomartillo con cubierta y colector, todo el día", bucket: "none", fb: "Taladros con cubierta y un colector que cumple: ninguno, dure lo que dure. <cite>Table 1 (vii)</cite>" }
        ],
        narration: "Los controles están puestos y funcionando. Toca una tarea y luego toca el respirador que exige la Tabla uno.",
        sb: { visual: "Diez tarjetas de tareas, cada una con ícono de interior o exterior y una insignia de horas; tres categorías con pictogramas de respiradores.", search: "half face respirator construction; PAPR loose fitting",
              build: "Arrastrar y soltar en Storyline: 10 elementos, 3 destinos, 2 intentos por elemento. Variable M2_RespFirstTry. Capa de retroalimentación por elemento con la cita del renglón. Alternativa en Rise: actividad de clasificación." } },

      { type: "callout", variant: "warning", title: "El respirador es parte del renglón",
        body: "Si el renglón pide APF 10 y nadie lo trae puesto, estás fuera de la Tabla 1. Y un respirador solo cuenta dentro de un programa de protección respiratoria: evaluación médica, prueba de ajuste y capacitación. Una mascarilla de la camioneta no cuenta.",
        cite: "1926.1153(e); 1910.134",
        narration: "El respirador es parte del renglón. Si el renglón pide APF diez y nadie lo trae puesto, estás fuera de la Tabla uno. Y un respirador solo cuenta dentro de un programa de protección respiratoria, con evaluación médica, prueba de ajuste y capacitación. Una mascarilla de la camioneta no cuenta." },

      { type: "scenario", id: "m2-sc-dee-day", title: "El día largo de Dee",
        intro: "Hoy a Dee le toca el trabajo con polvo de la cuadrilla del contratista general. Hay tres decisiones que tomar. Todas tienen que ver con el renglón.",
        start: "plan",
        nodes: {
          plan: { speaker: "dee", text: "El plan de hoy: dos horas y media esmerilando partes altas de los parches adentro, con la cubierta y la aspiradora. Luego dos horas con el martillo neumático afuera, con agua, rompiendo la acera vieja. Cada una es de menos de cuatro horas, así que no necesito respirador, ¿verdad?",
            choices: [
              { text: "Hoy no. Juntas son cuatro horas y media de trabajo de la Tabla 1, así que las dos tareas usan la columna de más de 4 horas: APF 10 para las dos.", next: "vac", tone: "good", fb: "Correcto. Cuando las tareas de la Tabla 1 de un turno suman más de 4 horas, cada tarea usa la columna de más de 4 horas." },
              { text: "Así es. Cada tarea es de menos de 4 horas, así que ninguno para ninguna.", next: "vac", tone: "bad", fb: "La Tabla 1 las suma. 2.5 + 2 = 4.5 horas, así que la columna de más de 4 horas aplica a cada tarea.", cite: "1926.1153(c)(3)" },
              { text: "APF 10 solo con el martillo neumático, porque es la herramienta que levanta más polvo", next: "vac", tone: "ok", fb: "Casi, pero el esmerilado también pasa a su columna de más de 4 horas, y adentro eso también es APF 10." }
            ] },
          vac: { speaker: "dee", text: "Son las diez. La aspiradora de mi esmeriladora suena distinto y se está escapando polvo de la cubierta. Solo me falta una hora con esto. ¿Le sigo?",
            choices: [
              { text: "Para. Sacude o limpia el filtro, revisa la manguera y el flujo de aire, y luego vuelve a arrancar. El polvo se queda en la herramienta.", next: "hose", tone: "good", fb: "Un filtro tapado quiere decir que no tienes el flujo de aire que exige el renglón. Arregla el control y luego trabaja." },
              { text: "Síguele. Ya traes puesto el respirador.", next: "hose", tone: "bad", fb: "El respirador es solo una parte del renglón. Un colector ahogado quiere decir que los controles no están completos ni bien puestos, y Ray está resanando justo a tu lado." },
              { text: "Cambia a una aspiradora común (shop vac) de la caja de herramientas", next: "hose", tone: "bad", fb: "Una aspiradora común no cumple con el filtro del 99 % y la limpieza del filtro a menos que esté clasificada para eso. Casi siempre, el polvo sale por el escape." }
            ] },
          hose: { speaker: "dee", text: "Después de comer, con el martillo neumático afuera. La manguera no alcanza los últimos diez pies de acera. Son como veinte minutos de romper. ¿Le doy en seco con mi APF 10 puesto?",
            choices: [
              { text: "No. Consigue otro tramo de manguera, o cambia a un martillo neumático con cubierta y colector. Luego terminas.", next: "end_good", tone: "good", fb: "Las dos son opciones de la Tabla 1 para martillos neumáticos. Veinte minutos rompiendo en seco no lo son." },
              { text: "Sí, traes puesto el respirador. Son veinte minutos.", next: "end_dry", tone: "bad", fb: "Romper en seco no es una opción de la Tabla 1. Eso deja la tarea fuera de la tabla." }
            ] },
          end_good: { end: true, outcome: "good", title: "Todo el renglón, todo el día",
            text: "Dee usó APF 10 en las dos tareas porque el día sumó más de 4 horas. La aspiradora se arregló antes de que se hiciera una nube de polvo, y en vez de tomar el atajo, se alargó la manguera. Así maneja la Tabla 1 una persona competente.",
            cite: "1926.1153(c)(1), (c)(3)" },
          end_dry: { end: true, outcome: "bad", title: "Fuera de la tabla",
            text: "Romper en seco con martillo neumático no está en el renglón. Ahora esa tarea tiene que cumplir con el PEL de otra forma, con una evaluación de la exposición que lo demuestre. Veinte minutos de manguera habrían salido más baratos. Y el polvo se va al pasillo de la clínica.",
            cite: "1926.1153(c)(1); 1926.1153(d)" }
        },
        narration: "Hoy a Dee le toca el trabajo con polvo de la cuadrilla. Hay tres decisiones que tomar. Todas tienen que ver con el renglón.",
        sb: { visual: "Dee (avatar) en el Nivel 1 con esmeriladora y cubierta; luego afuera, en la acera, con martillo neumático y manguera de agua.", search: "jackhammer water dust suppression; grinder vacuum shroud",
              build: "Ramificación en Storyline: 3 diapositivas de decisión (plan, vac, hose), 2 diapositivas finales. Variable M2_DeeScore (número, +1 por cada respuesta buena). Banner de resultado en la diapositiva final según el tono. Repetir reinicia todo." } },

      { type: "video", media: "vid_m2", caption: "Controles con agua y aspiradora en la práctica (video en inglés).",
        watchFor: "Fíjate en que el agua llegue a la hoja, en que la cubierta se mantenga pegada a la superficie, y en la manguera y el filtro del colector. Pregúntate: ¿algo de esto está dejando polvo visible?",
        narration: "Fíjate en que el agua llegue a la hoja, en que la cubierta se mantenga pegada a la superficie, y en la manguera y el filtro del colector. Pregúntate: ¿algo de esto está dejando polvo visible?" },

      { type: "callout", variant: "field-check", title: "Revisión en campo", input: true,
        body: "Escoge una herramienta que haga polvo en tu obra ahorita. ¿Qué renglón de la Tabla 1 es? ¿Está hoy completa cada parte de ese renglón, incluida la clasificación del filtro del colector?",
        narration: "Escoge una herramienta que haga polvo en tu obra ahorita. ¿Qué renglón de la Tabla uno es? ¿Está hoy completa cada parte de ese renglón, incluida la clasificación del filtro del colector?" },

      { type: "continue" }
    ]},

    /* ------------------------------------------------------------------ */
    { id: "m2-l3", title: "Fuera de la tabla", minutes: 6, blocks: [
      { type: "quote", speaker: "wes", mood: "pushback",
        text: "Mis muchachos llevan años esmerilando con la aspiradora que haya en la camioneta. La esmeriladora está en la Tabla 1. Estamos cubiertos.",
        narration: "Mis muchachos llevan años esmerilando con la aspiradora que haya en la camioneta. La esmeriladora está en la Tabla uno. Estamos cubiertos." },

      { type: "text", heading: "Estar en la tabla quiere decir cumplir todo",
        body: ["No basta con que la herramienta aparezca en la lista. El renglón solo te protege cuando está completa cada parte: el control correcto, con mantenimiento, cumpliendo las especificaciones y con el respirador puesto.",
               "Si falta cualquier parte, o la tarea ni siquiera aparece, estás fuera de la tabla. Entonces aplica otro juego de reglas."],
        narration: "No basta con que la herramienta aparezca en la lista. El renglón solo te protege cuando está completa cada parte. El control correcto, con mantenimiento, cumpliendo las especificaciones y con el respirador puesto. Si falta cualquier parte, o la tarea ni siquiera aparece, estás fuera de la tabla, y aplica otro juego de reglas." },

      { type: "cards", title: "Mito o verdad de campo: \"Estamos en la Tabla 1\"", mode: "myth",
        cards: [
          { front: "Cualquier aspiradora conectada a la cubierta la hace cumplir con la Tabla 1.", back: "El colector tiene que dar el flujo de aire requerido y tener un filtro del 99 % o más, además de limpieza del filtro o un ciclón. Casi ninguna aspiradora común cumple.", verdict: "myth", cite: "Table 1 (vii), (xi), (xii)" },
          { front: "Que salga un poco de polvo visible de una sierra en húmedo es normal.", back: "El agua tiene que correr lo suficiente para reducir al mínimo el polvo visible. Si sale polvo de una hoja mojada, hay poco flujo, una línea tapada o una boquilla seca. Arréglalo.", verdict: "myth", cite: "1926.1153(c)(2)(ii)" },
          { front: "En interiores, la Tabla 1 también pide que el aire circule.", back: "En interiores o lugares cerrados, pon extracción de aire según haga falta para que no se acumule el polvo visible.", verdict: "truth", cite: "1926.1153(c)(2)(i)" },
          { front: "Esmerilar con agua sirve en cualquier lugar.", back: "La opción con agua para esmeriladoras manuales es solo para exteriores. Adentro, usa cubierta y colector.", verdict: "myth", cite: "Table 1 (xii)" },
          { front: "Operar la herramienta como dice el fabricante es parte del renglón.", back: "Todos los renglones dicen que operes y mantengas la herramienta según las instrucciones del fabricante para reducir el polvo al mínimo. Guarda faltante, sello de la cubierta gastado, hoja equivocada: fuera de la tabla.", verdict: "truth", cite: "1926.1153(c)(1) Table 1" }
        ],
        narration: "Mito o verdad de campo. Voltea cada tarjeta.",
        sb: { visual: "Cinco tarjetas para voltear, borde con franjas de precaución para los mitos, borde verde para las verdades.", build: "Cuadrícula de tarjetas (Flashcard) en Rise; Storyline: 5 estados de volteo con sello de mito o verdad." } },

      { type: "process", title: "Fuera de la tabla: la ruta alternativa",
        steps: [
          { title: "Mantén la exposición en el PEL o por debajo", body: "50 µg/m³ como promedio ponderado en el tiempo de 8 horas. Ese es el límite, sin contar ningún respirador." },
          { title: "Evalúa la exposición", body: "Opción por desempeño: monitoreo del aire o datos objetivos suficientes para caracterizarla. O monitoreo programado: un muestreo inicial y luego repetirlo con la frecuencia que marquen los resultados." },
          { title: "Primero los controles, después los respiradores", body: "Usa controles de ingeniería y prácticas de trabajo para quedar por debajo del PEL donde sea factible. Los respiradores complementan, no reemplazan." },
          { title: "Avísale a la cuadrilla por escrito", body: "Dentro de los 5 días hábiles después de terminar una evaluación, a cada quien o en un aviso publicado. ¿Por encima del PEL? Di qué se está haciendo al respecto." },
          { title: "Vuelve a evaluar cuando algo cambie", body: "Un proceso, controles, personal o prácticas de trabajo nuevos que puedan subir la exposición al nivel de acción o más: evalúa otra vez." }
        ],
        narration: "Esta es la ruta cuando estás fuera de la tabla. Mantén la exposición en el PEL o por debajo, cincuenta microgramos. Evalúa la exposición, por la opción de desempeño o con monitoreo programado. Primero los controles, después los respiradores. Avísale a la cuadrilla por escrito dentro de cinco días hábiles. Y vuelve a evaluar cuando algo cambie.",
        sb: { visual: "Franja de proceso de cinco pasos, de gris a azul.", build: "Bloque de proceso en Rise, 5 pasos." } },

      { type: "accordion", title: "Monitoreo programado, si esa es la ruta",
        items: [
          { title: "Por debajo del nivel de acción (25 µg/m³)", body: "Se puede suspender el monitoreo para los empleados que representa." },
          { title: "De 25 a 50, incluidos", body: "Repítelo dentro de 6 meses." },
          { title: "Por encima del PEL (50 µg/m³)", body: "Repítelo dentro de 3 meses, y arregla los controles." },
          { title: "Cuando vuelve a bajar", body: "Dos resultados seguidos, tomados con al menos 7 días de diferencia, por debajo del nivel de acción: se puede suspender el monitoreo." }
        ],
        cite: "1926.1153(d)(2)(iii)",
        narration: "Si la ruta es el monitoreo programado: por debajo del nivel de acción, se puede suspender el monitoreo. Entre veinticinco y cincuenta, repítelo dentro de seis meses. Arriba de cincuenta, repítelo dentro de tres meses. Con dos resultados seguidos, con al menos siete días de diferencia, por debajo del nivel de acción, puedes suspenderlo.",
        sb: { build: "Acordeón en Rise, 4 filas." } },

      { type: "sort", id: "m2-sort-route", title: "¿Tabla 1 o evaluación?",
        prompt: "¿En qué ruta va cada tarea hoy?",
        buckets: [
          { id: "table", label: "En la Tabla 1", hint: "Cada parte del renglón está completa" },
          { id: "assess", label: "Fuera de la tabla", hint: "Cumplir con el PEL; evaluar la exposición" }
        ],
        items: [
          { text: "Sal perforando con sacanúcleos con agua corriendo a la broca", bucket: "table", fb: "Taladro sacanúcleos montado en base con agua. No se requiere nada más. <cite>Table 1 (vi)</cite>" },
          { text: "La esmeriladora de Wes con una aspiradora común de bolsa de papel y sin limpieza del filtro", bucket: "assess", fb: "El colector no cumple con las especificaciones de filtro del renglón. Fuera de la tabla hasta que cumpla. <cite>Table 1 (xii); 1926.1153(d)</cite>" },
          { text: "Abujardado (bush-hammering) de la cara de una columna para un acabado", bucket: "assess", fb: "No es una tarea de la Tabla 1. Necesita una evaluación de la exposición y controles para cumplir con el PEL. <cite>1926.1153(d)</cite>" },
          { text: "Rejuntado por 3 horas con cubierta y colector que cumplen, con APF 10 puesto", bucket: "table", fb: "Cada parte del renglón (xi) para 4 horas o menos. <cite>Table 1 (xi)</cite>" },
          { text: "Sierra de empuje en interiores con agua pero sin respiradores", bucket: "assess", fb: "Adentro, el renglón exige APF 10. Si falta, la tarea queda fuera de la tabla. <cite>Table 1 (iv)</cite>" }
        ],
        narration: "¿En qué ruta va cada tarea hoy? ¿En la Tabla uno, o fuera de la tabla?",
        sb: { build: "Arrastrar y soltar en Storyline: 5 elementos, 2 destinos. Capa de retroalimentación por elemento. Alternativa en Rise: actividad de clasificación." } },

      { type: "callout", variant: "monday", title: "Para el lunes",
        body: "Imprime la tarjeta de la Tabla 1. En la reunión de arranque, di en voz alta cada tarea con polvo y su renglón, y suma las horas de quien haga más de una. Después ve a revisar las etiquetas de los filtros de los colectores.",
        narration: "Para el lunes. Imprime la tarjeta de la Tabla uno. En la reunión de arranque, di en voz alta cada tarea con polvo y su renglón, y suma las horas de quien haga más de una. Después ve a revisar las etiquetas de los filtros de los colectores." },

      { type: "download", title: "Tarjeta de referencia rápida de la Tabla 1", file: "jobaids/table1-quick-reference.html", pdf: "jobaids/pdf/table1-quick-reference.pdf",
        desc: "Al frente: los renglones que usa Riverside, con controles y respiradores para 4 horas o menos y más de 4 horas. Atrás: la regla de varias tareas, las notas sobre interiores y agua, y qué hacer cuando estás fuera de la tabla." },

      { type: "continue" }
    ]}
  ],

  kc: { title: "Repaso de conocimientos: Tabla 1", questions: [
    { id: "m2-kc1", question: "Un trabajador usa una sierra de empuje (walk-behind saw) con agua integrada para cortar juntas en una losa cerrada del Nivel 1 durante 2 horas. ¿Qué respirador exige la Tabla 1?", options: [
      { text: "Ninguno, porque es menos de 4 horas", correct: false, fb: "Esa es la respuesta para exteriores. En interiores o lugares cerrados, las sierras de empuje necesitan APF 10 sin importar cuánto dure." },
      { text: "APF 10", correct: true, fb: "Correcto. Sierras de empuje en interiores o en un área cerrada: APF 10 en las dos columnas." },
      { text: "APF 25", correct: false, fb: "APF 25 solo aparece en el renglón de la esmeriladora para remoción de mortero, por más de 4 horas." }],
      explain: "Tabla 1 (iv), sierras de empuje: agua integrada a la hoja; en exteriores, ninguno; en interiores o lugar cerrado, APF 10 para 4 horas o menos y para más de 4 horas.", cite: "1926.1153(c)(1) Table 1 (iv)" },
    { id: "m2-kc2", question: "¿Qué colector de polvo cumple con la Tabla 1 para una esmeriladora de rejuntado (tuckpointing) con disco de 5 pulgadas?", options: [
      { text: "Cualquier aspiradora común con una manguera que le quede a la cubierta", correct: false, fb: "Aplican las especificaciones de flujo de aire y de filtro." },
      { text: "Al menos 125 cfm, un filtro con eficiencia del 99 % o más, y un preseparador ciclónico o mecanismo de limpieza del filtro", correct: true, fb: "Correcto: 25 cfm por pulgada de disco, filtro del 99 %, ciclón o limpieza del filtro." },
      { text: "Una aspiradora HEPA; el flujo de aire no importa", correct: false, fb: "El flujo de aire sí importa: 25 cfm por pulgada de diámetro del disco." }],
      explain: "Tabla 1 (xi): cubierta y sistema de recolección de polvo que dé 25 cfm o más por pulgada de diámetro del disco, filtro con eficiencia del 99 % o más, y un preseparador ciclónico o mecanismo de limpieza del filtro.", cite: "1926.1153(c)(1) Table 1 (xi)" },
    { id: "m2-kc3", question: "En un mismo turno, Dee hace 3 horas de corte en húmedo con sierra portátil afuera y 2 horas de esmerilado adentro con cubierta y colector. ¿Qué columna aplica?", options: [
      { text: "4 horas o menos para cada una, porque cada tarea es de menos de 4", correct: false, fb: "Las tareas de la Tabla 1 de un turno se suman." },
      { text: "Más de 4 horas para cada tarea, porque el total es de 5 horas", correct: true, fb: "Correcto. APF 10 para la sierra afuera por más de 4, y APF 10 para la esmeriladora adentro por más de 4." },
      { text: "Más de 4 horas solo para la tarea más larga", correct: false, fb: "Cuando el total sumado pasa de 4 horas, cada tarea usa la columna de más de 4 horas." }],
      explain: "1926.1153(c)(3): cuando un empleado hace más de una tarea de la Tabla 1 en un turno y la duración total es de más de cuatro horas, la protección respiratoria de cada tarea es la de la columna de más de cuatro horas.", cite: "1926.1153(c)(3)" },
    { id: "m2-kc4", question: "La cuadrilla de Wes esmerila con una cubierta conectada a una aspiradora común de bolsa sin clasificación de filtro. ¿Qué es cierto?", options: [
      { text: "Están en la Tabla 1 porque las esmeriladoras manuales aparecen en la lista", correct: false, fb: "No basta con aparecer en la lista: cada parte del renglón se tiene que cumplir completa y correctamente." },
      { text: "Están fuera de la Tabla 1 hasta que el colector cumpla las especificaciones; mientras tanto, el empleador tiene que cumplir con el PEL y evaluar la exposición", correct: true, fb: "Correcto. Arregla el colector para volver a la tabla." },
      { text: "Están bien si usan APF 10", correct: false, fb: "Un respirador no compensa un control de ingeniería que falta en el renglón." }],
      explain: "Cumplir con la Tabla 1 exige aplicar completa y correctamente los controles indicados. Si no, aplica 1926.1153(d): PEL de 50 µg/m³ y una evaluación de la exposición.", cite: "1926.1153(c)(1); 1926.1153(d)" }
  ] }
});
