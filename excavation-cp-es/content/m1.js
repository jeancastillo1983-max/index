/* ==========================================================================
   Module 1 — The wall that gave no warning (30 min · Rise + Storyline)
   Objectives: recognize why a trench wall can fail without warning and why
   "it's held all morning" proves nothing; name the mindsets that keep crews in
   unprotected trenches; practice the first words to a foreman who says
   "we've never had a cave-in."
   ========================================================================== */
COURSE.addModule({
  id: 'm1', num: 1, title: 'La pared que no avisó', minutes: 30,
  build: 'Rise + Storyline',
  tagline: 'La buena arcilla aguanta. Hasta el minuto en que no.',
  objectives: [
    'Explicar por qué la pared de una zanja puede fallar sin aviso y por qué una pared que aguantó toda la mañana no prueba nada.',
    'Nombrar las mentalidades ("nunca hemos tenido un derrumbe", "es un trabajo corto", el programa, el orgullo de la cuadrilla) que mantienen a la gente en zanjas sin protección.',
    'Usar un guion corto y respetuoso para impedir la entrada a una zanja sin protección.'
  ],
  citations: ['1926.652(a)(1)', '1926.651(c)(2)', '1926.651(j)(2)', '1926.651(k)(2)', '1926.650(b)', 'NIOSH Preventing Trenching Fatalities (2019)'],
  jobAids: [{ title: 'Guiones para parar el trabajo', file: 'jobaids/stop-work-scripts.html',
              pdf: 'jobaids/pdf/stop-work-scripts.pdf', desc: 'Palabras cortas y respetuosas para impedir la entrada y parar el trabajo en una excavación insegura.' }],
  lessons: [

    /* ------------------------------------------------------------------ */
    { id: 'm1-l1', title: 'Lunes en el lateral pluvial', minutes: 10, blocks: [
      { type: 'hero', kicker: 'Módulo 1', title: 'La pared que no avisó',
        text: `Lunes, 7:10 a. m., el lateral pluvial en el lote norte. Seis pies de arcilla dura, paredes derechas, y Dee está en el borde con un nivel.`,
        narration: `Lunes en la mañana, siete y diez. Mi primera semana como persona competente en excavaciones. Wes excavó el lateral pluvial que cruza el lote norte a primera hora. Seis pies de profundidad, paredes derechas, arcilla dura. Y Dee está parada en el borde con un nivel de tubería, a punto de bajar.`,
        sb: { visual: 'Zanja tranquila en arcilla, temprano en la mañana, excavadora estacionada, nadie adentro. Ninguna imagen de lesiones en todo este módulo.', search: 'trench excavation clay morning', build: 'Rise: bloque Banner con imagen.' } },

      { type: 'art', src: 'assets/art/scene-lateral.svg',
        alt: 'El lateral pluvial de Riverside: una zanja de 6 pies con paredes verticales de arcilla en el lote norte, una excavadora al fondo, un montón de material excavado a lo largo de un borde y miembros de la cuadrilla en el borde.',
        caption: `El lateral pluvial a las 7:10. Vas a recorrer esta zanja peligro por peligro en el Módulo 4.`,
        narration: `Échale un ojo. Paredes derechas, un montón de material excavado, la excavadora al fondo. Vamos a regresar a recorrer esta zanja con calma en el Módulo 4. Por ahora, a quien estoy mirando es a la gente.`,
        sb: { visual: 'Arte de escena assets/art/scene-lateral.svg (sin zonas interactivas en este módulo).', search: 'trench excavation spoil pile excavator', build: 'Rise: bloque Image. Storyline: imagen base de la diapositiva para el escenario.' } },

      { type: 'dialogue', title: 'En el borde',
        lines: [
          { speaker: 'dee', text: `Ray, ¿quieres que baje a revisar el nivel de ese primer tubo?` },
          { speaker: 'ray', text: `Ándale. Esta arcilla aguanta todo el día. Podrías colgar un cuadro en esa pared.` },
          { speaker: 'wes', text: `La excavé yo mismo. No se cayó ni una migaja.` },
          { speaker: 'tasha', text: `(para mí) Sin caja. Sin talud. Seis pies. Y Dee ya tiene una bota en el material excavado.` },
          { speaker: 'ray', text: `Veintiocho años, Tasha. Nunca hemos tenido un derrumbe.` }
        ],
        narration: `Escucha cómo se van juntando las razones. La arcilla aguanta. A Wes no se le cayó ni una migaja. Veintiocho años, nunca un derrumbe. Todo eso es cierto. Nada de eso es un sistema de protección.`,
        sb: { visual: 'Globos de diálogo con avatares, una línea por toque.', search: 'n/a', build: 'Diálogo en Storyline: Next avanza; estados de personaje (Ray seguro, Dee con ganas, Tasha preocupada).' } },

      { type: 'scenario', id: 'm1-monday', title: 'Tú decides: Dee está a punto de bajar',
        intro: `Dee se está subiendo al montón de material excavado para bajar. Tienes unos segundos.`,
        start: 'n1',
        nodes: {
          n1: { speaker: 'tasha', art: 'assets/art/scene-lateral.svg',
            text: `Dee ya va a medio camino sobre el material excavado. Ray me está mirando. ¿Qué hago?`,
            choices: [
              { text: `Dejo que Dee revise el nivel. Es una medida rápida y la pared se ve firme.`, next: 'end_quick', tone: 'bad', fb: `"Una medida rápida" es como casi todos terminan en una zanja sin protección. La pared no sabe que es rápido.`, cite: '1926.652(a)(1)' },
              { text: `"Dee, espérate. Nadie entra hasta que tengamos protección en esta zanja."`, next: 'n2', tone: 'good', fb: `Primero detén la entrada. Puedes explicar cuando nadie esté en riesgo.`, cite: '1926.652(a)(1)' },
              { text: `Le digo a Dee que se quede cerca del lado de la escalera y que lo haga rápido.`, next: 'end_ladder', tone: 'bad', fb: `Una escalera te saca de una zanja. No detiene una pared. Y todavía no hay escalera.`, cite: '1926.651(c)(2)' }
            ] },
          n2: { speaker: 'ray',
            text: `Ray se ríe. "Tasha. Es arcilla. Me he metido más hondo que esto sin nada cien veces. ¿Quieres perder una hora con una caja por una medida de nivel?"`,
            choices: [
              { text: `"Tú decides, Ray. Tú tienes los años."`, next: 'end_backdown', tone: 'bad', fb: `No le toca decidir a él. Te toca a ti. Eso es lo que significa la designación.`, cite: '1926.650(b)' },
              { text: `"Seis pies en arcilla igual necesitan protección, Ray. Wes puede poner la caja ahorita y Dee mide el nivel desde adentro. O Dee lo mide desde arriba con el estadal."`, next: 'n3', tone: 'good', fb: `Diste la regla y dos maneras de seguir trabajando. Así se gana esta.`, cite: '1926.652(a)(1)' },
              { text: `"Te voy a reportar si alguien entra ahí."`, next: 'n3b', tone: 'ok', fb: `Puede que detenga la entrada, pero las amenazas hacen que Ray se aferre. Empieza con la solución.` }
            ] },
          n3: { speaker: 'wes',
            text: `Wes se asoma de la cabina. "La caja está en la plataforma. Quince minutos para ponerla." Ray se encoge de hombros. "Está bien. Tu reloj."`,
            choices: [
              { text: `"Gracias, Wes. Antes de que la gires adentro: vamos a retirar ese material excavado del borde y a poner una escalera en la caja."`, next: 'end_good', tone: 'good', fb: `Arreglaste los dos peligros siguientes antes de que se volvieran la próxima discusión.`, cite: '1926.651(j)(2); 1926.651(c)(2)' },
              { text: `"Bien. Ponla y listo."`, next: 'end_ok', tone: 'ok', fb: `La caja es lo más importante. Pero el material excavado sigue en el borde y no hay forma de salir.` }
            ] },
          n3b: { speaker: 'ray',
            text: `Ray se queda callado y se aleja para llamar a Marco. Dee se queda arriba, mirando al suelo.`,
            choices: [
              { text: `Alcanzo a Ray: "No te quiero dejar mal. Ayúdame a meter la caja y los dos quedamos cubiertos."`, next: 'n3', tone: 'good', fb: `Arreglarlo rápido importa. Vas a necesitar a Ray de tu lado todos los días de esta obra.` },
              { text: `Dejo que se calme. Ya se le pasará.`, next: 'end_ok', tone: 'ok', fb: `La entrada está detenida, pero Ray va con Marco con su versión de lo que pasó.` }
            ] },
          end_good: { end: true, outcome: 'good', title: 'Quince minutos y una lección que Dee no olvida',
            text: `La caja entró, el material excavado se retiró del borde y Dee bajó por una escalera dentro de la caja. Ray dijo que era "de niñera". En la comida, Dee te preguntó cómo sabías. Esa es la verdadera victoria.`,
            cite: '1926.652(a)(1)' },
          end_ok: { end: true, outcome: 'ok', title: 'Protegidos, casi',
            text: `Nadie entró sin protección. Pero el material excavado sigue en el labio y no hay escalera, así que vas a tener una segunda conversación antes de las nueve.` },
          end_backdown: { end: true, outcome: 'bad', title: 'No pasó nada',
            text: `Dee midió el nivel y salió. No pasó nada. Ahora Dee sabe que la persona competente se echa para atrás cuando Ray presiona. Esa lección dura más que esta zanja.` },
          end_quick: { end: true, outcome: 'bad', title: 'La medida rápida',
            text: `No pasó nada. Esta vez. Dee aprendió que seis pies de arcilla están bien para "una rapidita". La próxima rapidita es en Riverside Avenue, en arena, junto al tráfico.` },
          end_ladder: { end: true, outcome: 'bad', title: 'Cerca de una escalera que no existe',
            text: `Dee entró sin protección y sin escalera. Una pared que se viene abajo no te da tiempo de llegar a una escalera, aunque esté en el hoyo.` }
        },
        narration: `Tú decides. Dee ya se está subiendo al material excavado. ¿Qué hago?`,
        sb: { visual: 'Escena del lateral pluvial; avatares por nodo; banners de resultado.', search: 'trench excavation worker ladder', build: 'Ramificación en Storyline: 4 diapositivas de decisión, 5 finales. La variable Ray_Thread (good/ok/bad) se vuelve a leer en M8.' } },

      { type: 'callout', variant: 'receipt', title: 'El comprobante',
        body: `Todos en una excavación de 5 pies o más necesitan un sistema de protección, a menos que esté completamente en roca estable. A menos de 5 pies, la persona competente igual examina el terreno y decide.`,
        cite: '1926.652(a)(1)',
        narration: `Esta es la regla detrás de esa decisión. Cinco pies o más, protección, a menos que todo sea roca estable. La arcilla no es roca. A menos de cinco pies, igual revisas, y si ves cualquier señal de derrumbe, la proteges.` },

      { type: 'continue', label: 'Siguiente: lo que de verdad es un derrumbe' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm1-l2', title: 'Lo que de verdad es un derrumbe', minutes: 10, blocks: [
      { type: 'text', heading: 'Wes vio uno',
        body: `En la comida le pregunté a Wes por qué no discutió lo de la caja. Dejó su sándwich. Y me contó esto.`,
        narration: `En la comida le pregunté a Wes por qué no se opuso a lo de la caja. Dejó su sándwich y me contó esto.` },

      { type: 'story', id: 'm1-story', speaker: 'wes',
        chapters: [
          { title: '1 · Buena arcilla', icon: 'layers',
            text: `Hace quince años. Línea de agua en un fraccionamiento. Siete pies, la mejor arcilla que he excavado. Paredes como cortadas con cuchillo. Teníamos una caja en la obra. Nadie quiso esperarla.`,
            choice: { question: '¿Dónde lo habrías parado tú?',
              options: [
                { text: `Todavía en ningún lado. Buena arcilla, paredes limpias, cuadrilla con experiencia.`, fb: `Eso es lo que pensaban todos ahí. Siete pies necesitan protección, se vean como se vean las paredes.` },
                { text: `Aquí mismo: la caja está en la obra y la zanja tiene siete pies. La caja entra antes que nadie.`, best: true, fb: `Sí. La solución estaba en el remolque. Lo único que faltaba era alguien que dijera "todavía no".` },
                { text: `Decirle a la cuadrilla que vigile bien las paredes.`, fb: `Vigilar no ayuda. Una pared se puede venir abajo más rápido de lo que alguien puede reaccionar.` }
              ] } },
          { title: '2 · La tarde', icon: 'sun',
            text: `Hizo calor. La cara se secó y se veían grietitas a lo largo de arriba, a unos dos pies del borde. Yo estaba poniendo el material excavado justo ahí porque el giro era corto.`,
            choice: { question: '¿Qué cambió?',
              options: [
                { text: `Nada importante. La arcilla siempre se agrieta un poco cuando se seca.`, fb: `Las grietas paralelas al borde son la pared diciéndote que se está separando. Ponle material excavado encima y le agregaste peso justo donde está más débil.` },
                { text: `Grietas de tensión más carga de material excavado en el borde. Saca a la gente, retira el material por lo menos 2 pies y protege la zanja.`, best: true, fb: `Exacto. Las grietas son evidencia de un posible derrumbe. La gente sale hasta que se arregle.` },
                { text: `El calor. Dale a la cuadrilla un descanso para tomar agua.`, fb: `Bien para la cuadrilla, pero el problema es la pared, y nadie la está mirando.` }
              ] } },
          { title: '3 · La pared', icon: 'alert',
            text: `Sin ruido. Sin aviso. Un bloque de esa pared nada más se ladeó hacia adentro. Mikey estaba agachado sobre el tubo. Lo cubrió hasta el pecho en como un segundo.`,
            choice: { question: '¿Por qué no pudo salir?',
              options: [
                { text: `No estaba poniendo atención.`, fb: `Estaba haciendo su trabajo. Nadie le gana a una pared que se viene así de rápido, ponga atención o no.` },
                { text: `Un derrumbe se mueve en como un segundo, y la tierra pesa más de lo que cualquiera puede empujar. No hay nada a qué reaccionar.`, best: true, fb: `Correcto. Por eso la protección tiene que estar puesta antes de que alguien esté en el hoyo. No hay forma de reaccionar después.` },
                { text: `No había una escalera lo bastante cerca.`, fb: `La escalera importa para salir. No sirve de nada cuando la pared se viene primero.` }
              ] } },
          { title: '4 · Sacándolo', icon: 'clock',
            text: `Todos se metieron con palas. Yo casi meto el cucharón. El capataz me gritó que parara. Llegaron los bomberos, apuntalaron el hoyo y tardaron mucho en sacarlo. No pudo respirar completo en todo ese tiempo.`,
            choice: { question: '¿Qué era lo correcto para la cuadrilla?',
              options: [
                { text: `Meterse a escarbar con las manos. Cada segundo cuenta.`, fb: `Cada segundo cuenta, y por eso no se mete más gente a un hoyo sin protección. La misma pared se les puede venir encima a todos.` },
                { text: `Meter el cucharón y quitarle la tierra rápido.`, fb: `El cucharón lo puede golpear, y el peso de la máquina en el borde puede tumbar más pared. Ese capataz tenía razón.` },
                { text: `Parar la máquina, mantener a todos fuera del hoyo, llamar al 911 y decir "rescate en zanja", y tener lista a la cuadrilla para ayudar a los rescatistas.`, best: true, fb: `Sí. Vas a practicar esto minuto a minuto en el Módulo 8.` }
              ] } },
          { title: '5 · Después', icon: 'user',
            text: `Mikey vivió. Una recuperación larga. Nunca regresó al trabajo bajo tierra. Lo que no me deja es que tuvimos la caja en el remolque todo el tiempo. Ahora la pongo, y no discuto con quien diga "todavía no".`,
            choice: { question: '¿Quién pudo haberlo parado?',
              options: [
                { text: `Mikey. Él se metió.`, fb: `Se metió al hoyo que su cuadrilla le dio. Echarle la culpa no le enseña nada a nadie.` },
                { text: `Quien estaba ahí todos los días con ojo para verlo y la autoridad para decir "todavía no". Esa es la persona competente.`, best: true, fb: `Ese es el trabajo que estás tomando.` },
                { text: `Nadie. A veces la tierra nomás se cae.`, fb: `Se cayó por razones que se podían ver: la profundidad, la falta de caja, las grietas, el material excavado en el borde.` }
              ] } }
        ],
        narration: `Wes lo cuenta con sus propias palabras. Después de cada capítulo, escoge dónde habrías intervenido tú.`,
        sb: { visual: 'Cinco tarjetas de capítulo con íconos sencillos. Avatar de Wes. Ninguna imagen de lesiones; el sepultamiento se describe, nunca se muestra.', search: 'excavator operator portrait', build: 'Storyline: 5 diapositivas, cada una de elegir una opción con 3 capas de retroalimentación. La variable Wes_Best cuenta las mejores respuestas. Alternativa en Rise: bloque Scenario.' } },

      { type: 'quote', speaker: 'wes', mood: 'serious',
        text: `La caja estuvo en el remolque todo el tiempo.`,
        narration: `La caja estuvo en el remolque todo el tiempo. Esa es la frase de Wes que me guardo.` },

      { type: 'stats',
        items: [
          { value: '3,000+ lb', label: 'una yarda cúbica de tierra: más o menos un carro compacto', source: 'NIOSH, Preventing Trenching Fatalities (2019)' },
          { value: '1 segundo', label: 'más o menos lo que Wes dice que tardó. Un derrumbe se mueve de golpe; no hay nada a qué reaccionar', source: 'La historia es un caso compuesto. Definición de derrumbe: 1926.650(b)' },
          { value: '0', label: 'maneras de ganarle corriendo. La protección entra antes que la gente', source: '1926.652(a)(1)' }
        ],
        note: `Una persona sepultada hasta el pecho no puede expandir los pulmones contra ese peso. Por eso no existe el "lo sacamos rápido".`,
        narration: `Esta es la física. Una yarda cúbica de tierra pesa lo mismo que un carro chico. Una pared se mueve en como un segundo. Y una persona sepultada hasta el pecho no puede empujar contra ese peso para respirar. No hay forma de ganarle corriendo ni de sacarlo rápido. La única solución es que la protección esté en el hoyo antes que cualquier persona.`,
        sb: { visual: 'Recuadros de estadísticas; un cubo de tierra junto a la silueta de un carro compacto.', search: 'soil weight car comparison', build: 'Rise: bloque Statement o diseño de tres columnas.' } },

      { type: 'cards', mode: 'myth', title: '¿Mito o verdad de campo?',
        cards: [
          { front: `"Lo voy a ver venir."`, verdict: 'myth',
            back: `Muchas veces las paredes no dan un aviso al que puedas reaccionar. La de Wes no hizo ruido. Las grietas que se ven son avisos para la persona competente, antes de que alguien esté adentro.`, cite: '1926.651(k)(2)' },
          { front: `"La buena arcilla aguanta."`, verdict: 'myth',
            back: `La arcilla aguanta hasta que se seca, se agrieta, se moja, le cargan material excavado o la sacude el tráfico. Solo la roca estable está exenta de protección.`, cite: '1926.652(a)(1)' },
          { front: `"Es un trabajo corto. Entrar y salir."`, verdict: 'myth',
            back: `Una pared que falla tarda un segundo. En los trabajos cortos se salta la protección porque parecen demasiado cortos para molestarse.` },
          { front: `"Si alguien queda sepultado, lo sacamos escarbando."`, verdict: 'myth',
            back: `Más gente en un hoyo sin protección significa más gente debajo del próximo desprendimiento. Para, mantén a todos fuera, llama al 911 y di "rescate en zanja".` },
          { front: `"El material excavado va por lo menos a 2 pies del borde."`, verdict: 'truth',
            back: `El material excavado, la tubería y el equipo se quedan a 2 pies o detrás de un dispositivo de retención, para que no rueden adentro ni carguen la pared.`, cite: '1926.651(j)(2)' },
          { front: `"Una zanja de 4 pies o más necesita una salida a no más de 25 pies."`, verdict: 'truth',
            back: `Escalera, escalera fija o rampa, para que nadie tenga que moverse más de 25 pies de lado para salir.`, cite: '1926.651(c)(2)' }
        ],
        narration: `Todas estas las has oído en una obra. Decide cada una antes de voltearla. Fíjate en cuáles fallaste. Tu cuadrilla también las cree.`,
        sb: { visual: 'Seis tarjetas que se voltean: la frase al frente; sello de veredicto (MITO en rojo / VERDAD DE CAMPO en verde) atrás.', search: 'construction workers talking trench', build: 'Rise: bloque Flashcards (6 tarjetas). Storyline: estados de tarjeta Normal/Volteada con sello de veredicto.' } },

      { type: 'video', media: 'vid_m1',
        caption: `Historias reales de la campaña de seguridad en zanjas (video en inglés). La cuadrilla de Riverside es ficticia; estas personas no.`,
        watchFor: `Fíjate en lo que ya estaba en la obra, o lo que ya se sabía, antes de que la pared se moviera.`,
        narration: `Wes es un personaje compuesto de muchas historias reales. Las personas de este video son reales. Fíjate en lo que tenían, o lo que sabían, antes de que la pared se moviera.`,
        sb: { visual: 'Video de YouTube incrustado: historia sobre prevención de derrumbes en zanjas.', search: 'n/a (web video)', build: 'Rise: Multimedia > bloque Embed. Storyline: Web Object.' } },

      { type: 'callout', variant: 'field-check', title: 'Revisión en campo',
        body: `¿Hay caja de zanja, apuntalamiento o un plan de talud para cada excavación abierta en tu obra hoy? Si una está "en el remolque", ¿quién decide cuándo entra?`,
        input: true,
        narration: `Piensa en tu obra hoy. ¿Hay protección en cada excavación donde entra gente? Si la caja está en el remolque, ¿quién decide cuándo entra?` },

      { type: 'continue', label: 'Siguiente: lo que le dirías a Ray' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm1-l3', title: 'Lo que le dirías a Ray', minutes: 10, blocks: [
      { type: 'text', heading: 'La misma zanja, cuatro excusas',
        body: `Cada zanja sin protección viene con una frase que hace que suene bien. Clasifica lo que se oye en Riverside según la mentalidad que hay detrás.`,
        narration: `Cada zanja sin protección viene con una frase que hace que suene bien. Vamos a clasificar lo que dice la cuadrilla de Riverside según la mentalidad que hay detrás.` },

      { type: 'sort', id: 'm1-mindsets', title: 'Nombra la mentalidad',
        prompt: `Toca una frase y luego toca la mentalidad que hay detrás.`,
        buckets: [
          { id: 'norm', label: 'Normalización', hint: `"Nunca hemos tenido un derrumbe."` },
          { id: 'opt', label: 'A mí no me va a pasar', hint: `"Lo voy a ver venir."` },
          { id: 'prod', label: 'Presión de producción', hint: `"Vamos atrasados."` },
          { id: 'cult', label: 'Cultura y orgullo de la cuadrilla', hint: `"Las cajas son para novatos."` }
        ],
        items: [
          { text: `"Veintiocho años y nunca hemos tenido un derrumbe."`, bucket: 'norm', fb: `Una racha larga de suerte se convierte en prueba. La tierra no conoce tu récord.` },
          { text: `"Siempre ponemos el primer tubo antes de que llegue la caja."`, bucket: 'norm', fb: `El "siempre" es lo que lo delata.` },
          { text: `"Voy a oír cuando truene antes de que se caiga."`, bucket: 'opt', fb: `La pared de Wes no hizo ruido. No hay nada a qué reaccionar.` },
          { text: `"Nada más estoy abajo dos minutos para poner el nivel."`, bucket: 'opt', fb: `Una pared falla en como un segundo. Dos minutos es más que suficiente.` },
          { text: `"La ciudad cierra la calle el lunes. En este tramo sáltate la caja."`, bucket: 'prod', fb: `La ventana del permiso es real. La pared también.` },
          { text: `"Pon el material ahí mismo, el giro es más corto y vamos atrasados."`, bucket: 'prod', fb: `Giro más rápido, borde más pesado. El material excavado va por lo menos a 2 pies.` },
          { text: `"Un tubero de verdad no necesita caja para seis pies de arcilla."`, bucket: 'cult', fb: `El orgullo hace que la protección parezca debilidad.` },
          { text: `"Dee, no seas tú quien nos atrase preguntando por la caja."`, bucket: 'cult', fb: `Esta le enseña a la aprendiz a quedarse callada. Esa es la parte peligrosa.` }
        ],
        sb: { visual: 'Ocho tarjetas en forma de globo de diálogo; cuatro contenedores con etiqueta.', search: 'construction crew talking', build: 'Arrastrar y soltar en Storyline: 8 elementos para arrastrar, 4 destinos, retroalimentación por elemento; Submit se activa cuando todos están colocados.' } },

      { type: 'tabs',
        items: [
          { title: 'Normalización', body: [`<b>Suena así:</b> "Nunca hemos tenido un derrumbe."`, `<b>Lo que dices:</b> "Te creo. ¿Qué es diferente hoy?" Relleno, agua, tráfico, un corte más hondo, alguien nuevo. Luego arregla el hoyo, no a la persona.`] },
          { title: 'A mí no me va a pasar', body: [`<b>Suena así:</b> "Lo voy a ver venir."`, `<b>Lo que dices:</b> No discutas de habilidad. Habla de física: "Una yarda de tierra es un carro. Nadie le gana a un carro que le cae encima."`] },
          { title: 'Presión de producción', body: [`<b>Suena así:</b> "Nada más mete el tubo, vamos atrasados."`, `<b>Lo que dices:</b> Lleva la solución junto con el problema: "Quince minutos para la caja, o la calle cerrada un mes si alguien queda sepultado."`] },
          { title: 'Cultura de la cuadrilla', body: [`<b>Suena así:</b> "Las cajas son para novatos."`, `<b>Lo que dices:</b> Hazlo ver como lo que hace un profesional: "Dee te copia. Enséñale cómo prepara un hoyo un profesional."`] }
        ],
        narration: `Nombrar la mentalidad es la mitad. La otra mitad es lo que contestas. Abre cada pestaña. Vas a practicar esto de verdad en el Módulo 8, con Marco y Ray llevándote la contraria.`,
        sb: { build: 'Rise: bloque Tabs (4 pestañas). Cada pestaña: "Suena así" + "Lo que dices".' } },

      { type: 'dialogue', title: 'Práctica: a la mañana siguiente',
        lines: [
          { speaker: 'ray', text: `Ayer nos hiciste ver lentos, Tasha. Veintiocho años, nunca un derrumbe.` },
          { speaker: 'tasha', text: `Lo sé, Ray. Ese récord es buena parte de por qué la cuadrilla te hace caso.` },
          { speaker: 'tasha', text: `Así que ayúdame a cuidarlo. La calle es relleno viejo junto al tráfico. No es tu arcilla del lote norte.` },
          { speaker: 'ray', text: `...La calle es diferente. En eso te doy la razón.` },
          { speaker: 'tasha', text: `Entonces pongamos la regla juntos: nadie pasa de cinco pies sin la caja. Tú lo dices en la reunión de arranque.` },
          { speaker: 'ray', text: `Está bien. Pero tú invitas el café.` }
        ],
        narration: `Así suena cuando sale bien. Fíjate que no discutí su récord. Le pedí que me ayudara a cuidarlo, y le di la tarea de decirlo en la reunión de arranque.`,
        sb: { visual: 'Globos de diálogo; Ray se va suavizando a lo largo de la conversación.', search: 'n/a', build: 'Diálogo en Storyline con estados de personaje (Ray a la defensiva → tranquilo).' } },

      { type: 'reflect', id: 'm1-gut-never',
        prompt: `Pregúntate: ¿Quién en tu cuadrilla dice "nunca hemos tenido un derrumbe"? ¿Qué le contestarías, con tus propias palabras?`,
        placeholder: `Solo tú ves esto. Escribe la frase exacta que usarías.`,
        narration: `Pregúntate. Solo tú vas a ver esto. ¿Quién en tu cuadrilla dice "nunca hemos tenido un derrumbe"? Escribe la frase que de verdad le contestarías.`,
        sb: { build: 'Entrada de texto en Storyline (variable GutCheck_M1) o Knowledge Check abierto en Rise, sin calificación.' } },

      { type: 'download', title: 'Guiones para parar el trabajo',
        desc: `Palabras cortas y respetuosas para impedir la entrada a una zanja sin protección y poner en marcha la solución.`,
        file: 'jobaids/stop-work-scripts.html', pdf: 'jobaids/pdf/stop-work-scripts.pdf',
        narration: `Aquí tienes un juego de guiones de bolsillo. Le vas a agregar más en el Módulo 8.` },

      { type: 'callout', variant: 'monday', title: 'Para el lunes',
        body: `Busca una excavación en tu obra donde entre gente. Revisa tres cosas antes de que alguien baje: profundidad, protección puesta y una escalera a no más de 25 pies. Si falta una, nadie entra hasta que se arregle.`,
        cite: '1926.652(a)(1); 1926.651(c)(2)',
        narration: `Esta es tu tarea para el lunes. Escoge una excavación donde entre gente. Revisa tres cosas antes de que alguien baje: qué tan honda es, si la protección está puesta, y si hay una escalera a no más de veinticinco pies. Si falta una, nadie entra hasta que se arregle.` }
    ] }
  ],

  kc: { title: 'Repaso de conocimientos: Módulo 1', questions: [
    { question: `La zanja de Wes tenía 7 pies de profundidad en arcilla dura con paredes limpias y derechas. ¿Qué protección necesitaba?`,
      options: [
        { text: `Ninguna. La arcilla dura con paredes limpias es estable.`, correct: false, fb: `Solo la roca estable está exenta. La arcilla es suelo.` },
        { text: `Un sistema de protección (talud, apuntalamiento o escudo), porque tiene 5 pies o más y no es roca estable.`, correct: true, fb: `Correcto. La profundidad marca el requisito, no lo bien que se vean las paredes.` },
        { text: `Solo una escalera, porque las paredes todavía no tenían grietas.`, correct: false, fb: `También se requiere escalera, pero es un medio de salida, no protección.` }
      ],
      explain: `Cada trabajador en una excavación de 5 pies o más debe estar protegido contra derrumbes, a menos que la excavación esté completamente en roca estable.`, cite: '1926.652(a)(1)' },
    { question: `Ray dice: "Veintiocho años y nunca hemos tenido un derrumbe." ¿Qué mentalidad es esa?`,
      options: [
        { text: `Normalización: una racha larga de suerte se siente como prueba de que el riesgo ya no existe.`, correct: true, fb: `Sí. El récord es real; la conclusión no.` },
        { text: `Presión de producción`, correct: false, fb: `Nadie mencionó el programa. Es la historia la que está hablando.` },
        { text: `No es una mentalidad. Es evidencia de que la cuadrilla está segura.`, correct: false, fb: `Los resultados pasados no cambian el suelo de la zanja de hoy.` }
      ],
      explain: `Normalización del riesgo: cada vez que un atajo funciona, la cuadrilla se confía más, aunque la exposición no haya cambiado.`, cite: '1926.652(a)(1)' },
    { question: `Un compañero queda sepultado hasta el pecho en una zanja sin protección. ¿Qué debe hacer primero la cuadrilla?`,
      options: [
        { text: `Meterse con palas y escarbar rápido.`, correct: false, fb: `Eso pone a más gente debajo del próximo desprendimiento.` },
        { text: `Parar el equipo cercano, mantener a todos fuera de la zanja, llamar al 911 y decir "rescate en zanja".`, correct: true, fb: `Correcto. No crees más víctimas. Pon en camino a rescatistas capacitados ya.` },
        { text: `Usar el cucharón de la excavadora para quitarle la tierra.`, correct: false, fb: `El cucharón puede golpear a la víctima, y la máquina en el borde puede derrumbar más pared.` }
      ],
      explain: `Los rescatistas sin capacitación que entran a una zanja sin protección muchas veces terminan siendo víctimas. Para el equipo y la vibración, mantén a la gente fuera, pide rescate en zanja y prepara la información para los socorristas.`, cite: '1926.651(k)(2)' },
    { question: `Wes vio grietas paralelas al borde, a unos 2 pies, con material excavado amontonado encima. ¿Qué hace la persona competente?`,
      options: [
        { text: `Seguir trabajando y vigilar las grietas.`, correct: false, fb: `Las grietas son evidencia de un posible derrumbe. Vigilarlas no es una precaución.` },
        { text: `Sacar a la cuadrilla de la zanja hasta que se arregle el peligro: material excavado retirado por lo menos 2 pies y la zanja protegida.`, correct: true, fb: `Sí. Primero afuera, luego se arregla, luego de regreso.` },
        { text: `Anotarlo en la inspección de mañana.`, correct: false, fb: `Mañana es demasiado tarde. De inmediato significa ahora.` }
      ],
      explain: `Cuando la persona competente encuentra evidencia de un posible derrumbe, se saca a los trabajadores expuestos hasta que se tomen precauciones. El material excavado se queda por lo menos a 2 pies del borde.`, cite: '1926.651(k)(2); 1926.651(j)(2)' }
  ] }
});
