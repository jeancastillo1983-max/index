/* ==========================================================================
   Module 4 — Plan the lift: the workplace risk assessment (35 min · Storyline)
   Spanish edition. Voice: Tasha (lead hand, site MEWP supervisor), first person, peer to peer.
   Story: Nina's glazing crew sets up on the north lot after two days of rain,
   with the 13.2 kV line on River Road and glass on the critical path.
   ========================================================================== */
COURSE.addModule({
  id: 'm4', num: 4, title: 'Planea el trabajo: la evaluación de riesgos del lugar de trabajo', minutes: 35,
  build: 'Storyline',
  tagline: 'Diez minutos en el suelo te compran todo el día en el aire.',
  hero: 'img_m4_hero',
  objectives: [
    'Hacer una evaluación de riesgos del lugar de trabajo antes de usar una MEWP: terreno y pendiente, estructuras arriba, líneas eléctricas, viento y clima, tráfico, otros oficios y rescate.',
    'Juzgar el terreno y la pendiente contra lo que permite el fabricante, y escoger tapetes, calzas (cribbing) u otro lugar cuando el suelo no aguanta.',
    'Revisar el viento a la altura de la plataforma contra la velocidad de viento nominal, y tomar en cuenta los materiales que funcionan como vela.',
    'Marcar una zona de exclusión debajo de cada pluma trabajando y confirmar el plan de rescate antes de que alguien suba.'
  ],
  citations: ['ANSI/SAIA A92.22 (workplace risk assessment, rescue plan)', '1926.453(b)(2)(vi)', '1926.453(b)(2)(vii)', '1926.453(b)(2)(iii)',
              '1926.416(a)(1), (a)(3)', 'OSHA Aerial Lifts fact sheet', 'OSHA Hazard Alert 3842 (scissor lifts)', '1926.21(b)(2)'],
  jobAids: [{ title: 'Formulario de evaluación de riesgos del lugar de trabajo', file: 'jobaids/workplace-risk-assessment.html', pdf: 'jobaids/pdf/workplace-risk-assessment.pdf',
              desc: 'Una página que se llena en el lugar antes de subir: terreno, pendiente, arriba, líneas eléctricas, viento, tráfico, rescate. La página dos es el ejemplo ya lleno del lote norte de Riverside.' }],

  lessons: [
    /* ------------------------------------------------------------------ */
    { id: 'm4-l1', title: 'Decide primero: el lote norte después de la lluvia', minutes: 7, blocks: [
      { type: 'hero', kicker: 'Módulo 4 · Planea el trabajo', title: 'La evaluación de riesgos del lugar de trabajo',
        text: 'Dos días de lluvia, una pendiente, una línea eléctrica y vidrio en la ruta crítica. ¿Dónde va la pluma?',
        media: 'img_m4_hero',
        narration: 'Módulo cuatro. Dos días de lluvia, un lote que baja hacia la calle, una línea eléctrica y vidrio en la ruta crítica. Antes de que alguien suba, alguien tiene que decidir dónde va la pluma. Hoy te toca a ti.',
        sb: { visual: 'Foto a sangre completa: elevador de pluma en una fachada o muro cortina, cuadrilla con todo su EPP.', search: 'boom lift curtain wall glazing construction', build: 'Rise: bloque Banner con imagen superpuesta.' } },

      { type: 'quote', speaker: 'nina', mood: 'calm',
        text: 'La pieza de la esquina va primero. Si pongo la pluma en esa franja junto a la banqueta nueva, quedo justo abajo de la esquina. Diez minutos y estamos moviendo vidrio.',
        narration: 'La pieza de la esquina va primero. Si pongo la pluma en esa franja junto a la banqueta nueva, quedo justo abajo de la esquina. Diez minutos y estamos moviendo vidrio.' },

      { type: 'mcq', id: 'm4-decide-setup',
        question: 'Tú eres el supervisor de MEWP en la obra. El elevador de pluma telescópica de 60 pies de Nina tiene que llegar a la esquina norte, tercer piso. La franja junto a la banqueta nueva es relleno fresco, empapado. El lote pavimentado está firme, pero baja como 4° hacia River Road. ¿Qué decides?',
        options: [
          { text: 'Que se ponga en la franja de relleno. Es lo más cerca, así la pluma va más corta y más estable.', correct: false,
            fb: 'Pluma corta, suelo blando. El relleno fresco después de la lluvia puede ceder bajo una llanta cuando la pluma sale. Lo más cerca no es lo más seguro.' },
          { text: 'Primero camínalo con ella: terreno, pendiente, arriba, la línea, viento, tráfico, rescate. Luego escoge el lugar.', correct: true,
            fb: 'Correcto. Esa caminada es la evaluación de riesgos del lugar de trabajo, y toma como diez minutos. Lo más probable es que terminen en el lote pavimentado, dentro de la pendiente permitida, con más pluma afuera.' },
          { text: 'Ponla en el lote pavimentado. La alarma de inclinación le avisa si la pendiente es demasiada.', correct: false,
            fb: 'La alarma de inclinación es el último aviso, no un plan. Revisa la pendiente contra la calcomanía antes de instalarte, no cuando la plataforma ya está afuera.' }
        ],
        explain: 'Antes de usar una MEWP, una persona calificada evalúa el lugar de trabajo: terreno, pendiente, arriba, líneas eléctricas, clima, tráfico y rescate.',
        cite: 'ANSI/SAIA A92.22 (workplace risk assessment)',
        narration: 'Decide antes de que te diga nada. ¿La franja de relleno, el lote pavimentado u otra cosa?',
        sb: { visual: 'Croquis en planta del lote norte: edificio, franja de relleno, banqueta, lote en pendiente, River Road, línea eléctrica.', search: 'parking lot slope boom lift setup', build: 'Storyline: pregunta de una opción, capa de retroalimentación por opción. Variable M4_FirstCall (texto).' } },

      { type: 'dialogue', title: 'Diez minutos en el suelo',
        lines: [
          { speaker: 'tasha', text: 'Antes de ponerla en cualquier lado, camínalo conmigo. Terreno, pendiente, la línea, viento, camiones.' },
          { speaker: 'nina', text: 'Marco quiere vidrio moviéndose a las ocho.' },
          { speaker: 'marco', text: 'Así es. ¿Qué me compran diez minutos?' },
          { speaker: 'tasha', text: 'Una pluma que sigue parada al mediodía. Si esa llanta se hunde con una pieza en la plataforma, perdemos el vidrio, el equipo y la semana.' },
          { speaker: 'marco', text: 'Diez minutos. Vámonos.' }
        ],
        narration: 'Antes de ponerla en cualquier lado, camínalo conmigo. Terreno, pendiente, la línea, viento, camiones. Marco quiere vidrio moviéndose a las ocho. Así es. ¿Qué me compran diez minutos? Una pluma que sigue parada al mediodía. Si esa llanta se hunde con una pieza en la plataforma, perdemos el vidrio, el equipo y la semana. Diez minutos. Vámonos.',
        sb: { visual: 'Diálogo: avatares de Tasha, Nina y Marco en el lote norte.', search: 'construction crew discussion jobsite', build: 'Diapositiva de diálogo en Storyline, clic para avanzar cada línea.' } },

      { type: 'callout', variant: 'receipt', title: 'El respaldo', cite: 'ANSI/SAIA A92.22; 1926.21(b)(2)',
        body: 'Antes de que una MEWP se ponga a trabajar, una persona calificada evalúa el lugar y escoge controles para lo que encuentra. OSHA exige que los trabajadores reciban capacitación para reconocer y evitar las condiciones peligrosas donde trabajan. La evaluación de riesgos es donde eso pasa, por escrito.',
        narration: 'Antes de que una MEWP se ponga a trabajar, una persona calificada evalúa el lugar y escoge controles para lo que encuentra. OSHA exige que los trabajadores reciban capacitación para reconocer y evitar las condiciones peligrosas donde trabajan. La evaluación de riesgos es donde eso pasa, por escrito.' },

      { type: 'poll', id: 'm4-poll-wra',
        question: 'En tu último trabajo, ¿qué tan seguido alguien escribió una evaluación de riesgos antes de subir un equipo?',
        options: [
          { label: 'En cada instalación', pct: 14 },
          { label: 'Una vez, al inicio del trabajo', pct: 37 },
          { label: 'Solo cuando lo pedía el gerente de seguridad', pct: 31 },
          { label: 'Nunca he visto una', pct: 18 }
        ],
        note: 'Resultados de compañeros preparados para este curso. La mayoría de las cuadrillas hace una al principio y no la vuelve a ver. Pero el terreno, el clima y el trabajo cambian todos los días.',
        narration: 'Sé honesto. Nadie ve tu respuesta más que tú.',
        sb: { visual: 'Cuatro botones; las barras aparecen después de escoger.', search: 'construction worker clipboard', build: 'Storyline: pregunta libre de una opción, sin puntaje. Capa de resultados con barras fijas 14/37/31/18.' } }
    ]},

    /* ------------------------------------------------------------------ */
    { id: 'm4-l2', title: 'Encuentra el peligro: el lote norte', minutes: 10, blocks: [
      { type: 'text', heading: 'Tu caminada, mi lote', media: 'img_parking_lot',
        body: 'Este es el lote norte a las 9:20 a. m. con cuatro plumas trabajando. Lo caminé a las siete y no se parecía en nada. Encuentra qué cambió.',
        narration: 'Este es el lote norte a las nueve veinte con cuatro plumas trabajando. Lo caminé a las siete y no se parecía en nada. Encuentra qué cambió.' },

      { type: 'hotspot', id: 'm4-hs-northlot', scene: 'northlot', title: 'Encuentra el peligro: el lote norte',
        intro: 'Toca cada peligro que veas. Algunas instalaciones están bien hechas, así que no toques todo. Cuando encuentres seis, o se acabe el tiempo, ordena los tres que corregirías primero.',
        timeLimit: 120, minFind: 6, rank: true,
        hazards: ['nl-power-line', 'nl-soft-ground', 'nl-slope', 'nl-tie-beam', 'nl-overload', 'nl-wind', 'nl-overhead-crush', 'nl-traffic'],
        narration: 'Toca cada peligro que veas. Algunas instalaciones están bien hechas, así que no toques todo. Cuando encuentres seis, o se acabe el tiempo, ordena los tres que corregirías primero.',
        sb: { visual: 'Escena ilustrada assets/art/scene-northlot.svg (1600×900). Regiones de content/scenes.js \'northlot\'.', search: 'n/a (custom illustration)',
              build: 'Storyline: una diapositiva, 8 zonas activas (opacidad 0) + 2 señuelos (nl-barricade-ok, nl-harness-ok). Variable M4_HazFound (número). Temporizador de 120 s (suave). Cada zona: estado Encontrado + capa con etiqueta/por qué/corrección/cita. HazFound ≥ 6 o fin del tiempo → capa de Orden (arrastrar los 3 principales a casillas); la retroalimentación compara con la severidad (línea eléctrica, suelo blando, pendiente, amarre, sobrecarga, aplastamiento = 3).' } },

      { type: 'callout', variant: 'note', title: 'Lo que el lote de verdad está probando',
        body: 'Casi nada de esto estaba a las siete. Subió el viento, llegó un camión, una cuadrilla cargó una pieza más. Una evaluación de riesgos no es un papel que archivas. Es una foto que sigues comparando con lo que tienes enfrente.',
        narration: 'Casi nada de esto estaba a las siete. Subió el viento, llegó un camión, una cuadrilla cargó una pieza más. Una evaluación de riesgos no es un papel que archivas. Es una foto que sigues comparando con lo que tienes enfrente.' },

      { type: 'callout', variant: 'field-check', title: 'Revisión en campo', input: true,
        body: 'Piensa en el último equipo que instalaste afuera. ¿Qué revisarías hoy en ese terreno que no revisaste entonces? Anótalo. Nadie lo ve más que tú.',
        narration: 'Piensa en el último equipo que instalaste afuera. ¿Qué revisarías hoy en ese terreno que no revisaste entonces? Anótalo. Nadie lo ve más que tú.' },

      { type: 'testout', id: 'm4-testout-ground', title: 'Probablemente ya sabes esto',
        text: 'La siguiente lección cubre terreno, pendiente y viento. Contesta bien las tres y te la puedes saltar.',
        skips: ['m4-l3'],
        questions: [
          { question: '¿Dónde encuentras la pendiente en la que se puede instalar un elevador de pluma?', options: [
            { text: 'En la calcomanía del fabricante y el manual del operador de esa máquina', correct: true, fb: 'Correcto. Cada modelo es diferente, y la calcomanía es el límite.' },
            { text: 'OSHA pone 5 grados para todas las MEWP', correct: false, fb: 'No hay un solo número de OSHA. El fabricante clasifica cada máquina.' },
            { text: 'Lo que deje la alarma de inclinación', correct: false, fb: 'La alarma es el último aviso, no el plan.' }] },
          { question: 'Una plataforma de tijera dice que es solo para uso en interiores. ¿Con cuánto viento se puede usar afuera?', options: [
            { text: 'Con nada. Su velocidad de viento nominal es cero.', correct: true, fb: 'Correcto. Los equipos solo para interiores están clasificados para cero viento.' },
            { text: 'Hasta 28 mph', correct: false, fb: '28 mph es un valor típico para equipos clasificados para exteriores, no para los de solo interiores.' },
            { text: 'Cualquier cosa abajo de 15 mph', correct: false, fb: 'Solo interiores quiere decir cero viento. Déjala adentro.' }] },
          { question: 'El suelo se ve firme, pero hay relleno fresco a lo largo de una banqueta nueva. ¿Qué haces antes de meterte?', options: [
            { text: 'Trátalo como blando: no te metas, o usa tapetes clasificados para la carga de la llanta después de revisarlo', correct: true, fb: 'Correcto. El relleno fresco, sobre todo mojado, puede ceder bajo una llanta.' },
            { text: 'Métete despacio y vigila las llantas', correct: false, fb: 'Para cuando ves que la llanta se hunde, la pluma ya puede estar afuera.' },
            { text: 'Pon una hoja de triplay debajo de las llantas de adelante', correct: false, fb: 'El triplay no es calza clasificada, y la llanta que se hunde puede ser la que no cubriste.' }] }
        ],
        narration: 'La siguiente lección cubre terreno, pendiente y viento. Contesta bien las tres y te la puedes saltar.',
        sb: { build: 'Storyline: cuestionario de 3 preguntas en una diapositiva o Knowledge Check de Rise; todo correcto → M4_L3_Skipped = true y lección 3 completa.' } }
    ]},

    /* ------------------------------------------------------------------ */
    { id: 'm4-l3', title: 'Terreno, pendiente, viento y clima', minutes: 8, blocks: [
      { type: 'text', heading: 'La máquina es tan firme como lo que tiene abajo',
        body: [
          'Cuando una pluma sale, casi todo el peso se carga en una o dos llantas. El suelo que aguantó la máquina guardada puede fallar bajo esa sola llanta.',
          'Por eso el terreno, la pendiente y el viento van antes que todo en el formulario.'
        ],
        narration: 'Cuando una pluma sale, casi todo el peso se carga en una o dos llantas. El suelo que aguantó la máquina guardada puede fallar bajo esa sola llanta. Por eso el terreno, la pendiente y el viento van antes que todo en el formulario.' },

      { type: 'tabs', items: [
        { title: 'Terreno', media: 'img_ground_mats',
          body: 'Busca relleno fresco, orillas de banqueta, zanjas, registros de servicios, huecos tapados y partes blandas debajo de charcos. Si no estás seguro de que aguante una llanta, pon tapetes o calzas clasificados para la carga, o muévete.' },
        { title: 'Pendiente', media: 'img_parking_lot',
          body: 'Cada máquina trae en la calcomanía la pendiente permitida, muchas veces solo unos grados. Mídela, no la calcules a ojo. Pon los frenos y calza las llantas en cualquier inclinación cuando se puedan poner con seguridad.' },
        { title: 'Viento', media: 'img_wind_flag',
          body: 'Las MEWP para exteriores casi siempre están clasificadas para 28 mph; las de solo interiores, para cero. El viento a la altura de la plataforma manda, no el del camión. El vidrio, el triplay y los letreros son velas. Mide con un anemómetro y baja antes de que las ráfagas lleguen al límite.' },
        { title: 'Clima y luz',
          body: 'La lluvia ablanda el suelo y hace resbalosas las superficies. Con rayos, todos abajo. El hielo y la escarcha cambian la tracción. El sol bajo esconde los cables. Repite la evaluación cuando cambie el clima.' }
      ],
        narration: 'Cuatro cosas en el suelo deciden tu día en el aire. Terreno, pendiente, viento y clima. Toca cada una.',
        sb: { visual: 'Pestañas con fotos: tapetes bajo una llanta, lote en pendiente, bandera con viento, lluvia en una obra.', search: 'crane mats outrigger pads; wind flag; anemometer construction', build: 'Rise: bloque de Pestañas (4) con imágenes.' } },

      { type: 'cards', mode: 'myth', title: 'Mito o verdad de campo: terreno y viento',
        cards: [
          { front: '"Aquí abajo está calmado, así que allá arriba también."', verdict: 'myth',
            back: 'El viento casi siempre es más fuerte a 40 pies que junto a la camioneta, y los edificios encajonan las ráfagas en las esquinas. Mide a la altura de la plataforma.', cite: 'Manufacturer rated wind speed' },
          { front: '"Si no suena la alarma de inclinación, estoy bastante nivelado."', verdict: 'myth',
            back: 'La alarma es el último aviso. Revisa la pendiente contra la calcomanía antes de instalarte, y nunca la anules ni la silencies.' },
          { front: '"Una pieza de vidrio en la plataforma cambia cómo le pega el viento al equipo."', verdict: 'truth',
            back: 'Un panel grande y plano agarra el viento como vela y empuja la plataforma de lado. Sigue el manual sobre materiales y viento; baja antes cuando cargas vidrio.' },
          { front: '"Una tijera solo para interiores está bien afuera en un día sin viento."', verdict: 'myth',
            back: 'Los equipos solo para interiores están clasificados para cero viento. Una brisa que casi no sientes la puede pasar de su límite. Déjala adentro.' },
          { front: '"Los tapetes reparten la carga para que el suelo blando la aguante."', verdict: 'truth',
            back: 'Los tapetes o calzas clasificados reparten la carga de una llanta en más suelo. Escógelos para la carga, y aun así no te metas a orillas de relleno, zanjas ni huecos tapados.' }
        ],
        narration: 'Mito o verdad de campo. Voltea cada tarjeta después de decidir.',
        sb: { visual: 'Cinco tarjetas para voltear: frente = frase, reverso = sello de veredicto + explicación.', search: 'n/a', build: 'Rise: cuadrícula de tarjetas; o estados de volteo en Storyline con sello Mito/Verdad.' } },

      { type: 'stats',
        items: [
          { value: '28 mph', label: 'velocidad de viento nominal típica de las MEWP para exteriores (las de solo interiores: 0)', source: 'Resúmenes de ANSI/SAIA A92.20; OSHA Hazard Alert 3842' },
          { value: '50+ mph', label: 'ráfagas que tumbaron una plataforma de tijera subida como a 40 pies, en un caso que describe OSHA', source: 'OSHA Hazard Alert 3842 (febrero de 2016)' }
        ],
        note: 'En ese caso el equipo se subió con un clima en el que nadie debió subir. El control es sencillo: revisa el pronóstico y las ráfagas, y baja antes del límite.',
        narration: 'Veintiocho millas por hora es el viento nominal típico de una máquina para exteriores. Las de solo interiores están clasificadas para nada de viento. OSHA describe una plataforma de tijera subida como a cuarenta pies que se volteó con ráfagas de más de cincuenta. La solución es sencilla: revisa el pronóstico y las ráfagas, y baja antes del límite.',
        sb: { visual: 'Dos recuadros de cifras.', search: 'anemometer construction wind', build: 'Rise: bloque Statement o texto en dos columnas.' } },

      { type: 'sequence', id: 'm4-seq-setup', title: 'Instalarse en el lote',
        prompt: 'Pon la instalación de Nina en el orden en que debe pasar.',
        items: [
          'Camina la ruta y el lugar de instalación: terreno, relleno, huecos, banquetas',
          'Revisa la pendiente contra la calcomanía',
          'Pon tapetes o calzas donde el suelo lo necesite',
          'Mira arriba: líneas eléctricas, acero del techo, ménsulas en el giro',
          'Pon conos y cinta para la zona de exclusión',
          'Estaciona, pon los frenos y calza las llantas en la pendiente',
          'Prueba los controles de tierra y de plataforma, y luego sube'
        ],
        fb: 'Terreno y pendiente primero, porque deciden si te instalas ahí o no. Lo de arriba antes de mover la pluma. La zona de exclusión antes de que alguien suba. Los controles se prueban antes de cada uso.',
        narration: 'Pon la instalación de Nina en orden. Luego revísala.',
        sb: { visual: 'Siete tarjetas de pasos, revueltas.', search: 'n/a', build: 'Storyline: secuencia de arrastrar y soltar (7 elementos), Enviar; capas correcto/incorrecto con el texto de fb.' } },

      { type: 'video', media: 'vid_m4', caption: 'Terreno, pendientes y viento para MEWP. (video en inglés)',
        watchFor: 'Fíjate cómo el operador revisa el terreno y el viento antes de que la plataforma se despegue del suelo.',
        narration: 'Fíjate cómo el operador revisa el terreno y el viento antes de que la plataforma se despegue del suelo.' }
    ]},

    /* ------------------------------------------------------------------ */
    { id: 'm4-l4', title: 'Haz la evaluación con Nina', minutes: 10, blocks: [
      { type: 'text', heading: 'Esta la llevas tú',
        body: 'Siete decisiones, del terreno al rescate. Cada una es una línea del formulario de evaluación de riesgos. Marco quiere vidrio moviéndose a las ocho.',
        narration: 'Esta la llevas tú. Siete decisiones, del terreno al plan de rescate. Cada una es una línea del formulario de evaluación de riesgos. Y Marco quiere vidrio moviéndose a las ocho.' },

      { type: 'scenario', id: 'm4-wra', title: 'Evaluación de riesgos del lugar de trabajo: la esquina norte',
        intro: 'Lote norte, 7:10 a. m. La pluma telescópica de 60 pies de Nina, una pieza de vidrio de 280 libras, la esquina del tercer piso.',
        start: 'n1',
        narration: 'Lote norte, siete diez de la mañana. La pluma telescópica de sesenta pies de Nina, una pieza de vidrio de doscientas ochenta libras y la esquina del tercer piso.',
        sb: { visual: 'Escena en Storyline: fondo del lote norte (scene-northlot.svg, recortado); avatar del personaje en cada nodo; el icono del formulario llena una línea por decisión.', search: 'boom lift glazing curtain wall; anemometer; traffic cones', build: 'Storyline: ramificado, una diapositiva por nodo, botones de opción → capa de retroalimentación → siguiente. Variables verdadero/falso por línea del formulario (M4_Ground, M4_Slope, M4_Line, M4_Overhead, M4_Load, M4_Wind, M4_Zone, M4_Rescue); el final lo decide la última opción, con una capa de resumen que muestra qué líneas se llenaron. Botón para repetir.' },
        nodes: {
          n1: { speaker: 'nina',
            text: 'La franja de relleno junto a la banqueta nueva es lo más cerca de la esquina. Tu talón se hunde dos pulgadas. El lote pavimentado está firme y baja como 4° hacia River Road. La calcomanía de la pluma de Nina dice 5° máximo.',
            choices: [
              { text: 'Lote pavimentado. Revisa que el indicador de pendiente marque menos de 5° donde se estacione, frenos puestos, calzas puestas.', next: 'n2', tone: 'good',
                fb: 'Suelo firme, dentro del límite, frenos y calzas. Esas son las líneas uno y dos del formulario.', cite: '1926.453(b)(2)(vii)' },
              { text: 'Franja de relleno, con triplay debajo de las llantas.', next: 'n1b', tone: 'bad',
                fb: 'El triplay no es calza clasificada, y el relleno mojado en la orilla de una banqueta puede ceder bajo una llanta.', cite: 'ANSI/SAIA A92.22' },
              { text: 'Lote pavimentado, atravesada en la pendiente para quedar más cerca. La alarma de inclinación le avisa si es demasiado.', next: 'n1c', tone: 'bad',
                fb: 'Estarías usando la alarma como nivel. Suena cuando ya te pasaste del límite.' }
            ] },
          n1b: { speaker: 'owen',
            text: 'Owen, que viene a dejar otro equipo, mira el triplay y mueve la cabeza. "Ese relleno todavía se está asentando. Con la pluma afuera sobre esa llanta, estás a un punto blando de una volcadura."',
            choices: [
              { text: 'Muévete al lote pavimentado, dentro de la pendiente permitida, frenos puestos, calzas puestas.', next: 'n2', tone: 'ok',
                fb: 'Buena corrección. Owen conoce estas máquinas. Pregunta antes de adivinar.', cite: '1926.453(b)(2)(vii)' }
            ] },
          n1c: { speaker: 'nina',
            text: 'En el primer giro hacia la esquina empieza a parpadear la luz ámbar. Nina para todo. "Es la alarma de inclinación. Estamos desnivelados."',
            choices: [
              { text: 'Recógela, guárdala y vuelve a instalarte en el lote pavimentado dentro del límite. Luego cálzala.', next: 'n2', tone: 'ok',
                fb: 'La corrección correcta, tarde. Mide antes de instalarte, no cuando la plataforma ya está afuera.', cite: 'Manufacturer slope rating' }
            ] },
          n2: { speaker: 'vic',
            text: 'Vic se acerca. "Esa línea de River Road es de 13.2 kV. Desde donde estás, un giro completo al oeste pone la punta como a seis pies de la línea."',
            choices: [
              { text: 'Marca un límite de giro de ese lado, pon un observador cuyo único trabajo sea la línea, y planea cada posición a 10 pies o más. Si la esquina necesita más cerca, llama a la compañía de luz.', next: 'n3', tone: 'good',
                fb: 'Toda la máquina y la carga se quedan por lo menos a 10 pies de una línea de hasta 50 kV. El observador tiene un solo trabajo.', cite: '1926.416(a)(1); OSHA Aerial Lifts fact sheet' },
              { text: 'Pon un observador. Que vigile la línea y el vidrio.', next: 'n3', tone: 'ok',
                fb: 'Un observador ayuda, pero no uno que reparte la vista entre el vidrio y la línea. Marca el límite también.', cite: '1926.416(a)(1)' },
              { text: 'Dile al operador de Nina que tenga cuidado del lado oeste.', next: 'n2b', tone: 'bad',
                fb: '"Ten cuidado" no es un control. Nadie puede calcular seis pies desde cuarenta pies de distancia.' }
            ] },
          n2b: { speaker: 'vic',
            text: 'Vic no sonríe. "A trece mil voltios no les importa qué tan cuidadoso sea. Puede brincar el arco antes de que la toque."',
            choices: [
              { text: 'Marca el límite, observador dedicado, 10 pies o más en cada posición, la compañía de luz si hace falta más cerca.', next: 'n3', tone: 'ok',
                fb: 'Ahora sí es un control. Escríbelo en el formulario: voltaje, distancia, nombre del observador.', cite: '1926.416(a)(1), (a)(3)' }
            ] },
          n3: { speaker: 'nina',
            text: 'Arriba de la esquina del tercer piso salen ménsulas del muro cortina en la orilla de la losa, y el acero del techo está justo encima.',
            choices: [
              { text: 'Sube al lado de la abertura, no debajo de las ménsulas. Mira arriba antes de cada movimiento, despacio cerca del acero, manos adentro de los barandales.', next: 'n4', tone: 'good',
                fb: 'Acabas de eliminar un punto de aplastamiento con el plan. Esa es la línea de arriba en el formulario.', cite: 'ANSI/SAIA A92.22 (entrapment)' },
              { text: 'Sube derecho y para cuando estés cerca.', next: 'n4', tone: 'bad',
                fb: '"Cerca" es donde la gente queda prensada entre el barandal y el acero. Planea la subida para que nunca quedes debajo.' }
            ] },
          n4: { speaker: 'nina',
            text: 'Dos vidrieros con su equipo, como 400 libras, más la pieza de 280 libras y la ventosa. La calcomanía dice 500 libras sin restricción.',
            choices: [
              { text: 'Eso pasa por mucho las 500. Sube la pieza con el manipulador de vidrio, o un vidriero y la pieza, después de sacar el peso.', next: 'n5', tone: 'good',
                fb: 'Personas más herramientas más materiales, comparados con la calcomanía antes de que alguien suba.', cite: '1926.453(b)(2)(vi)' },
              { text: 'Adelante. El sensor de sobrecarga la para si está muy pesada.', next: 'n5', tone: 'bad',
                fb: 'El sensor es un respaldo, y las máquinas viejas no lo traen. No planeas pasarte de la capacidad de la plataforma.', cite: '1926.453(b)(2)(vi)' }
            ] },
          n5: { speaker: 'marco',
            text: 'Pronóstico: 15 mph en la mañana, ráfagas cerca de 30 en la tarde. La calcomanía: viento nominal de 28 mph. Marco: "Estamos bien hasta la comida, ¿no?"',
            choices: [
              { text: 'Anemómetro en la plataforma. El vidrio baja mucho antes de que las ráfagas lleguen a 28 o de que la pieza se ponga difícil de sostener. Volver a revisar a las 11.', next: 'n6', tone: 'good',
                fb: 'Un punto para parar que todos conocen de antemano es mejor que una discusión a 40 pies.', cite: 'Manufacturer rated wind speed' },
              { text: 'Junto al camión se siente calmado. Sigue hasta que se sienta ventoso.', next: 'n6', tone: 'bad',
                fb: 'El viento a 40 pies es más fuerte que junto al camión, y el vidrio es una vela.' }
            ] },
          n6: { speaker: 'tasha',
            text: 'Últimas dos líneas. Las entregas de vidrio entran por la puerta norte a las diez. Y si la plataforma se para con dos personas en el tercer piso, ¿quién las baja?',
            choices: [
              { text: 'Conos y cinta alrededor del giro, camiones desviados al este con un observador. Ray en los controles de tierra; él sabe el descenso de emergencia de este modelo; el plan está en la máquina.', next: 'endGood', tone: 'good',
                fb: 'Zona de exclusión más una persona en tierra con nombre y capacitada, y un plan en la máquina.', cite: 'ANSI/SAIA A92.22 (rescue plan)' },
              { text: 'Conos alrededor de la base. ¿Rescate? Llamamos al 911.', next: 'endOk', tone: 'ok',
                fb: 'La zona está bien. El 911 es una llamada, no un plan de rescate.', cite: 'ANSI/SAIA A92.22 (rescue plan)' },
              { text: 'Los camiones pueden pasar por abajo si van rápido. El rescate lo vemos si hace falta.', next: 'endBad', tone: 'bad',
                fb: 'Nadie debajo de una pluma trabajando, y el plan de rescate se arma antes de que alguien suba.' }
            ] },
          endGood: { end: true, outcome: 'good', title: 'Vidrio moviéndose a las 8:15',
            text: 'Quince minutos en el suelo, un formulario, firmado. La primera pieza de Nina queda puesta a las nueve. Cuando llegaron las ráfagas a la 1:30, todos ya sabían que tenían que bajar.',
            cite: 'ANSI/SAIA A92.22' },
          endOk: { end: true, outcome: 'ok', title: 'Trabajando, con un hueco en el plan',
            text: 'La instalación está sólida y la zona está puesta. Pero nadie dijo quién maneja los controles de tierra. Si la plataforma se para a 40 pies, vas a estar armando el plan de rescate mientras dos personas esperan.',
            cite: 'ANSI/SAIA A92.22 (rescue plan)' },
          endBad: { end: true, outcome: 'bad', title: 'Un camión de entregas debajo de la pluma',
            text: 'A las 10:05 una plataforma de carga le pega al cono que no pusiste y se para debajo de la plataforma. Nadie sale herido. El vidrio está estrellado, Marco perdió un día y todavía no tienes plan de rescate.',
            cite: 'ANSI/SAIA A92.22' }
        } },

      { type: 'dialogue', title: 'La discusión correcta',
        lines: [
          { speaker: 'marco', text: 'Quince minutos por un papel. ¿Cada mañana?' },
          { speaker: 'tasha', text: 'Cada instalación, y otra vez cuando cambia el clima. Son los quince minutos más baratos de la obra.' },
          { speaker: 'marco', text: 'Más baratos que una pluma tirada de lado en el lote, eso sí te lo acepto.' }
        ],
        narration: 'Quince minutos por un papel. ¿Cada mañana? Cada instalación, y otra vez cuando cambia el clima. Son los quince minutos más baratos de la obra. Más baratos que una pluma tirada de lado en el lote, eso sí te lo acepto.',
        sb: { visual: 'Diálogo: avatares de Marco y Tasha.', search: 'superintendent construction', build: 'Diapositiva de diálogo en Storyline, clic para avanzar.' } },

      { type: 'download', title: 'Formulario de evaluación de riesgos del lugar de trabajo', file: 'jobaids/workplace-risk-assessment.html', pdf: 'jobaids/pdf/workplace-risk-assessment.pdf',
        desc: 'Llénalo en el lugar, antes de subir: terreno, pendiente, arriba, líneas eléctricas, viento, tráfico, otros oficios, protección contra caídas y rescate. La página dos es el ejemplo de Nina, ya lleno, del lote norte.',
        sb: { build: 'Rise: archivo adjunto en un bloque de texto o Botón que enlaza al PDF en el paquete del LMS.' } },

      { type: 'reflect', id: 'm4-reflect', prompt: '¿Qué línea de ese formulario es la que más se brincan en tus obras, y qué haría falta para que se respete?',
        placeholder: 'Para mí es…',
        narration: '¿Qué línea de ese formulario es la que más se brincan en tus obras? ¿Y qué haría falta para que se respete?' },

      { type: 'callout', variant: 'monday', title: 'Para el lunes',
        body: 'Antes de que suba el primer equipo, camina el lugar con el operador y llenen juntos el formulario de evaluación de riesgos. Di en voz alta quién va en los controles de tierra. Deja el formulario en la máquina.',
        narration: 'Para el lunes. Antes de que suba el primer equipo, camina el lugar con el operador y llenen juntos el formulario de evaluación de riesgos. Di en voz alta quién va en los controles de tierra. Deja el formulario en la máquina.' }
    ]}
  ],

  kc: { title: 'Repaso de conocimientos: planear el trabajo', questions: [
    { id: 'm4-kc1', question: '¿Cuándo se hace la evaluación de riesgos del lugar de trabajo?', options: [
      { text: 'Antes de usar la MEWP, y otra vez cuando cambian las condiciones', correct: true, fb: 'Correcto. El terreno, el clima y el trabajo cambian durante el día.' },
      { text: 'Una vez al inicio del proyecto', correct: false, fb: 'La obra cambia todos los días. Una sola evaluación no cubre lluvia, viento y oficios nuevos.' },
      { text: 'Después de un accidente', correct: false, fb: 'Eso ya es una investigación. La evaluación va primero.' }],
      explain: 'Una persona calificada evalúa el lugar de trabajo antes de usar la MEWP, y los controles salen de ahí. Vuelve a revisar cuando cambian las condiciones.', cite: 'ANSI/SAIA A92.22' },
    { id: 'm4-kc2', question: 'Un elevador de pluma tiene que trabajar cerca de una línea de distribución de 13.2 kV. ¿Cuál es la distancia mínima entre la línea y cualquier parte de la máquina y la carga?', options: [
      { text: '10 pies', correct: true, fb: 'Correcto. Por lo menos 10 pies para líneas de hasta 50 kV, más arriba de eso.' },
      { text: '6 pies', correct: false, fb: 'Demasiado cerca. 10 pies es el mínimo para líneas de hasta 50 kV.' },
      { text: '3 pies, si hay un observador vigilando', correct: false, fb: 'Un observador no reduce la distancia.' }],
      explain: 'Trata las líneas como energizadas. Quédate por lo menos a 10 pies de líneas de hasta 50 kV, a menos que la compañía de luz las desenergice y aterrice, o que estén protegidas de manera efectiva.', cite: '1926.416(a)(1); OSHA Aerial Lifts fact sheet' },
    { id: 'm4-kc3', question: 'La pluma de Nina está estacionada en una pequeña inclinación. ¿Qué exige la regla de plataformas elevadoras antes de que suba?', options: [
      { text: 'Frenos puestos, y calzas en las llantas si se pueden poner con seguridad', correct: true, fb: 'Correcto. Frenos siempre; calzas en pendiente.' },
      { text: 'Nada, si la alarma de inclinación no suena', correct: false, fb: 'La alarma no reemplaza los frenos ni las calzas.' },
      { text: 'Un observador en cada llanta', correct: false, fb: 'Los observadores ayudan con el tráfico y las líneas; la regla pide frenos y calzas.' }],
      explain: 'Frenos puestos; estabilizadores (cuando se usan) sobre almohadillas o una superficie sólida; calzas en las llantas en pendiente cuando se pueden poner con seguridad.', cite: '1926.453(b)(2)(vii)' },
    { id: 'm4-kc4', question: 'Junto al camión el viento es ligero, pero la bandera del techo está completamente estirada. Nina trae una pieza de vidrio en la plataforma. ¿Qué es lo correcto?', options: [
      { text: 'Medir el viento a la altura de la plataforma y bajar antes de que las ráfagas lleguen a la velocidad nominal; antes si traes vidrio', correct: true, fb: 'Correcto. Mide donde está la plataforma, y recuerda que el vidrio es una vela.' },
      { text: 'Seguir trabajando; a nivel del suelo está calmado', correct: false, fb: 'El viento a la altura del techo casi siempre es más fuerte que junto al camión.' },
      { text: 'Bajar la plataforma a la mitad y seguir poniendo vidrio', correct: false, fb: 'A la mitad no se arregla una ráfaga arriba del límite, y el vidrio la sigue agarrando.' }],
      explain: 'Sigue la velocidad de viento nominal del fabricante (las MEWP para exteriores normalmente 28 mph; las de solo interiores 0) y toma en cuenta los materiales que agarran viento.', cite: 'Manufacturer rated wind speed; OSHA Hazard Alert 3842' }
  ]}
});
