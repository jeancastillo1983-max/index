/* ==========================================================================
   Module 1 — The competent person on a lift: your authority and your duty
   (25 min · Rise + Storyline)
   Objectives: the two-part test (1926.32(f)) applied to lifts; the designated
   CP's daily inspection (1926.251(a)(6)); how the CP differs from operator,
   qualified rigger, signal person, qualified evaluator and lift director;
   the operator's authority (1926.1418) and anyone's stop (1417(y), 1419(j)).
   Spanish edition (rigging-signal-person-es).
   ========================================================================== */
COURSE.addModule({
  id: 'm1', num: 1, title: 'La persona competente en un izaje: tu autoridad y tu deber', minutes: 25,
  build: 'Rise + Storyline',
  tagline: 'Verlo es la mitad del trabajo. Tener permiso para corregirlo es la otra mitad.',
  hero: 'img_m1_hero',
  objectives: [
    'Aplicar a un izaje la prueba de dos partes de la persona competente: identificar peligros existentes y previsibles, y tomar medidas correctivas de inmediato.',
    'Distinguir lo que le toca a la persona competente en un izaje de lo que les toca al operador, al aparejador calificado, al señalero, al evaluador calificado y al director del izaje.',
    'Usar la parada: la autoridad del operador para rechazar una carga, la parada o parada de emergencia que cualquiera puede dar, y tu autoridad para corregir el peligro.'
  ],
  citations: ['1926.32(f)', '1926.251(a)(6)', '1926.1401', '1926.1418', '1926.1417(y)', '1926.1417(n)', '1926.1419(a)', '1926.1419(h)', '1926.1419(j)', '1926.1421(a)', '1926.1425(a)', '1926.1425(c)(3)', '1926.1428(a)'],
  lessons: [

    /* ------------------------------------------------------------------ */
    { id: 'm1-l1', title: 'Qué te hace la persona competente', minutes: 9, blocks: [
      { type: 'hero', kicker: 'Módulo 1', title: 'Tu autoridad y tu deber',
        text: `Cinco personas en Riverside saben mucho de grúas. Solo algunas cumplen la definición de persona competente. Decide antes de que te diga la regla.`,
        media: 'img_m1_hero',
        narration: `Todos en un izaje creen saber quién manda en los aparejos. Casi siempre es el que lleva más tiempo ahí. Vamos a ponerlo a prueba. Tú decides primero, y luego te enseño la regla.`,
        sb: { visual: 'Foto: cuadrilla alrededor de una carga en el suelo, la grúa atrás; todos con su equipo de protección personal completo.', search: 'crane rigging crew steel', build: 'Rise: bloque de banner.' } },

      { type: 'sort', id: 'm1-sort-cp', title: '¿Quién cumple la definición?',
        prompt: `Lee cada persona. ¿Cumple la definición de OSHA de persona competente para aparejos e izajes en esta obra?`,
        buckets: [
          { id: 'yes', label: 'Cumple la definición' },
          { id: 'no', label: 'Le falta una parte' }
        ],
        items: [
          { text: `<b>Tasha</b>, líder de cuadrilla. Detecta los peligros de aparejos de ahora y los que vienen, y la empresa la autorizó a etiquetar fuera de servicio el equipo y detener maniobras.`, bucket: 'yes', fb: `Las dos partes: puede identificar los peligros y tiene autoridad para corregirlos de inmediato.` },
          { text: `<b>Ray</b>, capataz. 28 años; ve cada problema de aparejos en el lote. Como capataz puede detener a su cuadrilla. Deja pasar las maniobras sobre el pasillo.`, bucket: 'yes', fb: `Sorpresa: Ray cumple las dos partes. Por eso las maniobras sobre el pasillo también son su problema. Capacidad más autoridad es igual a deber.` },
          { text: `<b>Dee</b>, aprendiz. Va a gritar si ve una eslinga deshilachada. No tiene voz sobre el trabajo de nadie; todavía está aprendiendo a ver lo que viene.`, bucket: 'no', fb: `Detectar una eslinga deshilachada es un comienzo. Le falta la autoridad, y el ojo para los peligros previsibles. Por ahora.` },
          { text: `<b>Marco</b>, superintendente. Tiene autoridad sobre todo en la obra. Admite que no distinguiría una eslinga cortada de una buena.`, bucket: 'no', fb: `Toda la autoridad, sin capacidad para este peligro. Se necesitan las dos partes.` },
          { text: `<b>Andre</b>, señalero calificado. Se sabe todas las señales manuales de memoria. No tiene voz sobre los aparejos ni sobre la cuadrilla.`, bucket: 'no', fb: `Estar calificado para dar señales no es lo mismo que ser competente para manejar los aparejos. Otro papel, otra prueba.` }
        ],
        narration: `Lee cada una con cuidado. Una de estas te va a sorprender.`,
        sb: { visual: 'Cinco tarjetas de personajes (avatares de Tasha, Ray, Dee, Marco y Andre) que se arrastran a dos columnas.', search: 'construction workers portraits hard hat', build: 'Storyline: arrastrar y soltar, 5 elementos, 2 destinos; capa de retroalimentación por elemento; la tarjeta de Ray activa una capa de "giro".' } },

      { type: 'text', heading: 'La prueba de dos partes',
        body: [`Una persona competente es <b>capaz de identificar peligros existentes y previsibles</b> y está <b>autorizada para tomar medidas correctivas de inmediato</b> para eliminarlos. <cite>1926.32(f)</cite>`,
               `Las dos partes. Saber sin autoridad es solo darse cuenta. Autoridad sin saber es solo rango.`],
        narration: `Esta es la regla. Dos partes. Puedes identificar peligros existentes y previsibles. Y tienes autoridad para tomar medidas correctivas de inmediato para eliminarlos. Ray tiene las dos. Por eso "yo lo dejo pasar" no le sirve a Ray. A ti tampoco te va a servir.` },

      { type: 'tabs',
        items: [
          { title: 'Existentes', body: [`Lo que está mal <b>ahorita</b>.`, `Una eslinga de banda con el borde cortado. Una cadena sin etiqueta. Dee parada debajo de la varilla mientras Ray la engancha.`] },
          { title: 'Previsibles', body: [`Lo que va a estar mal <b>más tarde hoy</b>.`, `Ráfagas que aumentan para el mediodía. La unidad de techo aterrizando donde Nico no ve el gancho. El pasillo llenándose a las 10:00, cuando llega la cuadrilla de tablaroca.`] },
          { title: 'Medidas correctivas de inmediato', body: [`Corrígelo <b>ya</b>, o detén la maniobra hasta que esté corregido.`, `Etiqueta fuera de servicio la eslinga y cámbiala. Despeja el pasillo. Agrega un señalero. "Lo comento el jueves" no es de inmediato.`] }
        ],
        narration: `Previsible es la palabra que la gente se salta. Cualquiera ve una eslinga cortada. Una persona competente ve el pasillo que va a estar lleno a las diez, y cambia la ruta de la maniobra antes.`,
        sb: { build: 'Rise: bloque Tabs (3 pestañas).' } },

      { type: 'callout', variant: 'receipt', title: 'Tu deber diario',
        body: `Cada día antes de usarlas, una persona competente designada por el empleador inspecciona cada eslinga y todas sus sujeciones y accesorios. Las eslingas dañadas o defectuosas se retiran de servicio de inmediato. Hay más revisiones durante el uso cuando las condiciones lo piden.`,
        cite: '1926.251(a)(6)',
        narration: `Este es el único deber de aparejos que la regla te da a ti por nombre. Todos los días, antes de usarlas, inspeccionas las eslingas y los herrajes. Si están dañados, fuera. No después de esta maniobra. De inmediato.` },

      { type: 'dialogue', title: 'Marco lo entiende, más o menos',
        lines: [
          { speaker: 'marco', text: `¿O sea que si te designamos, puedes parar mi grúa?` },
          { speaker: 'tasha', text: `Bev maneja la grúa. Si veo un peligro de aparejos o en la zona del izaje que no puedo corregir rápido, puedo detener la maniobra hasta que se corrija.` },
          { speaker: 'marco', text: `¿Y si no te doy eso?` },
          { speaker: 'tasha', text: `Entonces no soy la persona competente. Solo soy la que se dio cuenta.` }
        ],
        narration: `Entonces no soy la persona competente. Solo soy la que se dio cuenta. Quédate con esa frase.`,
        sb: { visual: 'Marco con radio y Tasha con tabla con clip junto a los tapetes de la grúa; la grúa atrás.', search: 'construction supervisor talking foreman', build: 'Storyline: simulación de diálogo, 4 líneas, botón Siguiente; estado de Marco "pushback" → "thinking".' } },

      { type: 'callout', variant: 'field-check', title: 'Revisión en campo',
        body: `¿Quién hace hoy la inspección diaria de eslingas en tu obra? ¿Lo designaron por nombre? Si no sabes, pregunta antes de la próxima maniobra.`,
        input: true,
        narration: `Una rápida. En tu obra, ¿quién inspecciona de verdad las eslingas cada mañana? ¿Lo designaron, o simplemente le tocó al primero que llegó?` },

      { type: 'continue', label: 'Siguiente: seis papeles, un izaje' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm1-l2', title: 'Seis papeles, un izaje', minutes: 8, blocks: [
      { type: 'mcq', id: 'm1-q-andre',
        question: `Andre llega para la maniobra de la unidad de techo. Marco te dice: "Tú eres la persona competente. Evalúalo en las señales manuales antes de que le dé señales a Bev". ¿Qué haces?`,
        options: [
          { text: `Le pides las 19 señales y lo apruebas si las hace bien.`, correct: false, fb: `Eso es una evaluación. La hace un evaluador calificado, con un examen oral o escrito y una prueba práctica.` },
          { text: `Confirmas que su documentación de calificación como señalero esté en la obra e incluya las señales manuales, y luego armas el plan de señales con él y con Bev.`, correct: true, fb: `Correcto. Revisas los papeles y el plan. No lo evalúas tú.` },
          { text: `Le crees. Lleva años haciendo esto.`, correct: false, fb: `Los años ayudan, pero la documentación tiene que estar disponible en la obra antes de que dé señales.` }
        ],
        explain: `Antes de que un señalero dé señales, el empleador se asegura de que un evaluador calificado lo haya encontrado calificado, y mantiene esa documentación en la obra, con cada tipo de señal que puede dar. Tu trabajo es confirmar que esté ahí.`,
        cite: '1926.1428(a)',
        narration: `Decide primero. Marco te acaba de pasar un trabajo. ¿Te toca a ti?`,
        sb: { build: 'Storyline: elegir una opción, capas de retroalimentación, sin calificación. Avatares de Andre y Marco en la capa base.' } },

      { type: 'labeled', src: 'assets/art/dg-roles.svg',
        alt: 'Diagrama de una maniobra: el operador en la cabina de la grúa, el aparejador calificado en la carga, el señalero a la vista del operador, dos personas con cabos guía y un director del izaje cerca de la grúa.',
        markers: [
          { x: 19, y: 50, title: 'Operador (Bev)', body: `Maneja la grúa y sus límites. Puede detener y rechazar una carga hasta que una persona calificada diga que es seguro. <cite>1926.1418</cite>` },
          { x: 48, y: 36, title: 'Aparejador calificado (Ray, Tasha)', body: `Cumple los criterios de persona calificada para estos aparejos; lo juzga el empleador. Se requiere cuando alguien trabaja en la zona de caída de la carga. <cite>1926.1425(c)(3)</cite>` },
          { x: 80, y: 50, title: 'Señalero (Andre)', body: `La única voz hacia Bev cuando ella no ve la carga o tiene la vista bloqueada. <cite>1926.1419(a)</cite>` },
          { x: 34, y: 86, title: 'Cabos guía (Dee)', body: `Controla el giro y el balanceo de la carga. Nunca se enrolla el cabo en la mano.` },
          { x: 90, y: 86, title: 'Director del izaje (si lo hay)', body: `La regla no lo define, pero lo nombra como una de las partes que acuerdan las señales antes del izaje. <cite>1926.1421(a)</cite>` },
          { x: 62, y: 70, title: 'Tú: la persona competente', body: `Inspeccionas el equipo cada día, revisas el plan, te haces cargo de la zona del izaje y detienes lo que no es seguro. <cite>1926.32(f)</cite>` }
        ],
        caption: `Toca cada papel. Una persona puede tener dos sombreros. Nadie se salta un sombrero.`,
        narration: `Recorre el izaje tocando cada papel. Bev en la cabina. El aparejador calificado en la carga. Andre donde Bev lo puede ver. Dee en el cabo guía. Un director del izaje en las maniobras planeadas. Y tú, vigilando todo.`,
        sb: { visual: 'Diagrama de papeles (assets/art/dg-roles.svg) con 6 marcadores; el marcador de la persona competente está sobre la zona del izaje.', search: 'crane lift crew roles diagram', build: 'Rise: gráfico con etiquetas (Labeled Graphic), 6 marcadores.' } },

      { type: 'sort', id: 'm1-sort-roles', title: '¿A quién le toca?',
        prompt: `Toca un deber y luego toca el papel al que le corresponde.`,
        buckets: [
          { id: 'cp', label: 'Persona competente' },
          { id: 'op', label: 'Operador' },
          { id: 'rig', label: 'Aparejador calificado' },
          { id: 'sig', label: 'Señalero' },
          { id: 'eval', label: 'Evaluador calificado' },
          { id: 'ld', label: 'Director del izaje' }
        ],
        items: [
          { text: 'Inspecciona las eslingas y los herrajes cada día antes de usarlos y retira los dañados', bucket: 'cp', fb: `La persona competente designada. <cite>1926.251(a)(6)</cite>` },
          { text: 'Ve que el pasillo se va a llenar y cambia la ruta de la maniobra antes de que pase', bucket: 'cp', fb: `Peligro previsible, medida correctiva de inmediato. <cite>1926.32(f)</cite>` },
          { text: 'Rechaza la maniobra hasta que una persona calificada diga que el problema del viento está resuelto', bucket: 'op', fb: `La autoridad del operador para detener y rechazar. <cite>1926.1418</cite>` },
          { text: 'Arma el aparejo del panel de muro cortina para que no se resbale mientras Nico hace la conexión', bucket: 'rig', fb: `El trabajo en la zona de caída de la carga necesita un aparejador calificado. <cite>1926.1425(c)(3)</cite>` },
          { text: 'Da señales manuales cuando la unidad de techo está fuera de la vista del operador', bucket: 'sig', fb: `Se requiere cuando el punto de operación no está a la vista completa. <cite>1926.1419(a)</cite>` },
          { text: 'Aplica el examen escrito u oral y la prueba práctica, y documenta el resultado', bucket: 'eval', fb: `Un tercero o alguien del propio empleador. Tú no. <cite>1926.1428(a)</cite>` },
          { text: 'Acuerda las señales de voz con el operador y el señalero antes de un izaje planeado', bucket: 'ld', fb: `Si lo hay. <cite>1926.1421(a)</cite>` }
        ],
        narration: `Ordena estos deberes. Fíjate en el que la gente casi siempre le pasa por error a la persona competente.`,
        sb: { visual: 'Siete fichas de deberes y seis grupos de papeles con avatares (Tasha, Bev, Ray, Andre, Jordan en lugar del evaluador, Marco como director del izaje).', search: 'n/a', build: 'Storyline: arrastrar y soltar, 7 elementos, 6 destinos, retroalimentación por elemento; botón Enviar cuando todos estén colocados.' } },

      { type: 'table', title: 'Qué revisas de cada papel',
        headers: ['Papel', 'Cómo se llega ahí', 'Qué revisas como persona competente'],
        rows: [
          ['<b>Operador</b>', 'El empleador califica al operador para la grúa.', 'Que tenga un peso real y el plan. Respalda su parada, siempre.'],
          ['<b>Aparejador calificado</b>', 'Cumple los criterios de persona calificada. No hay tarjeta federal; el empleador lo juzga según las cargas.', 'Quién está calificado y para qué tareas, sobre todo los aparejos en la zona de caída de la carga.'],
          ['<b>Señalero</b>', 'Evaluador calificado: examen oral o escrito más una prueba práctica, documentados.', 'Que la documentación esté en la obra e incluya los tipos de señales. Tú no evalúas.'],
          ['<b>Evaluador calificado</b>', 'Un tercero, o una persona del propio empleador.', 'Que exista una evaluación. No eres evaluador por ser la persona competente.'],
          ['<b>Director del izaje</b>', 'Se asigna en izajes planeados, si lo hay.', 'Quién es, y que las señales se acordaron antes del izaje.']
        ],
        note: `Una persona puede tener dos papeles, como Tasha: persona competente y aparejador calificado. Aun así, cada papel tiene que cumplirse por separado.`,
        narration: `Aquí está tu hoja de referencia rápida. Para cada uno de los otros papeles del izaje, tu trabajo no es ser ellos. Es revisar que estén en su lugar.` },

      { type: 'callout', variant: 'receipt', title: 'Dos papeles, dos caminos',
        body: [`<b>Señalero:</b> un evaluador calificado, un examen oral o escrito más una prueba práctica, y la documentación en la obra.`,
               `<b>Aparejador calificado:</b> cumple los criterios de persona calificada. No hay tarjeta federal; tu empleador lo juzga según las cargas de la obra.`],
        cite: '1926.1428(a), (c)(5) · 1926.1401',
        narration: `Dos papeles que la gente confunde. El señalero necesita un evaluador calificado y papeles en la obra. El aparejador calificado no lleva tarjeta federal. Lo decide el empleador. Ninguno de los dos viene incluido con ser la persona competente.` },

      { type: 'continue', label: 'Siguiente: a quién le toca la parada' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm1-l3', title: 'A quién le toca la parada', minutes: 8, blocks: [
      { type: 'text', heading: 'Decide primero',
        body: `Las ráfagas van en aumento. Marco quiere colocar dos paneles más de muro cortina antes de la comida. Bev dice que no. Tú eres la persona competente. ¿De qué lado estás, y qué haces después?`,
        narration: `Hay ráfagas de viento. Marco quiere dos paneles más antes de la comida. Bev dice que no. Tú eres la persona competente. Antes de ver cómo se desarrolla, decide qué haces.` },

      { type: 'dialogue', title: 'Lote este, 11:20 a. m.',
        lines: [
          { speaker: 'marco', text: `Dos paneles, Bev. Quince minutos. Los vidrieros están parados y yo los estoy pagando.` },
          { speaker: 'bev', text: `Ese panel es una vela. No lo subo con estas ráfagas hasta que alguien que sepa los números diga que está bien.` },
          { speaker: 'marco', text: `Tasha, tú eres la persona competente. Dile que está bien.` },
          { speaker: 'tasha', text: `La parada de Bev se respeta. Suspendo la maniobra hasta que revisemos los límites de viento de la grúa contra el panel. Los vidrieros pueden preparar el siguiente tramo.` },
          { speaker: 'marco', text: `¿Y si los números dicen que sí se puede?` },
          { speaker: 'tasha', text: `Entonces lo subimos, y la que dice "adelante" es Bev.` }
        ],
        narration: `Fíjate en cómo respaldo a Bev y aun así le doy a Marco una manera de llegar al sí.`,
        sb: { visual: 'Bev en la puerta de la cabina, Marco con radio, Tasha con tabla con clip; el panel en el suelo atrás.', search: 'crane operator talking supervisor', build: 'Storyline: simulación de diálogo, botón Siguiente, 6 líneas; estado de Marco "pushback" → "thinking".' } },

      { type: 'callout', variant: 'receipt', title: 'Dos autoridades, en la misma dirección',
        body: [`<b>Bev:</b> si tiene una preocupación de seguridad, el operador puede detener y rechazar una carga hasta que una persona calificada determine que la seguridad está asegurada. <cite>1926.1418</cite>`,
               `<b>Tú:</b> la persona competente ajusta el equipo o las operaciones por el viento. <cite>1926.1417(n)</cite> Nunca usas tu autoridad para anular una parada.`],
        narration: `La autoridad de Bev para rechazar se mantiene hasta que una persona calificada diga que es seguro. No hasta que alguien grite más fuerte. Y la regla le da los ajustes por viento a la persona competente. Tu autoridad se suma a su parada. Nunca la anula.` },

      { type: 'cards', mode: 'plain', title: 'Cuatro tipos de parada',
        cards: [
          { front: `Bev rechaza el izaje`, back: `Autoridad del operador. Se mantiene hasta que una persona calificada diga que la seguridad está asegurada.`, cite: '1926.1418' },
          { front: `Dee da la señal de parar`, back: `Cualquiera que vea un problema de seguridad da la señal de parar o de parada de emergencia. El operador la obedece, sin importar quién la dé.`, cite: '1926.1417(y)' },
          { front: `Solo una persona da señales`, back: `Un solo señalero a la vez. La excepción es la parada, que cualquiera puede dar.`, cite: '1926.1419(h), (j)' },
          { front: `Tú suspendes la maniobra`, back: `Tu medida correctiva de inmediato: detener la maniobra, corregir el peligro y luego reanudar. Eso es lo que significa la designación.`, cite: '1926.32(f)' }
        ],
        narration: `Cuatro tipos de parada. Bev rechazando. Cualquiera dando la señal de parar. La regla de una sola voz, cuya única excepción es la parada. Y la tuya: suspender la maniobra hasta que esté corregido.`,
        sb: { build: 'Rise: bloque Flashcards, 4 tarjetas.' } },

      { type: 'quote', speaker: 'dee', mood: 'worried',
        text: `¿Y si doy la señal de parar y me equivoco? Ray me lo va a echar en cara para siempre.`,
        narration: `La preocupación de Dee es la verdadera razón por la que no se piden paradas.` },
      { type: 'quote', speaker: 'tasha', mood: 'calm',
        text: `Una parada equivocada cuesta treinta segundos. Una que no se da le cuesta a alguien. Dala, y yo te respaldo siempre.`,
        narration: `Como persona competente, respaldar la parada en voz alta es parte del trabajo. Si la cuadrilla ve que la respaldas, la van a dar.` },

      { type: 'quote', speaker: 'ray', mood: 'proud',
        text: `Veintiocho años y nunca se me ha caído una. Cuando el pasillo está lleno, pásala por encima de ellos. Solo está arriba un segundo.`,
        narration: `Ray dice esto seguido. Acuérdate. Vamos a volver a esto en el Módulo 6.` },

      { type: 'cards', mode: 'myth', title: '¿Mito o verdad de campo?',
        cards: [
          { front: `"Ahora que soy la persona competente, puedo darle señales a la grúa."`, verdict: 'myth',
            back: `Para dar señales se necesitan las pruebas y la documentación de un evaluador calificado. La designación no lo incluye.`, cite: '1926.1428(a)' },
          { front: `"Como persona competente, yo apruebo a nuestros señaleros."`, verdict: 'myth',
            back: `Eso lo hace un evaluador calificado. Tú confirmas que la documentación esté en la obra.`, cite: '1926.1428(a)' },
          { front: `"Tengo una tarjeta de aparejos de un curso, así que soy aparejador calificado."`, verdict: 'myth',
            back: `Un curso ayuda. Aun así, tu empleador decide si estás calificado para las cargas de esta obra.`, cite: '1926.1401' },
          { front: `"La inspección diaria de eslingas es trabajo de la persona competente."`, verdict: 'truth',
            back: `Cada día antes de usarlas, por una persona competente designada por el empleador.`, cite: '1926.251(a)(6)' },
          { front: `"Si la carga solo está arriba un segundo, no pasa nada si estás debajo."`, verdict: 'myth',
            back: `Un segundo es todo lo que necesita una eslinga. Pasa las cargas por donde nadie esté debajo, o despeja el área primero.`, cite: '1926.1425(a)' }
        ],
        narration: `Decide cada una antes de voltearla. Las que fallas son las mismas que tu cuadrilla también cree.`,
        sb: { visual: 'Cinco tarjetas que se voltean: la frase al frente, sello de MITO / VERDAD DE CAMPO atrás.', search: 'construction workers talking', build: 'Rise: bloque Flashcards (5). Storyline: estados de tarjeta Normal/Flipped.' } },

      { type: 'callout', variant: 'field-check', title: 'Revisión en campo',
        body: `En tu última maniobra, ¿todos sabían que podían detenerla? ¿La persona competente respaldó una parada en voz alta, o alguien recibió burlas por pedirla?`,
        input: true,
        narration: `Piensa en tu última maniobra. Cuando alguien pidió una parada, ¿qué le pasó después?` },

      { type: 'callout', variant: 'monday', title: 'Para el lunes: dilo en la reunión antes del izaje',
        body: `Empieza tu próxima reunión antes del izaje con dos frases: "Si alguien ve algo, que dé la señal de parar. Bev se detiene por cualquiera, y yo te respaldo". Luego confirma que la documentación del señalero esté en la obra antes de la primera maniobra.`,
        narration: `El lunes, dos frases en la reunión antes del izaje. Si alguien ve algo, que dé la señal de parar. Yo te respaldo. Luego revisa los papeles del señalero antes de la primera maniobra.` }
    ] }
  ],

  kc: { title: 'Repaso de conocimientos: Módulo 1', questions: [
    { question: `Eres la persona competente en aparejos. La cuadrilla de Ray está a punto de pasar varilla por encima de un pasillo lleno de trabajadores de tablaroca. Ray dice: "Solo está arriba un segundo". ¿Qué haces?`,
      options: [
        { text: `Lo dejas pasar. Ray es el capataz y es su cuadrilla.`, correct: false, fb: `Verlo y dejarlo pasar es exactamente lo que la definición descarta.` },
        { text: `Detienes la maniobra hasta que se despeje el pasillo o se cambie la ruta de la carga, y luego reanudas.`, correct: true, fb: `Medidas correctivas de inmediato. Para eso tienes autoridad.` },
        { text: `Lo anotas para la reunión de seguridad del jueves.`, correct: false, fb: `Eso no es de inmediato. La carga sube en dos minutos.` }
      ],
      explain: `Una persona competente identifica peligros existentes y previsibles y tiene autoridad para tomar medidas correctivas de inmediato para eliminarlos. Pasa las cargas por donde nadie esté debajo.`, cite: '1926.32(f); 1926.1425(a)' },
    { question: `Un ayudante que no es el señalero da la señal de parada de emergencia. Bev debe:`,
      options: [
        { text: `Ignorarla; solo el señalero da señales.`, correct: false, fb: `La parada y la parada de emergencia son la excepción.` },
        { text: `Obedecerla y detenerse.`, correct: true, fb: `La dé quien la dé.` },
        { text: `Terminar el giro y luego detenerse.`, correct: false, fb: `Se detiene ya, no después.` }
      ],
      explain: `Cualquiera que se dé cuenta de un problema de seguridad da la señal de parar o de parada de emergencia, y el operador la obedece sin importar quién la dé.`, cite: '1926.1417(y); 1926.1419(j)' },
    { question: `Bev rechaza una maniobra por el viento. Marco te dice a ti, la persona competente, que anules su decisión. ¿Hasta cuándo puede ella mantener la parada?`,
      options: [
        { text: `Hasta que la persona competente le diga que siga.`, correct: false, fb: `Tu autoridad respalda una parada. No la anula.` },
        { text: `Hasta que una persona calificada determine que la seguridad está asegurada.`, correct: true, fb: `Esa es la regla.` },
        { text: `Quince minutos, y luego tiene que reanudar.`, correct: false, fb: `No hay límite de tiempo.` }
      ],
      explain: `El operador tiene autoridad para detener y negarse a manejar cargas hasta que una persona calificada determine que la seguridad está asegurada.`, cite: '1926.1418' },
    { question: `Llega un señalero nuevo para las maniobras de la tarde. Como persona competente, ¿qué te toca a ti?`,
      options: [
        { text: `Hacerle una prueba práctica de las señales manuales.`, correct: false, fb: `Eso le toca a un evaluador calificado, no a ti.` },
        { text: `Confirmar que su documentación de calificación esté disponible en la obra e incluya el tipo de señales que va a usar.`, correct: true, fb: `Correcto. Revisa que esté ahí; no lo evalúes.` },
        { text: `Nada. Los señaleros son asunto del operador.`, correct: false, fb: `Los papeles tienen que estar en la obra antes de que dé señales. Tú lo revisas.` }
      ],
      explain: `El empleador mantiene disponible en la obra la documentación del señalero, emitida por un evaluador calificado, con cada tipo de señal para la que está calificado.`, cite: '1926.1428(a)' }
  ] }
});
