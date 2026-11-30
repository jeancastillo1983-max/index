/* ==========================================================================
   Module 0 — Start here: the lift is not the hazard, the day is (15 min · Rise)
   Spanish edition. Voice: Tasha, lead hand and the site's MEWP supervisor, first person.
   ========================================================================== */
COURSE.addModule({
  id: 'm0', num: 0, title: 'Empieza aquí: el peligro no es la máquina, es el día', minutes: 15,
  build: 'Rise',
  tagline: 'Revísala. Planéalo. Amárrate a la plataforma. Sabe cómo vas a bajar.',
  hero: 'img_m0_hero',
  objectives: [
    'Describir por qué siguen pasando accidentes con plataformas elevadoras en obras donde todos "saben manejar un elevador".',
    'Explicar los cuatro pasos para operar una plataforma elevadora (MEWP) en una obra de Upchurch: este curso teórico, entrenamiento práctico, una evaluación práctica y la familiarización con cada marca y modelo.',
    'Distinguir entre operador, ocupante y supervisor, y lo que cada uno le debe a la cuadrilla.'
  ],
  citations: ['29 CFR 1926.21(b)(2)', '29 CFR 1926.453(b)(2)(ii)', '29 CFR 1926.454', 'ANSI/SAIA A92.22', 'ANSI/SAIA A92.24', 'NIOSH, Aerial lift deaths 2011–2014'],
  lessons: [

    /* ------------------------------------------------------------------ */
    { id: 'm0-l1', title: 'Por qué importa', minutes: 8, blocks: [
      { type: 'hero', kicker: 'Módulo 0 · Empieza aquí', title: 'El peligro no es la máquina. Es el día.',
        text: `Suelo mojado, una línea con corriente, una viga que no viste, un programa que no espera. Quince minutos para ver de qué se trata este curso.`,
        media: 'img_m0_hero',
        narration: `Bienvenido otra vez a Riverside. La estructura de acero ya está arriba, y ahora todo el trabajo depende de las plataformas elevadoras. Plumas en el muro cortina, tijeras en el atrio. Vamos a hablar de por qué eso lo cambia todo, y para qué sirve este curso.`,
        sb: { visual: 'Foto a sangre completa: elevadores de pluma en la fachada de un edificio, trabajadores con arnés en las canastas.', search: 'boom lift construction curtain wall', build: 'Rise: página de portada + bloque Banner con imagen superpuesta.' } },

      { type: 'quote', speaker: 'ray', mood: 'pushback',
        text: `Yo he manejado todos los elevadores que hay. Plumas, tijeras, los viejos sin computadora. ¿Qué me va a enseñar un curso?`,
        narration: `Yo he manejado todos los elevadores que hay. Plumas, tijeras, los viejos sin computadora. ¿Qué me va a enseñar un curso?` },
      { type: 'quote', speaker: 'tasha', mood: 'calm',
        text: `Del joystick, seguro nada. Del suelo debajo, del acero encima y del cable al lado, mucho.`,
        narration: `Del joystick, seguro nada. Del suelo debajo, del acero encima y del cable al lado, mucho. Soy Tasha, líder de cuadrilla, y en esta obra superviso las plataformas elevadoras. Ray tiene razón: sabe manejar. Pero eso no es lo que lastima a la gente.` },

      { type: 'text', heading: 'De qué se trata este curso de verdad',
        body: [`Los controles son fáciles. La gente se lastima por lo que hay alrededor de la máquina: suelo blando, una pendiente, un ducto arriba, una línea eléctrica, el viento, un cordón enganchado donde no va.`,
               `Cuatro hábitos sostienen este curso: <b>revísala</b>, <b>planéalo</b>, <b>amárrate a la plataforma</b> y <b>sabe cómo vas a bajar</b>.`],
        narration: `Los controles son fáciles. La mayoría los aprendió en diez minutos. La gente se lastima por lo que hay alrededor de la máquina. Suelo blando. Una pendiente. Un ducto arriba. Una línea eléctrica. El viento. Un cordón enganchado donde no va. Cuatro hábitos sostienen todo este curso. Revísala. Planéalo. Amárrate a la plataforma. Sabe cómo vas a bajar.` },

      { type: 'poll', id: 'm0-poll-walkaround',
        question: `Sé honesto. El mes pasado, ¿cuántas veces subiste en una plataforma elevadora sin darle antes una vuelta de inspección de verdad?`,
        options: [
          { label: 'Nunca. La reviso cada turno.', pct: 22 },
          { label: 'Una o dos veces', pct: 34 },
          { label: 'Casi todos los días, si alguien la usó ayer', pct: 31 },
          { label: '¿Cuál vuelta de inspección?', pct: 13 }
        ],
        note: `Resultados simulados de compañeros para este curso. La mayoría de los operadores que contestan con honestidad se la saltan cuando "alguien la usó ayer". El Módulo 3 explica por qué lo de ayer no cuenta.`,
        narration: `Escoge la que es verdad, no la que suena bien. Nadie ve tu respuesta más que tú.`,
        sb: { visual: 'Cuatro botones grandes; la gráfica de barras aparece después de elegir.', search: 'construction worker boom lift inspection', build: 'Storyline: elección libre de una opción, sin puntaje. La capa de resultados muestra barras fijas (22/34/31/13). Variable Poll_M0 guardada para la conversación final del M9.' } },

      { type: 'stats',
        items: [
          { value: '87', label: 'trabajadores murieron operando un elevador de pluma o una plataforma de tijera en cuatro años (todas las industrias)', source: 'NIOSH, con datos del BLS, 2011–2014' },
          { value: '48', label: 'de esas 87 muertes fueron caídas de un nivel a otro', source: 'NIOSH, con datos del BLS, 2011–2014' },
          { value: '142', label: 'trabajadores de la construcción muertos y 1,450 lesionados en incidentes con plataformas elevadoras', source: 'CPWR, con datos del BLS, 2011–2016' }
        ],
        note: `Detrás de cada número hay una cuadrilla que regresó a casa con uno menos. Las causas se repiten: caídas, volcaduras, aplastamiento y líneas eléctricas. Cada una tiene una solución conocida y barata, y las vas a practicar todas.`,
        narration: `Ochenta y siete trabajadores murieron en elevadores de pluma y plataformas de tijera en cuatro años. Más de la mitad se cayeron. Solo en la construcción, más de ciento cuarenta muertes y mil cuatrocientos lesionados en seis años. Las causas se repiten. Caídas, volcaduras, aplastamiento, líneas eléctricas. Y cada una tiene una solución que puedes aplicar el lunes.`,
        sb: { visual: 'Tres recuadros de estadísticas; los números cuentan hacia arriba.', search: 'safety statistics icons', build: 'Rise: bloque Statement o Image & Text de tres columnas. Verificar NIOSH (cdc.gov/niosh/falls/aerial-lift) y la hoja informativa de CPWR antes de cada lanzamiento.' } },

      { type: 'table', title: 'Riverside Medical Office, fase de cerramiento',
        headers: ['', 'Dónde trabajan las plataformas'],
        rows: [
          ['Muro cortina', 'Fachadas este y norte, desde elevadores de pluma telescópica de 60 pies y de brazo articulado de 45 pies'],
          ['Atrio', 'Tres pisos de instalaciones MEP desde plataformas de tijera eléctricas, debajo de ductos, la tubería principal de rociadores y las vigas'],
          ['Techo', 'Dos tragaluces del atrio, colocados desde una pluma que alcanza por encima del pretil'],
          ['Estacionamiento norte', 'Tiene pendiente hacia River Road; relleno blando detrás de la banqueta nueva después de dos días de lluvia'],
          ['Servicios', 'Línea energizada de 13.2 kV a lo largo de River Road, a unos 30 pies de la fachada norte'],
          ['Programa', 'Cerrar el edificio antes de la primera helada. El vidrio es la ruta crítica']
        ],
        note: `Riverside y todas las personas en el proyecto son ficticios.`,
        narration: `Este es el trabajo. Plumas en el muro cortina, tijeras en el atrio, un tragaluz colocado por encima del pretil, un estacionamiento con pendiente que se ablandó con la lluvia, y una línea con corriente a lo largo de River Road. No te olvides de esa línea. Aparece mucho.` },

      { type: 'charintro', characters: ['tasha', 'ray', 'dee', 'marco', 'nina', 'vic', 'owen', 'safety'],
        narration: `Conoce a la cuadrilla. Yo, Tasha. Ray, nuestro capataz, con veintiocho años en el oficio. Dee, nuestra aprendiz, nueva en las plataformas de tijera. Marco, el superintendente, con la helada pisándole los talones. Nina, que dirige la cuadrilla de vidrio y dos de las plumas. Vic, el capataz eléctrico, que maneja las tijeras del atrio y respeta la línea de River Road. Owen, del patio de renta, que entrega las máquinas y las conoce todas. Y Jordan, nuestro gerente de seguridad, que firma tu evaluación práctica.`,
        sb: { visual: 'Ocho tarjetas de personajes con avatar ilustrado, nombre, puesto y una frase.', search: 'construction worker portrait hard hat', build: 'Rise: cuadrícula de Flashcards (8). Storyline: estados de personaje para cada uno.' } },

      { type: 'quote', speaker: 'dee', mood: 'worried',
        text: `¿La verdad? Me explicaron la tijera en dos minutos. Allá arriba hago lo que veo hacer a Ray.`,
        narration: `¿La verdad? Me explicaron la tijera en dos minutos. Allá arriba hago lo que veo hacer a Ray.` },

      { type: 'callout', variant: 'note', title: 'Sigue estas historias',
        body: `Ray engancha su cordón al acero del edificio "porque es más fuerte que ese anillito". Dee maneja una tijera que nadie le enseñó. Los dos vuelven a aparecer. Fíjate en el momento en que alguien pudo decir algo.`,
        narration: `Dos historias para seguir. Ray se engancha al acero del edificio porque, según él, es más fuerte que ese anillito. Y Dee maneja una tijera que nadie le enseñó de verdad. Los dos vuelven a aparecer. Fíjate en el momento en que alguien pudo decir algo.` }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm0-l2', title: 'Cómo funciona este curso y qué viene después', minutes: 7, blocks: [
      { type: 'mcq', id: 'm0-q-when',
        question: `Pregúntate antes de que te expliquemos nada. Pasas el examen final de este curso el viernes. ¿Cuándo puedes manejar la pluma de 60 pies en la fachada norte?`,
        options: [
          { text: `El viernes en la tarde. El certificado lo hace oficial.`, correct: false, fb: `Casi, pero no. El certificado solo cubre la parte teórica.` },
          { text: `Después del entrenamiento práctico, una evaluación práctica firmada y la familiarización con esa marca y modelo.`, correct: true, fb: `Correcto. Teoría, luego práctica, luego un evaluador calificado te observa, y luego aprendes esa máquina en particular.` },
          { text: `En cuanto tu capataz diga que ya estás listo.`, correct: false, fb: `Tu capataz te puede asignar. La autorización llega después del entrenamiento, la evaluación y la familiarización.` }
        ],
        explain: `Solo las personas autorizadas operan una plataforma elevadora. ANSI/SAIA A92.24 dice que el entrenamiento del operador es teoría más práctica más una evaluación, y exige familiarización antes de manejar un modelo que no has usado.`,
        cite: '1926.453(b)(2)(ii); ANSI/SAIA A92.24',
        narration: `Antes de explicarte cómo funciona, adivina.`,
        sb: { build: 'Storyline: elegir una opción, capas de retroalimentación por opción, sin puntaje. Alternativa en Rise: bloque Knowledge Check.' } },

      { type: 'process', title: 'Los cuatro pasos para operar una plataforma elevadora aquí',
        steps: [
          { title: '1 · Teoría (este curso)', body: `Peligros, reglas, inspección, evaluación de riesgos, protección contra caídas, líneas eléctricas, rescate. Unas cinco horas, a tu propio ritmo.` },
          { title: '2 · Entrenamiento práctico', body: `En una máquina del grupo y tipo que vas a operar, con un instructor calificado. Controles, traslado, posicionamiento, descenso de emergencia.` },
          { title: '3 · Evaluación práctica', body: `Un evaluador calificado te observa hacerlo de verdad y firma el formulario de evaluación práctica del operador. Pasas o lo repites.` },
          { title: '4 · Familiarización', body: `Antes de manejar una marca o modelo que no has usado: manual a bordo, controles, dispositivos de seguridad, descenso de emergencia, capacidades y lo que tenga de especial esa máquina.` }
        ],
        narration: `Este es el camino. Uno, este curso: la teoría. Dos, entrenamiento práctico en el tipo de máquina que vas a manejar. Tres, una evaluación práctica, donde un evaluador calificado te observa y firma. Cuatro, familiarización con cada marca y modelo antes de manejarlo la primera vez. Si te saltas uno, no estás autorizado. No es papeleo. Así es como encuentras el descenso de emergencia antes de necesitarlo.`,
        sb: { visual: 'Gráfico de cuatro pasos: libro → manos en los controles → firma en portapapeles → máquina con lista de verificación.', search: 'aerial lift training instructor', build: 'Rise: bloque Process, 4 pasos, un ícono por paso. Storyline: 4 pestañas con avance bloqueado.' } },

      { type: 'tabs',
        items: [
          { title: 'Operador', body: [`<b>Quién:</b> la persona en los controles.`, `<b>Le debe a la cuadrilla:</b> una inspección previa al uso, una revisión del área antes de subir, mantenerse dentro de las capacidades y saber cómo bajar a todos. Teoría + práctica + evaluación + familiarización.`] },
          { title: 'Ocupante', body: [`<b>Quién:</b> cualquier otra persona en la plataforma.`, `<b>Le debe a la cuadrilla:</b> protección contra caídas puesta, los pies en el piso, la vista arriba, y saber usar los controles de la plataforma y el paro de emergencia si el operador no puede. Recibe este curso más una explicación de esa máquina.`] },
          { title: 'Supervisor', body: [`<b>Quién:</b> el capataz o líder que asigna el trabajo.`, `<b>Le debe a la cuadrilla:</b> solo operadores entrenados, evaluados y familiarizados; ocupantes informados; una evaluación de riesgos y un plan de rescate antes de que alguien suba; y parar una plataforma que no está bien.`] }
        ],
        narration: `Tres papeles, y puede que te toquen los tres en una semana. El operador maneja la máquina. El ocupante va de pasajero, y aun así tiene que saber bajarla si el operador no puede. El supervisor pone a la gente en las máquinas y es responsable del plan antes de que alguien se despegue del suelo. Abre cada pestaña.`,
        sb: { build: 'Rise: bloque Tabs (3 pestañas). Storyline: 3 botones con capas. Citar los papeles de ANSI/SAIA A92.22 y A92.24 en la nota de desarrollo.' } },

      { type: 'coursemap',
        narration: `Este es el mapa. Diez módulos y un examen final, unas cinco horas. Cada módulo dura de quince a treinta y cinco minutos, y el curso guarda dónde te quedaste. Haz uno a la hora de la comida y sigue con el próximo mañana.`,
        sb: { visual: 'Línea de tiempo de la fase de cerramiento de Riverside: los módulos como fases de la obra.', search: 'construction schedule timeline', build: 'Rise: bloque Timeline o Process generado de la lista de módulos.' } },

      { type: 'accordion',
        items: [
          { title: 'Cómo funciona cada módulo', body: `Primero decides: casi todas las lecciones empiezan con una decisión que podrías equivocar. Luego el porqué, con la regla como comprobante. Luego algo que puedes usar el lunes.` },
          { title: 'Repasos de conocimientos', body: `De 3 a 5 preguntas de práctica al final de los Módulos 1 al 8. No cuentan para la calificación. La retroalimentación explica el porqué y cita la regla.` },
          { title: 'Examen final', body: `35 preguntas de situaciones en Riverside. Necesitas 80% <b>y acertar las 7 preguntas críticas</b>, como amarrarte a la plataforma y la distancia a las líneas eléctricas. 3 intentos. Si fallas una, el curso te regresa primero a ese módulo.` },
          { title: 'La evaluación práctica', body: `Ocho puntos, observados en una máquina real: inspección previa al uso, familiarización, evaluación de riesgos, amarre, manejo y posicionamiento, distancia a líneas eléctricas, descenso de emergencia y explicarle la máquina a un ocupante.` },
          { title: 'Qué significa el certificado', body: `Dice que terminaste la teoría. <b>No</b> te autoriza a manejar una plataforma elevadora. Eso lo hacen la evaluación práctica firmada y la familiarización.` }
        ],
        narration: `Ábrelos cuando quieras los detalles. El que debes leer dos veces es el último. El certificado al final dice que terminaste la teoría. No te sienta en los controles. Eso lo hacen la evaluación práctica y la familiarización.` },

      { type: 'callout', variant: 'warning', title: 'El certificado no es la autorización',
        body: `Solo las personas autorizadas manejan una plataforma elevadora. Este curso es la teoría. Tu autorización llega después del entrenamiento práctico, una evaluación práctica firmada y la familiarización con cada marca y modelo que vas a manejar.`,
        cite: '1926.453(b)(2)(ii); ANSI/SAIA A92.24',
        narration: `Una vez más, porque la gente se equivoca en esto. Pasar este curso no te autoriza a manejar una plataforma elevadora. Eso lo hacen la evaluación práctica y la familiarización.` },

      { type: 'reflect', id: 'm0-gut-lift',
        prompt: `Pregúntate: ¿en cuál plataforma de tu obra menos te gustaría estar si se apagara a toda altura? ¿Por qué?`,
        placeholder: `Solo tú ves esto. Cuál máquina, dónde y qué te preocupa de ella.`,
        narration: `Pregúntate. Solo tú vas a ver esto. ¿En cuál plataforma de tu obra menos te gustaría estar si se apagara a toda altura? ¿Y por qué?`,
        sb: { build: 'Texto libre en Storyline (variable Gut_M0), sin calificación; o Knowledge Check abierto en Rise.' } },

      { type: 'callout', variant: 'monday', title: 'Para el lunes',
        body: `Ve a la plataforma que vas a usar la próxima vez. Busca la caja del manual y ábrela. ¿Está ahí el manual del operador de esa marca y modelo? Encuentra los controles de tierra y el descenso de emergencia. Si no los encuentras, pregunta antes de subir.`,
        narration: `Para el lunes, ve a la plataforma que vas a usar la próxima vez. Busca la caja del manual y ábrela. ¿De verdad está ahí el manual de esa marca y modelo? Luego encuentra los controles de tierra y el descenso de emergencia. Si no los encuentras, pregunta antes de subir. Lo vas a necesitar en el Módulo 8.` }
    ] }
  ]
});
