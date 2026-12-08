/* ==========================================================================
   Module 4 — Leading the crew: subs, respirators, medical, training (15 min · Storyline)
   Decide first: the branching crew talk with Wes (flooring sub) and Marco.
   Then respirators under 1910.134, medical surveillance (30+ days/yr), training,
   HazCom and records. Ray's dust thread resolves here. Voice: Tasha, first person.
   Facts: docs/silica-cp/BUILD-SPEC.md §7 only.
   Spanish edition (silica-cp-es).
   ========================================================================== */
COURSE.addModule({
  id: "m4", num: 4, title: "Dirigir a la cuadrilla: subcontratistas, respiradores, vigilancia médica y capacitación", minutes: 15,
  build: "Storyline",
  tagline: "El plan solo funciona si la gente que está cerca del polvo lo sigue. Lograr eso es el trabajo.",
  hero: "img_m4_hero",
  objectives: [
    "Mantenerte firme cuando un subcontratista o una cuadrilla rechaza los controles de sílice por presión del calendario, usando la ruta de la Tabla 1 que le queda al trabajo.",
    "Explicar cómo funcionan los respiradores dentro de un programa bajo 1910.134 y cuándo hay que ofrecer vigilancia médica (respirador requerido 30 días o más al año).",
    "Nombrar en qué se debe capacitar a cada trabajador expuesto, incluido el nombre de la persona competente, y dónde entran la comunicación de peligros y los registros de sílice."
  ],
  citations: ["29 CFR 1926.1153(b)", "29 CFR 1926.1153(c)(1) Table 1 (xii), (xiii)", "29 CFR 1926.1153(e)", "29 CFR 1926.1153(g)(1)(iv)", "29 CFR 1926.1153(g)(4)",
              "29 CFR 1926.1153(h)", "29 CFR 1926.1153(i)", "29 CFR 1926.1153(j)", "29 CFR 1910.134", "29 CFR 1910.1200", "29 CFR 1910.1020"],
  jobAids: [
    { title: "Guiones para hablar con la cuadrilla", file: "jobaids/crew-talk-scripts.html", pdf: "jobaids/pdf/crew-talk-scripts.pdf",
      desc: "Respuestas palabra por palabra para el subcontratista que rechaza los controles, el \"nomás por hoy\", la barba y el respirador, y el barrido en seco. Además, una charla de seguridad de 5 minutos sobre sílice." },
    { title: "Hoja de firma de verificación en campo", file: "jobaids/field-verification-signoff.html", pdf: "jobaids/pdf/field-verification-signoff.pdf",
      desc: "Las siete tareas de campo que tu gerente de seguridad te ve hacer antes de designarte como persona competente en sílice." }
  ],
  lessons: [

    /* ------------------------------------------------------------------ */
    { id: "m4-l1", title: "Decide primero: Wes dice que sin agua", minutes: 6, blocks: [
      { type: "hero", kicker: "Módulo 4 · Dirigir a la cuadrilla", title: "Subcontratistas, respiradores, vigilancia médica y capacitación",
        text: "Saberte la Tabla 1 es la mitad fácil. La mitad difícil es el subcontratista con prisa que te dice que no.",
        media: "img_m4_hero",
        narration: "Módulo cuatro. Saberte la Tabla 1 es la mitad fácil. La mitad difícil es un subcontratista con prisa que te mira y te dice que no. Empecemos por ahí.",
        sb: { visual: "Foto a sangre completa: cuadrilla en una reunión de arranque, todos con casco, chaleco de alta visibilidad y lentes de seguridad.", search: "construction foreman talking with subcontractor", build: "Rise: bloque de banner." } },

      { type: "quote", speaker: "wes", mood: "pushback",
        text: "Hoy vamos a esmerilar los altos de la losa. En seco. El agua me arruina las lecturas de humedad, y ya no me quedan días.",
        narration: "Hoy vamos a esmerilar los altos de la losa. En seco. El agua me arruina las lecturas de humedad, y ya no me quedan días." },

      { type: "scenario", id: "m4-crew-talk", title: "Hablar con la cuadrilla: el subcontratista de pisos y el calendario", scored: true, kicker: "Conversación con puntaje",
        intro: "Nivel 1, 7:10 a. m. La cuadrilla de Wes tiene dos esmeriladoras manuales de 5 pulgadas y una esmeriladora de piso de empuje. Seis horas de esmerilado, adentro. La clínica de al lado está abierta, con tomas de aire en la pared que da hacia ti. Cinco decisiones. Cada una tiene puntaje.",
        start: "w1",
        narration: "Nivel uno, siete y diez de la mañana. Wes tiene seis horas de esmerilado, adentro, y la clínica de al lado está abierta con pacientes. Cinco decisiones. Cada una tiene puntaje. Wes no es el malo. Nomás no sabe que hay una manera de hacerlo sin agua.",
        sb: { visual: "Simulación de diálogo: Wes (pose de resistencia) junto a una esmeriladora manual y una aspiradora común en la losa del Nivel 1; Marco por radio más adelante.", search: "concrete floor grinding dust extractor; flooring contractor", build: "Storyline: 5 diapositivas de decisión (w1–w5) + 3 diapositivas de resultado. Variable M4_Score (número, +score por cada opción). Los estados de los personajes Wes y Marco cambian según la opción. Capa de repaso: tabla de decisiones, puntaje, área y comprobante." },
        nodes: {
          w1: { speaker: "wes",
            text: "\"En seco. El agua me arruina las lecturas de humedad y el adhesivo no pega. Ya no me quedan días.\" Su trabajador ya está conectando una esmeriladora sin cubierta.",
            choices: [
              { text: "\"No necesitas agua. Adentro, la Tabla 1 pide cubierta y colector de polvo en esas esmeriladoras manuales. Ni una gota en tu losa.\"", next: "w2", tone: "good", score: 10, area: "Tabla 1",
                cite: "1926.1153(c)(1) Table 1 (xii)",
                fb: "Le resolviste su problema de verdad. Para esmeriladoras manuales adentro, la ruta de la Tabla 1 es cubierta más colector. La opción con agua es solo para afuera." },
              { text: "\"Sin agua, no. Esa es la regla.\"", next: "w2", tone: "ok", score: 4, area: "Tabla 1",
                cite: "1926.1153(c)(1) Table 1 (xii)",
                fb: "Regla equivocada, y ahora es un pleito. Adentro, la Tabla 1 ni siquiera menciona agua para esmeriladoras manuales. Pide cubierta y colector de polvo." },
              { text: "\"Tu cuadrilla, tu decisión. Nomás que sea rápido.\"", next: "w1x", tone: "bad", score: 0, area: "Autoridad",
                cite: "1926.1153(b) \"competent person\"; (g)(1)(iv)",
                fb: "Esmerilar en seco rápido igual hace una nube. Y se va hacia mi cuadrilla y hacia la clínica." }
            ] },
          w1x: { speaker: "narrator",
            text: "Cuatro minutos después, el área está gris. Dee está resanando a 30 pies, tosiendo. La nube va rodando hacia la puerta abierta del lado de la clínica.",
            choices: [
              { text: "Ve, para la esmeriladora y busca a Wes: \"Esto no nos sirve a ninguno de los dos. Dame dos minutos, tengo una manera de que tu losa quede seca.\"", next: "w2", tone: "ok", score: 4, area: "Autoridad",
                cite: "1926.1153(b) \"competent person\"",
                fb: "Te recuperaste. Primero paras la exposición, luego ofreces la solución. La próxima vez sale más barato empezar por ahí." }
            ] },
          w2: { speaker: "wes",
            text: "\"¿Cubiertas? Mis muchachos usan aspiradoras comunes. Las cubiertas están en el taller. No voy a cruzar toda la ciudad.\"",
            choices: [
              { text: "\"Una aspiradora común no sirve. El colector necesita 25 cfm por pulgada de disco, un filtro del 99 % y un ciclón o limpieza del filtro. Sal tiene dos extractores que cumplen, y tenemos cubiertas en la bodega. Veinte minutos.\"", next: "w3", tone: "good", score: 10, area: "Tabla 1",
                cite: "1926.1153(c)(1) Table 1 (xii)",
                fb: "Números exactos y una solución con tiempo. Disco de cinco pulgadas por 25 son 125 cfm. Esa es la especificación, no una adivinanza." },
              { text: "\"Por ahora las aspiradoras comunes están bien. Nomás conéctalas.\"", next: "w3", tone: "ok", score: 3, area: "Tabla 1",
                cite: "1926.1153(c)(1); (d)",
                fb: "Una aspiradora común de bolsa no cumple con la especificación del colector. Ahora estás fuera de la Tabla 1, y el plan no dice nada de monitoreo de la exposición." },
              { text: "\"Entonces dales mascarillas contra polvo a tus muchachos y que le sigan.\"", next: "w3", tone: "bad", score: 0, area: "Controles primero",
                cite: "1926.1153(c)(1); (e)",
                fb: "Una mascarilla no es un control. La Tabla 1 pide primero la cubierta y el colector, y el respirador va encima de eso." }
            ] },
          w3: { speaker: "wes",
            text: "\"Está bien. Extractores y cubiertas. Pero vamos a esmerilar seis horas. ¿Mis muchachos también necesitan respirador?\"",
            choices: [
              { text: "\"Más de cuatro horas adentro, sí: APF 10, como una media cara con filtros P100. Tu programa de respiradores lo cubre: evaluación médica, prueba de ajuste y capacitación. La de empuje con su propio colector no necesita.\"", next: "w4", tone: "good", score: 10, area: "Respiradores",
                cite: "1926.1153(c)(1) Table 1 (xii), (xiii); 1910.134",
                fb: "Bien en las dos. Esmerilado manual adentro por más de 4 horas necesita APF 10. La esmeriladora de piso de empuje con un colector que cumple no necesita." },
              { text: "\"No. El extractor se encarga.\"", next: "w4", tone: "ok", score: 3, area: "Respiradores",
                cite: "1926.1153(c)(1) Table 1 (xii)",
                fb: "Cierto para 4 horas o menos. Con seis horas adentro, las esmeriladoras manuales necesitan APF 10." },
              { text: "\"Agarren lo que haya en la caja de herramientas. Es nomás polvo, no hace falta prueba de ajuste.\"", next: "w4", tone: "bad", score: 0, area: "Respiradores",
                cite: "1926.1153(e)(2); 1910.134",
                fb: "Un respirador solo funciona dentro de un programa: evaluación médica, prueba de ajuste, capacitación. Adivinar con lo que hay en la caja no es un programa." }
            ] },
          w4: { speaker: "marco",
            text: "Marco por radio: \"Tasha, deja que los de pisos sigan hoy. Lo de las aspiradoras lo arreglamos mañana. El recorrido con el dueño es el jueves.\"",
            choices: [
              { text: "\"Marco, las tomas de aire de la clínica dan a esta área y el dueño dijo nada de polvo. Esmerilar en seco lo mete en su aire y en cada ducto que colgamos. Eso es retrabajo y una llamada del dueño. Veinte minutos y queda bien hecho.\"", next: "w5", tone: "good", score: 10, area: "Escalar",
                cite: "1926.1153(g)(1)(iv)",
                fb: "Le hablaste a Marco en su idioma: el dueño, el retrabajo, el recorrido del jueves. Y llegaste con un tiempo." },
              { text: "\"OSHA dice que no. 1926.1153. Yo no lo autorizo.\"", next: "w5", tone: "ok", score: 4, area: "Escalar",
                cite: "1926.1153(c)(1)",
                fb: "Regla correcta, argumento débil. Un número de cita no mueve a un superintendente con recorrido del dueño el jueves." },
              { text: "\"Está bien. Nomás por hoy.\"", next: "endBad", tone: "bad", score: 0, area: "Escalar",
                cite: "1926.1153(b) \"competent person\"; (g)(4)",
                fb: "\"Nomás por hoy\" son seis horas de polvo para todos en el Nivel 1, y para la clínica de al lado." }
            ] },
          w5: { speaker: "tasha",
            text: "Los extractores ya están prendidos. Una última cosa antes de que empiecen: Dee tiene que resanar en esa área, y dos electricistas están jalando cable a 20 pies.",
            choices: [
              { text: "Acordona el área de esmerilado y ponle letreros. Pasa el resane de Dee al piso de arriba esta mañana, manda a los electricistas al lado este y pon el extractor de aire para que sople lejos de la clínica.", next: "endGood", tone: "good", score: 10, area: "Restringir el acceso",
                cite: "1926.1153(g)(1)(iv); (c)(2)(i)",
                fb: "Menos gente en el polvo, y menos polvo en el aire. Restringir el acceso incluye el polvo de otro empleador." },
              { text: "Diles a todos los que están cerca que se mantengan alejados.", next: "endOk", tone: "ok", score: 5, area: "Restringir el acceso",
                cite: "1926.1153(g)(1)(iv)",
                fb: "Mejor que nada, pero \"aléjense\" no es un límite. Acordónalo, ponle letreros, mueve el trabajo." },
              { text: "Que Dee vaya barriendo detrás de ellos. Así se ahorra un paso después.", next: "endOk", tone: "bad", score: 0, area: "Limpieza",
                cite: "1926.1153(f)(1); (g)(1)(iv)",
                fb: "Acabas de meter a la aprendiz en el polvo, con una escoba. Cuando termine el esmerilado, aspira el polvo con HEPA, desde afuera del límite." }
            ] },
          endGood: { end: true, outcome: "good", title: "Esmerilado a las 2:00, losa seca, clínica limpia",
            text: "Wes pierde 20 minutos y conserva sus lecturas de humedad. El área está acordonada y con letreros, nadie más está adentro y en la clínica ni lo huelen. Wes pide prestados los extractores para mañana también.",
            cite: "1926.1153(c)(1) Table 1 (xii); (g)(1)(iv)" },
          endOk: { end: true, outcome: "ok", title: "Controles puestos, pero gente en el polvo",
            text: "Las esmeriladoras tienen cubierta y los extractores funcionan. Pero nadie marcó un límite, y la gente pasa por ahí todo el día. Los controles reducen el polvo. Restringir el acceso reduce la gente que lo respira.",
            cite: "1926.1153(g)(1)(iv)" },
          endBad: { end: true, outcome: "bad", title: "Seis horas de esmerilado en seco",
            text: "A las 8:00 el área está gris. A las 10:00 la clínica le llama al dueño, y el dueño le llama a Marco. El jueves lo pasas limpiando ductos en vez de recorrer la obra con el dueño. La próxima vez, ofrece la solución antes de que el calendario decida por ti.",
            cite: "1926.1153(c)(1); (g)(4)" }
        } },

      { type: "tabs",
        items: [
          { title: "Lo que convenció a Wes", body: "Resolverle su problema de verdad. Necesitaba la losa seca, y adentro la ruta de la Tabla 1 para esmeriladoras es cubierta más colector, nada de agua. Y una solución que podía tener en 20 minutos." },
          { title: "Lo que convenció a Marco", body: "La clínica abierta del dueño, el retrabajo en ductos nuevos, el recorrido del dueño el jueves. Y una solución con tiempo." },
          { title: "Tu autoridad", body: "La persona competente puede identificar peligros de sílice existentes y previsibles, y tiene autoridad para tomar medidas correctivas inmediatas. Ese es el trabajo. <cite>1926.1153(b)</cite>" }
        ],
        narration: "Esto es lo que funcionó. Wes cedió cuando le resolví su problema de verdad: una losa seca. Marco cedió por el dueño, el retrabajo y una solución con tiempo. Y la autoridad para arreglarlo está escrita en la definición de mi trabajo.",
        sb: { visual: "Tres pestañas con íconos: llave, reloj, gafete.", search: "superintendent radio construction", build: "Rise: bloque de pestañas (3)." } },

      { type: "callout", variant: "field-check", title: "Revisión en campo", input: true,
        body: "¿Qué subcontratista de tu obra es el que más seguro te diría \"hoy no\" a los controles de sílice? ¿Qué necesita de verdad: una losa seca, una fecha, una herramienta? Escribe la solución que le ofrecerías.",
        narration: "Revisión en campo. ¿Qué subcontratista de tu obra es el que más seguro te diría hoy no? ¿Qué necesita de verdad? Escribe la solución que le ofrecerías." },

      { type: "continue", label: "Respiradores y vigilancia médica" }
    ] },

    /* ------------------------------------------------------------------ */
    { id: "m4-l2", title: "Respiradores y vigilancia médica", minutes: 5, blocks: [
      { type: "text", heading: "Un respirador es un programa, no una mascarilla",
        body: ["Cuando la Tabla 1 o tu plan piden respirador, viene con un programa escrito de protección respiratoria bajo 1910.134. <cite>1926.1153(e)</cite>",
               "Eso quiere decir evaluación médica, prueba de ajuste para piezas faciales ajustadas, capacitación y un respirador adecuado para el trabajo."],
        narration: "Cuando la Tabla 1 o el plan piden respirador, no sale de la caja de herramientas. Viene con un programa escrito de protección respiratoria. Eso quiere decir evaluación médica, prueba de ajuste para piezas faciales ajustadas, capacitación y un respirador adecuado para el trabajo." },

      { type: "dialogue", title: "Ray y la barba",
        lines: [
          { speaker: "ray", text: "¿Prueba de ajuste? Tengo esta barba desde el 98. No me la voy a rasurar por un pedazo de hule." },
          { speaker: "tasha", text: "Nadie te lo está pidiendo. Pero una mascarilla ajustada no sella sobre la barba, así que no te protege." },
          { speaker: "ray", text: "¿Entonces qué, me quedo sentado?" },
          { speaker: "tasha", text: "No. Jordan tiene PAPR de capucha holgada. No necesitan sello y cubren APF 10 y 25. La barba se queda." },
          { speaker: "ray", text: "...Mira nomás. Está bien. Consígueme uno." }
        ],
        narration: "¿Prueba de ajuste? Tengo esta barba desde el noventa y ocho. No me la voy a rasurar por un pedazo de hule. Nadie te lo está pidiendo. Pero una mascarilla ajustada no sella sobre la barba, así que no te protege. ¿Entonces qué, me quedo sentado? No. Jordan tiene P A P R de capucha holgada. No necesitan sello y cubren A P F diez y veinticinco. La barba se queda. Mira nomás. Está bien. Consígueme uno.",
        sb: { visual: "Diálogo: Ray (brazos cruzados, con barba) y Tasha; el último cuadro muestra un PAPR de capucha holgada sobre la compuerta de la camioneta.", search: "powered air purifying respirator loose fitting hood construction", build: "Storyline: diálogo, avanzar con clic. Alternativa en Rise: bloques de cita en secuencia." } },

      { type: "callout", variant: "receipt", title: "El comprobante", cite: "1910.134(g)(1)(i)",
        body: "Las piezas faciales ajustadas no se pueden usar con vello facial que quede entre el sello y la cara. Respeta la barba. Cambia el respirador, no a la persona: un PAPR holgado no necesita sello.",
        narration: "Una pieza facial ajustada no se puede usar con vello facial en el sello. Respeta la barba. Cambia el respirador, no a la persona." },

      { type: "accordion",
        items: [
          { title: "Quién recibe vigilancia médica", body: "Todo trabajador al que la norma de sílice le exija usar respirador 30 días o más al año. Se ofrece sin costo, en un horario y lugar razonables. <cite>1926.1153(h)(1)</cite>" },
          { title: "Cuándo", body: "Dentro de los 30 días de la primera asignación, a menos que haya tenido un examen que cuente en los últimos tres años. Después, por lo menos cada tres años, o antes si el médico lo indica. <cite>1926.1153(h)(2)–(3)</cite>" },
          { title: "Qué incluye", body: "Historial médico y laboral, un examen físico enfocado en los pulmones, una radiografía de tórax, una prueba de respiración (espirometría), una prueba de tuberculosis (TB) en el primer examen y cualquier otra cosa que el profesional considere necesaria. <cite>1926.1153(h)(2)</cite>" },
          { title: "Qué ve el empleador", body: "El trabajador recibe el informe completo. El empleador recibe una opinión corta: la fecha, que el examen cumplió con la norma y cualquier límite para usar respirador. Más que eso, solo con el permiso por escrito del trabajador. <cite>1926.1153(h)(5)–(6)</cite>" }
        ],
        narration: "Vigilancia médica, cuatro cosas. Quién: cualquiera a quien la norma le exija usar respirador treinta días o más al año. Cuándo: dentro de los treinta días de la asignación, a menos que haya tenido un examen que cuente en los últimos tres años, y luego cada tres años. Qué: historial, un examen físico de los pulmones, radiografía de tórax, una prueba de respiración y una prueba de tuberculosis en el primer examen. Y privacidad: el empleador solo recibe una opinión corta, a menos que el trabajador autorice más.",
        sb: { visual: "Acordeón con íconos: persona, calendario, estetoscopio, candado.", search: "occupational health clinic spirometry", build: "Rise: acordeón (4)." } },

      { type: "sort", id: "m4-medsurv", title: "¿La norma exige ofrecer vigilancia médica?",
        prompt: "Cuenta los días de este año en que la norma de sílice exige respirador. Toca a cada trabajador y luego toca una categoría.",
        buckets: [
          { id: "yes", label: "Sí: ofrécela", hint: "Respirador requerido, 30 días o más al año" },
          { id: "no", label: "No se activa (todavía)", hint: "Menos de 30 días, o no se requiere respirador" }
        ],
        items: [
          { text: "El esmerilador de Wes: esmerilado manual con cubierta adentro, 6 horas al día, unos 60 días este año.", bucket: "yes",
            fb: "Más de 4 horas adentro quiere decir APF 10, en unos 60 días. Ofrécela dentro de los 30 días de la asignación. <cite>1926.1153(h)(1)</cite>" },
          { text: "Dee: sierra manual en húmedo adentro, 2 horas al día, unos 40 días este año.", bucket: "yes",
            fb: "Las sierras manuales adentro necesitan APF 10 aunque sean 4 horas o menos. 40 días pasa de 30. <cite>Table 1 (ii); (h)(1)</cite>" },
          { text: "Albañil haciendo rejuntado (tuckpointing) en la clínica, 3 horas al día, 20 días este año.", bucket: "no",
            fb: "Se exige APF 10, pero se espera que el trabajo lo necesite solo 20 días este año. Si cambia el calendario y lo van a necesitar 30 días o más, ofrece la vigilancia en ese momento. <cite>1926.1153(h)(1)</cite>" },
          { text: "Sal: taladro sacanúcleos montado en base, con agua, casi todo el año.", bucket: "no",
            fb: "La Tabla 1 no exige respirador para un taladro sacanúcleos montado en base con agua, así que no hay días requeridos que contar. <cite>Table 1 (vi)</cite>" },
          { text: "Ray usa un PAPR por gusto en los días de perforación en húmedo de Sal.", bucket: "no",
            fb: "El uso voluntario no cuenta para los 30 días. Lo que la activa es el uso que exige la norma. <cite>1926.1153(h)(1)</cite>" },
          { text: "Ayudante con martillo neumático afuera, con agua, 2 horas al día, 50 días.", bucket: "no",
            fb: "Afuera y por 4 horas o menos, la Tabla 1 no exige respirador para un martillo neumático con agua. <cite>Table 1 (x)</cite>" }
        ],
        narration: "Clasifica a la cuadrilla. Para cada persona, cuenta los días en que la norma de sílice exige respirador. Si son treinta o más en un año, se ofrece vigilancia médica.",
        sb: { visual: "Seis tarjetas de trabajadores con avatares e íconos de herramientas; dos contenedores.", search: "construction worker respirator", build: "Storyline: arrastrar y soltar, 6 elementos, 2 destinos; capa de retroalimentación por elemento. Variable M4_MedSort." } },

      { type: "continue", label: "Capacitación, comunicación de peligros y registros" }
    ] },

    /* ------------------------------------------------------------------ */
    { id: "m4-l3", title: "Capacitación, comunicación de peligros y registros", minutes: 4, blocks: [
      { type: "accordion",
        items: [
          { title: "Lo que todo trabajador expuesto debe saber", body: "Los peligros para la salud. Las tareas de esta obra que hacen polvo de sílice. Los controles, prácticas de trabajo y respiradores que usamos. Lo que dice la norma de sílice. Quién es la persona competente. Para qué sirve la vigilancia médica. <cite>1926.1153(i)(2)(i)</cite>" },
          { title: "Comunicación de peligros", body: "La sílice entra en el programa de comunicación de peligros: etiquetas y hojas de datos de seguridad (SDS) disponibles, y capacitación sobre cáncer, efectos en los pulmones, en el sistema inmunológico y en los riñones. <cite>1926.1153(i)(1); 1910.1200</cite>" },
          { title: "Registros", body: "Los resultados del monitoreo del aire, los datos objetivos y los registros de vigilancia médica se guardan y se ponen a disposición según 1910.1020. Los trabajadores pueden pedir una copia de la norma sin costo. <cite>1926.1153(j); (i)(2)(ii)</cite>" }
        ],
        narration: "La capacitación, en palabras sencillas. Cada trabajador expuesto tiene que poder decirte los peligros para la salud, qué tareas de aquí hacen polvo de sílice, qué hacemos al respecto, qué dice la norma, quién es la persona competente y para qué sirve la vigilancia médica. ¿Esa de la persona competente? Eres tú. Asegúrate de que sepan tu nombre.",
        sb: { visual: "Acordeón con íconos: birrete, etiqueta, carpeta.", search: "construction toolbox talk", build: "Rise: acordeón (3)." } },

      { type: "mcq", id: "m4-train-cp",
        question: "Dee saca todo bien en el examen de efectos a la salud y de la Tabla 1. Cuando le preguntan quién es la persona competente en sílice de la obra, se encoge de hombros. ¿Está completa su capacitación?",
        options: [
          { text: "No. Los trabajadores tienen que saber quién es la persona competente.", correct: true, fb: "Correcto. Es una de las seis cosas que todo trabajador expuesto tiene que saber. Di tu nombre en cada reunión de arranque hasta que se cansen de oírlo." },
          { text: "Sí. Lo que cuenta es conocer los peligros y los controles.", correct: false, fb: "Casi, pero quién es la persona competente también está en la lista." },
          { text: "Sí, siempre que el nombre de la persona competente esté en el plan escrito.", correct: false, fb: "El plan no basta. Cada trabajador tiene que saberlo." }
        ],
        explain: "Cada trabajador expuesto debe poder demostrar que conoce los peligros, las tareas, los controles, la norma, quién es la persona competente y la vigilancia médica.",
        cite: "1926.1153(i)(2)(i)(E)",
        narration: "Una rápida. Dee conoce los peligros y la Tabla 1, pero no te sabe decir quién es la persona competente. ¿Está completa su capacitación?",
        sb: { visual: "Avatar de Dee con un signo de interrogación; tres tarjetas de respuesta.", search: "n/a", build: "Rise: repaso de conocimientos (opción múltiple) con retroalimentación por opción." } },

      { type: "quote", speaker: "ray", mood: "serious",
        text: "El doctor quiere volver a ver mi radiografía. Seguro no es nada. Pero ya no le voy a decir a Dee que cortar en seco nunca le hizo daño a nadie. No lo sé. Nadie lo sabe hasta que ya es tarde.",
        narration: "El doctor quiere volver a ver mi radiografía. Seguro no es nada. Pero ya no le voy a decir a Dee que cortar en seco nunca le hizo daño a nadie. No lo sé. Nadie lo sabe hasta que ya es tarde." },

      { type: "toolbox", id: "m4-toolbox", title: "Arma tu charla de seguridad: cinco minutos sobre sílice",
        stories: [
          { id: "wes", label: "Wes y la losa seca", text: "Wes quería esmerilar en seco el Nivel 1 porque el agua le iba a arruinar las lecturas de humedad. Resultó que nunca necesitó agua. Las cubiertas y unos extractores de polvo de verdad mantuvieron su losa seca y el polvo fuera de la clínica de al lado." },
          { id: "ray", label: "Los cuarenta años de Ray", text: "Ray cortó en seco cuarenta años y se sentía bien. Luego el doctor quiso volver a ver su radiografía de tórax. Las enfermedades por sílice aparecen años después del polvo. Sentirte bien hoy no te dice nada." },
          { id: "dee", label: "Dee y la escoba", text: "Dee iba barriendo detrás de todos con una escoba. Ella era la que respiraba el polvo que nadie reclamaba. Ahora la cuadrilla usa aspiradora HEPA y barrido en húmedo, y Dee ya no es la última en la nube." }
        ],
        hazards: [
          { id: "see", label: "El polvo que no ves", text: "El polvo que te hace daño es demasiado chico para verlo. Un área que se ve limpia puede estar por encima del límite. Por eso usamos los controles siempre, no nomás cuando se ve polvo." },
          { id: "table1", label: "Controles en cada herramienta", text: "Cada herramienta que corta, perfora o esmerila aquí tiene un control de la Tabla 1: agua a la hoja, o cubierta y un extractor de polvo de verdad. Si se para el agua o se tapa la aspiradora, se para la herramienta." },
          { id: "sweep", label: "Nada de barrer en seco ni sopletear", text: "Barrer en seco y el aire comprimido vuelven a meter el polvo al aire. Barre en húmedo o usa aspiradora HEPA. Nadie se sopletea la ropa con la manguera de aire." },
          { id: "resp", label: "Respiradores que ajustan", text: "Cuando el plan pide respirador, es uno para el que ya te hicieron la prueba de ajuste y la evaluación médica. Si tienes barba, pide un PAPR holgado." }
        ],
        commitments: [
          { id: "c1", label: "Revisa el control antes de cortar", text: "Desde hoy: antes de cualquier corte, perforación o esmerilado, revisa que el agua llegue a la hoja o que el extractor jale. Sin control, no se corta." },
          { id: "c2", label: "Nada de barrer en seco", text: "Desde hoy: nada de escobas en el polvo de sílice. Aspiradora HEPA o barrido en húmedo, siempre." },
          { id: "c3", label: "Acordónalo", text: "Desde hoy: cada área de esmerilado o corte se acordona y lleva letreros, y nadie trabaja donde le llega el polvo de otro." },
          { id: "c4", label: "Sabe a quién llamar", text: "Desde hoy: si un control no funciona, paras y me llamas. Yo soy la persona competente en sílice de esta obra." }
        ],
        narration: "Tu herramienta para el lunes. Cinco minutos, tres partes: una historia, un peligro y un compromiso. Escoge uno de cada uno y la herramienta te escribe la charla. Léela en voz alta una vez antes de darla.",
        sb: { visual: "Tres columnas de botones de opción; el guion aparece en una tabla con clip con un botón para copiar.", search: "toolbox talk construction crew", build: "Storyline: tres grupos de selección única → variables de texto Story, Hazard, Commitment; la capa del guion las une. Alternativa en Rise: descargar los guiones para hablar con la cuadrilla." } },

      { type: "video", media: "vid_m4",
        caption: "Los respiradores y la sílice en la obra (video en inglés).",
        watchFor: "Fíjate cómo se pone y se revisa el respirador. ¿Tu cuadrilla lo haría igual?",
        narration: "Fíjate cómo se pone el respirador y cómo se revisa. ¿Tu cuadrilla lo haría igual?",
        sb: { visual: "Video de YouTube incrustado con imagen de portada.", search: "n/a (web video)", build: "Rise: bloque Multimedia > Embed (insertar)." } },

      { type: "download", title: "Guiones para hablar con la cuadrilla",
        desc: "Respuestas palabra por palabra para el subcontratista que rechaza los controles, el \"nomás por hoy\", la barba y el barrido en seco. Además, una charla de 5 minutos sobre sílice.",
        file: "jobaids/crew-talk-scripts.html", pdf: "jobaids/pdf/crew-talk-scripts.pdf" },
      { type: "download", title: "Hoja de firma de verificación en campo",
        desc: "Las siete tareas que tu gerente de seguridad te ve hacer antes de designarte.",
        file: "jobaids/field-verification-signoff.html", pdf: "jobaids/pdf/field-verification-signoff.pdf" },

      { type: "callout", variant: "monday", title: "Para el lunes",
        body: "Da una charla de cinco minutos sobre sílice y di tu nombre como persona competente. Pídele a Jordan la lista de todos los que tienen que usar respirador, y calcula los días de respirador requerido de cada uno en el año. A quien se espere que llegue a 30, se le ofrece vigilancia médica.",
        narration: "Para el lunes. Da una charla de cinco minutos sobre sílice, y di tu nombre como persona competente. Luego pídele a Jordan la lista de todos los que tienen que usar respirador, y cuenta sus días hacia los treinta." }
    ] }
  ],

  kc: { title: "Repaso de conocimientos: dirigir a la cuadrilla", questions: [
    { question: "La cuadrilla de Wes va a esmerilar los altos de la losa adentro durante seis horas con esmeriladoras manuales de 5 pulgadas. Él se niega a usar agua. ¿Qué pide la Tabla 1?",
      options: [
        { text: "Cubierta y colector de polvo (por lo menos 125 cfm para un disco de 5 pulgadas, filtro del 99 %, ciclón o limpieza del filtro), más respiradores APF 10", correct: true, fb: "Correcto. Adentro, la ruta para esmeriladoras manuales es cubierta más colector. Más de 4 horas adentro agrega APF 10." },
        { text: "Agua integrada a la superficie de esmerilado, sin respirador", correct: false, fb: "La opción con agua para esmeriladoras manuales es solo para afuera." },
        { text: "Una aspiradora común en la cubierta y sin respirador", correct: false, fb: "Una aspiradora común no cumple con la especificación del colector, y seis horas adentro necesitan APF 10." }
      ],
      explain: "Tabla 1 (xii): cubierta y recolección de polvo con 25 cfm por pulgada de disco, filtro del 99 % y ciclón o limpieza del filtro. Adentro, más de 4 horas: APF 10.",
      cite: "1926.1153(c)(1) Table 1 (xii)" },
    { question: "¿A qué trabajador hay que ofrecerle vigilancia médica?",
      options: [
        { text: "A alguien a quien la norma le exige usar respirador 35 días este año", correct: true, fb: "Correcto. 30 días o más de uso requerido la activan." },
        { text: "A alguien que usa respirador por gusto todos los días", correct: false, fb: "El uso voluntario no cuenta para activarla." },
        { text: "A cualquiera que trabaje cerca de sílice, se exija o no respirador", correct: false, fb: "Lo que la activa es el uso requerido de respirador, 30 días o más al año." }
      ],
      explain: "La vigilancia médica se ofrece a cada trabajador al que la norma le exige usar respirador 30 días o más al año.",
      cite: "1926.1153(h)(1)" },
    { question: "Ray tiene barba completa. Su tarea necesita APF 10. ¿Qué es lo correcto?",
      options: [
        { text: "Darle un PAPR holgado dentro del programa de respiradores", correct: true, fb: "Correcto. No necesita sello, y la barba se queda." },
        { text: "Hacerle la prueba de ajuste con una media cara sobre la barba y apretar bien las correas", correct: false, fb: "Con vello facial en el sello no se puede usar una pieza facial ajustada." },
        { text: "Saltarse el respirador. Lleva 28 años haciendo esto", correct: false, fb: "La experiencia no filtra el polvo." }
      ],
      explain: "Las piezas faciales ajustadas no se pueden usar con vello facial en el sello. Un PAPR holgado no necesita sello.",
      cite: "1910.134(g)(1)(i); 1926.1153(e)" },
    { question: "¿Cuáles de estas cosas debe poder decirte todo trabajador cubierto por la norma de sílice? (Selecciona todas las que apliquen.)", multi: true,
      options: [
        { text: "Quién es la persona competente", correct: true, fb: "Sí. (i)(2)(i)(E)." },
        { text: "Las tareas específicas de la obra que hacen polvo de sílice", correct: true, fb: "Sí. (i)(2)(i)(B)." },
        { text: "Para qué sirve la vigilancia médica", correct: true, fb: "Sí. (i)(2)(i)(F)." },
        { text: "El laboratorio que analiza las muestras de aire", correct: false, fb: "Eso va en los registros de monitoreo, no en la capacitación." }
      ],
      explain: "La capacitación cubre los peligros para la salud, las tareas, los controles y respiradores, la norma, quién es la persona competente y la vigilancia médica.",
      cite: "1926.1153(i)(2)(i)" }
  ] }
});
