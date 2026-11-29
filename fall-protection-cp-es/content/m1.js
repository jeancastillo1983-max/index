/* ==========================================================================
   Module 1 — The fall that didn't have to happen (30 min · Rise + Storyline)
   Objectives: trace the chain of small decisions that led to a fall; name the
   four mindsets (normalization, "won't happen to me", production pressure,
   crew culture) in your own crew.
   ========================================================================== */
COURSE.addModule({
  id: 'm1', num: 1, title: 'La caída que no tenía que pasar', minutes: 30,
  build: 'Rise + Storyline',
  tagline: 'Nadie decidió dejar caer a Luis. Mucha gente decidió cosas pequeñas.',
  hero: 'img_m1_hero',
  objectives: [
    'Rastrear la cadena de pequeñas decisiones que llevó a una caída.',
    'Nombrar las cuatro mentalidades (normalización, "a mí no me va a pasar", presión de producción, cultura de la cuadrilla) en tu propia cuadrilla.'
  ],
  citations: ['1926.501(b)(1)', '1926.502(d)(16)', '1926.502(d)(20)', '1926.502(b)', '1926.502(i)', 'BLS CFOI 2024'],
  lessons: [

    /* ------------------------------------------------------------------ */
    { id: 'm1-l1', title: 'Luis, en sus propias palabras', minutes: 10, blocks: [
      { type: 'hero', kicker: 'Módulo 1', title: 'La caída que no tenía que pasar',
        text: `Luis estaba amarrado. Aun así pegó en la losa. Cinco capítulos cortos. Después de cada uno, tú decides dónde lo habrías parado.`,
        media: 'img_m1_hero',
        narration: `Este módulo empieza con un hombre llamado Luis. Era buen trabajador, cuidadoso, con quince años en el oficio. Estaba amarrado cuando se cayó. Aun así pegó en la losa. Te va a contar cómo, en cinco partes cortas. Después de cada una, quiero que decidas: ¿dónde habrías parado esto?`,
        sb: { visual: 'Obra tranquila y vacía al amanecer. Ninguna imagen de lesiones en todo este módulo.', search: 'empty construction site morning', build: 'Rise: bloque Banner. Las tarjetas de capítulo usan solo íconos.' } },

      { type: 'story', id: 'm1-luis', speaker: 'luis',
        chapters: [
          { title: '1 · La obra', icon: 'building',
            text: `Hace nueve años. Remodelación de una bodega, construyendo un mezanine de acero. Doce pies de altura. Las últimas dos semanas de la obra y el contratista general iba muy atrasado. Todos andaban a las carreras. Me gustaba ese trabajo. Buena cuadrilla.`,
            choice: { question: '¿Dónde habrías parado esto?',
              options: [
                { text: `Todavía no hay nada que parar. Es una obra normal.`, fb: `Se ve normal. De eso se trata. Pero "atrasados y a las carreras" es el primer eslabón. Con presión es cuando se saltan los montajes.` },
                { text: `Preguntar quién planeó la protección contra caídas del lado abierto del mezanine antes de que alguien trabaje ahí.`, best: true, fb: `Sí. Peligro previsible: ese lado abierto se iba a trabajar. El plan debe existir antes que el trabajo.` },
                { text: `Conseguirle horas extra a la cuadrilla para que no tenga que apurarse.`, fb: `Puede ayudar con el ritmo, pero no cierra el borde. Las horas no son un sistema de protección contra caídas.` }
              ] } },
          { title: '2 · El anclaje', icon: 'anchor',
            text: `El barandal para el lado abierto llegó tarde, así que el capataz dijo que nos amarráramos. El único anclaje que encontré fue un perno de ojo empotrado en la losa, justo a mis pies. Eslinga con amortiguador de seis pies. Me enganché. Me sentía bien. Lo estaba haciendo bien.`,
            choice: { question: '¿Dónde habrías parado esto?',
              options: [
                { text: `En ningún lado. Está amarrado a un anclaje con una eslinga con amortiguador.`, fb: `Eso pensó Luis. Estar amarrado no es lo mismo que estar protegido. Fíjate dónde está el anclaje y qué tan abajo está el piso.` },
                { text: `La altura del anclaje. Un anclaje a nivel de los pies con una eslinga de 6 pies en un mezanine de 12 pies no lo puede parar antes de la losa.`, best: true, fb: `Eso es. Desde un anclaje a nivel de los pies podía tener una caída libre de unos 11 pies, y el sistema necesita más de 15 pies debajo de él. Solo tenía 12.` },
                { text: `La marca de la eslinga. Unas son mejores que otras.`, fb: `La marca no era el problema. Cualquier eslinga de 6 pies amarrada a sus pies habría hecho lo mismo.` }
              ] } },
          { title: '3 · La costumbre', icon: 'repeat',
            text: `El montacargas subía las viguetas hasta el borde. Nos asomábamos y agarrábamos la tarima cuando quedaba a nivel. Todos lo hacían. Lo hicimos toda la obra. Nunca hubo problema.`,
            choice: { question: '¿Dónde habrías parado esto?',
              options: [
                { text: `Mover la zona de descarga lejos del borde y guiar las cargas con un cabo guía.`, best: true, fb: `Correcto. Cambia el montaje para que nadie tenga que estirarse sobre el borde. "Nunca hubo problema" es solo suerte que todavía no se acaba.` },
                { text: `Decirles que tengan más cuidado al asomarse.`, fb: `Ya creen que tienen cuidado. Arregla el trabajo, no la actitud.` },
                { text: `Está bien. Estaban amarrados.`, fb: `Estar amarrados hacía que estirarse se sintiera seguro. Así es como una costumbre empeora.` }
              ] } },
          { title: '4 · La caída', icon: 'arrow-down',
            text: `Una tarima subió chueca. La agarré, se movió, di un paso atrás para recuperar el equilibrio y no había nada. La eslinga hizo su trabajo. El amortiguador se desgarró como debe. Y mis botas pegaron en la losa de todos modos.`,
            choice: { question: '¿Qué lo habría mantenido lejos de la losa?',
              options: [
                { text: `Una eslinga más corta amarrada al mismo anclaje.`, fb: `Mejor, pero sigue siendo un anclaje a nivel de los pies. Más corta ayuda; no arregla la geometría.` },
                { text: `Barandal en el lado abierto antes de que nadie trabajara ahí, o un anclaje arriba de la cabeza o una línea de vida autorretráctil si el barandal todavía no estaba.`, best: true, fb: `Sí. Primero el barandal, para que nadie se caiga. Si tienes que detener la caída, ánclate arriba y mantén corta la caída libre.` },
                { text: `Nada. A veces los accidentes nada más pasan.`, fb: `Este era previsible: las cuentas de distancia libre estaban mal antes de que se enganchara.` }
              ] } },
          { title: '5 · Después', icon: 'clock',
            text: `Pelvis rota. Los dos talones. Catorce meses antes de caminar sin bastón. Nunca regresé al acero. Lo que me pesa es que todos me vieron amarrado y pensaron que estaba bien. Yo también.`,
            choice: { question: '¿Quién lo pudo haber parado?',
              options: [
                { text: `Luis. Fue su caída.`, fb: `Tomó una decisión razonable con lo que sabía. Echarle la culpa al que está en la losa no le enseña nada a nadie.` },
                { text: `Cualquiera que estuviera viendo el montaje y tuviera la autoridad para cambiarlo. En esa obra, debió haber sido la persona competente.`, best: true, fb: `Ese es el trabajo que estás asumiendo. No vigilar a quien no se amarra. Vigilar los montajes que se ven bien y no lo están.` },
                { text: `El fabricante de la eslinga.`, fb: `La eslinga funcionó exactamente como fue diseñada. Estaba montada donde no tenía cómo ganar.` }
              ] } }
        ],
        narration: `Luis lo va a contar con sus propias palabras. Después de cada capítulo, escoge dónde habrías intervenido. Cada vez hay una mejor respuesta, pero lee también la retroalimentación de las otras.`,
        sb: { visual: 'Cinco tarjetas de capítulo con íconos sencillos (edificio, anclaje, flechas de repetición, flecha hacia abajo, reloj). Avatar de Luis. Sin imágenes de lesiones.', search: 'older worker portrait cap (Content Library: casual male, 40s-50s)', build: 'Storyline: 5 diapositivas, cada una con una elección de una opción y 3 capas de retroalimentación. La variable Luis_Best cuenta las mejores respuestas; capa de resumen al final. Alternativa en Rise: bloque Scenario.' } },

      { type: 'quote', speaker: 'luis', mood: 'serious',
        text: `No fui descuidado. Fui cuidadoso de la manera equivocada.`,
        narration: `No fui descuidado. Fui cuidadoso de la manera equivocada. Esa es la frase de Luis que quiero que recuerdes.` },

      { type: 'art', src: 'assets/art/m1-luis-mezzanine.svg',
        alt: 'Diagrama de vista lateral: un mezanine de 12 pies con un anclaje a nivel de la losa. Las distancias apiladas debajo del anclaje (eslinga de 6 pies, 3.5 pies de desaceleración, 1 pie de estiramiento, 5 pies hasta las botas) suman 15.5 pies, más allá de la losa a 12 pies.',
        caption: `Las cuentas que nadie hizo. Las vas a hacer de verdad en el módulo 5.`,
        narration: `Estas son las cuentas que nadie hizo ese día. Seis pies de eslinga. Hasta tres pies y medio para que se desgarre el amortiguador. Como un pie de estiramiento del arnés. Y cinco pies desde el anillo D en su espalda hasta sus botas. Son quince pies y medio debajo del anclaje. La losa estaba a doce pies. El sistema funcionó perfectamente, y aun así no tenía cómo ganar.`,
        sb: { visual: 'Diagrama de distancia libre hecho con formas y un ícono de figura; la pila de medidas se anima hacia abajo desde el anclaje, un segmento a la vez.', search: 'n/a (custom diagram)', build: 'Storyline: 4 trayectorias de movimiento + textos en puntos de referencia de la línea de tiempo (sincronizados con la narración). Rise: bloque Image con pie de foto.' } },

      { type: 'callout', variant: 'receipt', title: 'El comprobante',
        body: `Un sistema personal de detención de caídas debe montarse de modo que el trabajador no pueda tener una caída libre de más de 6 pies <b>ni tocar ningún nivel inferior</b>. Estar amarrado no es la prueba. Pararse antes del piso sí lo es.`,
        cite: '1926.502(d)(16)(iii)',
        narration: `Y esta es la regla que lo respalda. Un sistema de detención de caídas tiene que montarse para que no puedas tener una caída libre de más de seis pies, y para que no puedas pegar en el nivel de abajo. El sistema de Luis falló en las dos.` },

      { type: 'video', media: 'vid_m1',
        caption: `Luis es una composición. Los trabajadores de este video no lo son (video en inglés).`,
        watchFor: `Pon atención al momento en que cada persona se dio cuenta de que el montaje estaba mal. Casi siempre es después, no antes.`,
        narration: `Luis es una composición de muchas historias reales. Las personas del siguiente video son reales. Pon atención a cuándo se dio cuenta cada una de que algo estaba mal. Casi siempre es después.`,
        sb: { visual: 'Video de YouTube incrustado: historia real de un sobreviviente de caída / prevención.', search: 'n/a (web video)', build: 'Rise: Multimedia > bloque Embed. Storyline: Web Object.' } },

      { type: 'continue', label: 'Siguiente: mitos con los que todos crecimos' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm1-l2', title: 'Mito o verdad de campo', minutes: 6, blocks: [
      { type: 'text', heading: 'Decide antes de voltearla',
        body: `Has oído todas estas en una obra. En cada tarjeta, decide: ¿mito o verdad de campo? Luego voltéala.`,
        narration: `Has oído cada una de estas en una obra. Algunas seguramente las has dicho tú. Decide cada una antes de voltearla.` },

      { type: 'cards', mode: 'myth', title: '¿Mito o verdad de campo?',
        cards: [
          { front: `"Los que tienen experiencia no se caen."`, verdict: 'myth',
            back: `La experiencia te hace más rápido y te da más confianza en el borde. La confianza es el problema. Luis tenía quince años en el oficio.` },
          { front: `"Una caída corta no te puede matar."`, verdict: 'myth',
            back: `La gente se muere cayendo de un piso: de escaleras, techos y bordes de losa. Cómo caes importa más que la altura. Un golpe en la cabeza contra el concreto desde 8 pies puede bastar.` },
          { front: `"Si estoy amarrado, estoy seguro."`, verdict: 'myth',
            back: `¿Amarrado a qué? ¿Con qué? ¿Con cuánta distancia libre? Luis estaba amarrado.`, cite: '1926.502(d)(16)' },
          { front: `"Un barandal es mejor que un arnés."`, verdict: 'truth',
            back: `Los barandales protegen a todos, todo el día, y nadie tiene que hacer nada bien en el momento en que se resbala. Primero la protección pasiva.`, cite: '1926.502(b)' },
          { front: `"La cinta de precaución alrededor de un hueco es protección contra caídas."`, verdict: 'myth',
            back: `La cinta es una advertencia, no una barrera. Necesitas un barandal que aguante 200 libras, o una cubierta asegurada, con capacidad para el doble de la carga y marcada.`, cite: '1926.502(i)' },
          { front: `"Una vez que el arnés te detiene, ya estás bien."`, verdict: 'myth',
            back: `Ahora estás colgando. La suspensión puede hacer que un trabajador se desmaye en minutos. El plan para bajarlo tiene que existir antes de la caída.`, cite: '1926.502(d)(20)' }
        ],
        narration: `Voltéalas una por una. Fíjate en cuáles fallaste. Esas son las que tu cuadrilla también cree.`,
        sb: { visual: 'Seis tarjetas que se voltean. Frente: la frase en letra condensada grande. Reverso: sello del veredicto (MITO en rojo / VERDAD DE CAMPO en verde) más 1-2 líneas.', search: 'construction worker talking', build: 'Rise: bloque Flashcards (6 tarjetas). Storyline: estados de tarjeta Normal/Volteada, gráfico del sello de veredicto.' } },

      { type: 'mcq', id: 'm1-q-luis-core',
        question: `De vuelta con Luis. Estaba amarrado con una eslinga con amortiguador de 6 pies a un anclaje a sus pies, a 12 pies sobre la losa. ¿Cuál fue la falla principal?`,
        options: [
          { text: `No se amarró correctamente.`, correct: false, fb: `Enganchó una eslinga certificada a un anclaje. La conexión estaba bien. El montaje no.` },
          { text: `El sistema necesitaba más distancia libre que la altura a la que estaba trabajando.`, correct: true, fb: `Exacto. El sistema necesitaba más de 15 pies debajo del anclaje y él tenía 12.` },
          { text: `El amortiguador falló.`, correct: false, fb: `Se activó exactamente como fue diseñado. Eso es parte de por qué cayó tanto.` }
        ],
        explain: `Un anclaje a nivel de los pies más una eslinga de 6 pies significa una caída libre larga, luego la desaceleración, el estiramiento del arnés y su propia estatura debajo del anillo D. El total pasó de la losa.`,
        cite: '1926.502(d)(16)(iii)',
        sb: { build: 'Storyline: elegir una opción, 3 capas de retroalimentación. Práctica sin puntaje.' } },

      { type: 'callout', variant: 'field-check', title: 'Revisión en campo',
        body: `¿Cuál de esas seis tarjetas causaría la discusión más fuerte en tu cuadrilla? ¿Quién en tu obra la discutiría?`,
        input: true,
        narration: `Piensa en tu propia cuadrilla. ¿Qué tarjeta armaría la discusión más fuerte en tu charla junto a la troca? ¿Y quién sería el que discute?` }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm1-l3', title: 'Cien veces', minutes: 8, blocks: [
      { type: 'text', heading: 'Riverside, nivel 3, 9:40 a. m.',
        body: `La grúa está bajando paquetes de lámina de deck en el borde este. El cable perimetral está puesto. Ray no está detrás de él.`,
        narration: `De vuelta en Riverside. Son las nueve cuarenta en el nivel 3. La grúa está bajando paquetes de lámina de deck en el borde este. El cable perimetral está puesto. Ray está del lado equivocado.` },

      { type: 'art', src: 'assets/art/m1-hundred-times.svg',
        alt: 'Vista lateral del borde de la losa del nivel 3: Ray está parado afuera del cable perimetral, en el borde de la losa, estirándose hacia un paquete colgado de la grúa; Dee sostiene un cabo guía dentro del cable; Tasha observa desde la losa.',
        caption: `Ray, afuera del cable. Dee, en el cabo guía. Tasha, decidiendo qué decir.`,
        sb: { visual: 'Ilustración del borde de la losa (assets/art/m1-hundred-times.svg).', search: 'crane lifting load construction site deck edge', build: 'Storyline: imagen base de la diapositiva; estado de personaje de Ray "estirándose".' } },

      { type: 'dialogue', title: 'En el borde este',
        lines: [
          { speaker: 'ray', text: `Dee, mantén tenso ese cabo guía. Yo agarro la esquina.` },
          { speaker: 'tasha', text: `Ray. Estás afuera del cable.` },
          { speaker: 'ray', text: `Lo he hecho cien veces. El paquete se columpia, yo lo meto caminando. Treinta segundos.` },
          { speaker: 'dee', text: `¿Quieres que salga a agarrar la otra esquina?` },
          { speaker: 'ray', text: `No. Tú quédate adentro del cable. Eres nueva.` },
          { speaker: 'tasha', text: `(para mí) Le acaba de decir la regla a la aprendiz. Y luego le enseñó la de verdad.` }
        ],
        narration: `Escucha lo que Ray le dice a Dee. Quédate adentro del cable, eres nueva. Conoce la regla. Nada más decidió que es para los demás.`,
        sb: { visual: 'Burbujas de diálogo con avatares, una línea por toque.', search: 'n/a', build: 'Diálogo en Storyline: el botón Siguiente avanza; estados de personaje (Ray: confiado; Tasha: preocupada).' } },

      { type: 'scenario', id: 'm1-hundred', title: '¿Qué dices?',
        intro: `La siguiente carga ya está en el aire. Tienes unos diez segundos.`,
        start: 'n1',
        nodes: {
          n1: { speaker: 'tasha', art: 'assets/art/m1-hundred-times.svg',
            text: `El siguiente paquete ya viene. Ray está estirándose hacia la línea del gancho. ¿Qué digo?`,
            choices: [
              { text: `Nada. Es el capataz y tiene 28 años. Escoge tus pleitos.`, next: 'end_silent', tone: 'bad', fb: `Quedarse callado también es una decisión. Dee te acaba de ver tomarla.` },
              { text: `"Ray, regrésate adentro del cable. Ya."`, next: 'n2', tone: 'ok', fb: `Claro y directo. Veamos cómo lo toma.` },
              { text: `Hacerle señal al operador para que detenga la carga, y luego: "Ray, Dee está aprendiendo este trabajo de ti. Bajemos estos lejos del borde."`, next: 'n3', tone: 'good', fb: `Primero paraste el peligro, y luego lo hiciste sobre la cuadrilla, no sobre Ray.` }
            ] },
          n2: { speaker: 'ray',
            text: `"Ahora mismo, Tasha. Yo me encargo." El paquete está a diez pies y columpiándose.`,
            choices: [
              { text: `Dejarlo. Dijo que ahora mismo.`, next: 'end_minute', tone: 'bad', fb: `Un minuto afuera del cable es todo el riesgo.` },
              { text: `Hacerle señal al operador para que detenga, y acercarte: "La carga está detenida. Métete y movemos el lugar de descarga."`, next: 'n3', tone: 'good', fb: `Paraste la carga, lo que quita la presión, y luego le diste una forma de arreglarlo.` }
            ] },
          n3: { speaker: 'ray',
            text: `Ray se mete, molesto. "¿Entonces dónde los quieres? No hay espacio allá atrás."`,
            choices: [
              { text: `"Pon dos líneas de polines de 4x4 a 8 pies del borde. Cabos guía en las dos esquinas. Nadie se estira más allá del cable."`, next: 'end_good', tone: 'good', fb: `Específico, factible, y nadie tiene que cruzar el cable.`, cite: '1926.501(b)(1)' },
              { text: `"No sé. Nada más no te salgas del cable."`, next: 'end_ok', tone: 'ok', fb: `La meta correcta, sin plan. Ray va a llenar ese hueco con la costumbre de siempre.` }
            ] },
          end_good: { end: true, outcome: 'good', title: 'Cuatro minutos y un nuevo lugar de descarga',
            text: `La carga tardó cuatro minutos más. Ray refunfuñó de "andar de niñera". Dee manejó el segundo cabo guía, adentro del cable, y después de la comida te preguntó por qué Ray se sale. Esa conversación es la verdadera victoria.`,
            cite: '1926.501(b)(1)' },
          end_ok: { end: true, outcome: 'ok', title: 'Adentro, por hoy',
            text: `Ray se queda adentro en esta carga. Mañana sigue sin haber un plan de descarga, así que para el tercer paquete ya está otra vez en el borde. Arreglaste el momento, no el montaje.` },
          end_minute: { end: true, outcome: 'bad', title: 'No pasó nada',
            text: `Metió el paquete caminando. No pasó nada. Ese es el problema: ahora van ciento una. Y Dee te oyó pedirlo y luego dejarlo pasar.` },
          end_silent: { end: true, outcome: 'bad', title: 'La lección que aprendió Dee',
            text: `Hoy no pasó nada. Dee aprendió que el cable es para los nuevos y que la persona competente no le dice nada al capataz. Esas dos lecciones duran más que este colado.` }
        },
        narration: `Tú decides. La siguiente carga ya viene. ¿Qué le dices a Ray?`,
        sb: { visual: 'Escena del borde de la losa; avatares de personaje por nodo; banners de resultado.', search: 'construction crane load tag line', build: 'Ramificación en Storyline: 3 diapositivas de decisión, 4 diapositivas de final. La variable Ray_Thread (good/ok/bad) se vuelve a leer en M8 para mostrar "lo que Tasha pudo haber dicho".' } },

      { type: 'callout', variant: 'note', title: 'Este hilo no ha terminado',
        body: `El atajo de Ray ha funcionado 99 veces. Sigue observándolo. Regresa en los módulos 3, 4, 5, 6 y 8.`,
        narration: `Acuérdate de este lugar. El atajo de Ray va a seguir apareciendo.` },

      { type: 'timeline', title: 'Cómo un atajo se vuelve "así lo hacemos"',
        items: [
          { label: 'Vez 1', title: '"Nada más esta vez."', body: `Se siente mal. Lo haces rápido.` },
          { label: 'Vez 10', title: '"Yo tengo cuidado."', body: `No pasó nada, así que el riesgo se siente más chico. No lo es.` },
          { label: 'Vez 50', title: '"Así lo hacemos."', body: `Nadie se acuerda de que alguna vez fue un atajo.` },
          { label: 'Vez 99', title: '"El nuevo también lo hace."', body: `Ahora es capacitación. Dee está mirando.` },
          { label: 'Vez 100', title: '?', body: `Las probabilidades fueron las mismas cada vez. Lo único que se acabó fue la suerte.` }
        ],
        narration: `Así es como pasa. La primera vez se siente mal. Para la décima, no ha pasado nada, así que se siente seguro. Para la quincuagésima, nadie se acuerda de que era un atajo. Para la noventa y nueve, la aprendiz lo está haciendo. Las probabilidades nunca cambiaron. Solo la suerte. Esto tiene nombre: normalización de la desviación. Cada vez que funciona, nos sentimos más seguros, y nada del borde ha cambiado.`,
        sb: { build: 'Rise: bloque Timeline (5 entradas).' } }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm1-l4', title: 'Cuatro mentalidades en tu cuadrilla', minutes: 6, blocks: [
      { type: 'text', heading: 'El mismo borde, cuatro excusas',
        body: `Cada montaje inseguro viene con una frase. Clasifica lo que se oye en Riverside según la mentalidad que hay detrás.`,
        narration: `Cada montaje inseguro en una obra viene con una frase que lo hace sonar bien. Vamos a clasificar lo que dice la gente en Riverside según la mentalidad que hay detrás.` },

      { type: 'sort', id: 'm1-mindsets', title: 'Nombra la mentalidad',
        prompt: `Toca una frase y luego toca la mentalidad que hay detrás.`,
        buckets: [
          { id: 'norm', label: 'Normalización', hint: `"Siempre lo hemos hecho así."` },
          { id: 'opt', label: 'A mí no me va a pasar', hint: `"Yo tengo cuidado."` },
          { id: 'prod', label: 'Presión de producción', hint: `"Vamos atrasados."` },
          { id: 'cult', label: 'Cultura y orgullo de la cuadrilla', hint: `"Los arneses son para novatos."` }
        ],
        items: [
          { text: `"Ese cable lleva una semana abajo. Nadie se ha caído."`, bucket: 'norm', fb: `Una semana sin caídas convirtió un borde abierto en algo normal.` },
          { text: `"Siempre bajamos los paquetes de deck justo en el borde."`, bucket: 'norm', fb: `"Siempre" es lo que lo delata.` },
          { text: `"Tengo buen equilibrio. No soy ningún chamaco."`, bucket: 'opt', fb: `La habilidad no cambia la caída. Luis también tenía equilibrio.` },
          { text: `"Voy a estar arriba dos minutos. No vale la pena el arnés."`, bucket: 'opt', fb: `Una caída dura menos de un segundo. Dos minutos alcanzan de sobra.` },
          { text: `"La bomba llega a las siete. Quita el barandal, lo volvemos a poner después."`, bucket: 'prod', fb: `El programa es real. También el borde abierto durante todo el colado.` },
          { text: `"El recorrido con el dueño es el jueves. Lo que sea necesario."`, bucket: 'prod', fb: `"Lo que sea necesario" casi siempre quiere decir "lo que nos saltemos".` },
          { text: `"Los que saben no necesitan engancharse para poner una caja."`, bucket: 'cult', fb: `El orgullo hace que la protección parezca debilidad.` },
          { text: `"Dee, no seas la que nos atrasa preguntando por el amarre."`, bucket: 'cult', fb: `Esta le enseña a la aprendiz a quedarse callada. Esa es la parte peligrosa.` }
        ],
        sb: { visual: 'Ocho tarjetas en forma de globo de diálogo; cuatro contenedores con etiqueta.', search: 'construction crew talking', build: 'Arrastrar y soltar en Storyline: 8 elementos, 4 destinos, capa de retroalimentación por elemento; Enviar se activa cuando todos estén colocados.' } },

      { type: 'tabs',
        items: [
          { title: 'Normalización', body: [`<b>Suena así:</b> "Lo hemos hecho así por 20 años."`, `<b>Qué haces:</b> Pregunta "¿Qué es diferente hoy?" Cuadrilla nueva, losa mojada, viento, un barandal que movieron. Luego arregla el montaje, no a la persona.`] },
          { title: 'A mí no me va a pasar', body: [`<b>Suena así:</b> "Yo tengo cuidado."`, `<b>Qué haces:</b> No discutas la habilidad. Habla de física: "Tener cuidado no cambia lo lejos que está la losa." Luis tenía cuidado.`] },
          { title: 'Presión de producción', body: [`<b>Suena así:</b> "Nada más termínalo, vamos atrasados."`, `<b>Qué haces:</b> Lleva la solución junto con el problema. "Diez minutos para volver a poner el barandal, o se para el colado todo el día si alguien se cae."`] },
          { title: 'Cultura de la cuadrilla', body: [`<b>Suena así:</b> "Los arneses son para novatos."`, `<b>Qué haces:</b> Haz que proteger a la cuadrilla sea lo que hace un profesional. Los mejores trabajadores son a los que copian los nuevos. Pídeles que pongan el ejemplo a propósito.`] }
        ],
        narration: `Nombrar la mentalidad es la mitad. La otra mitad es lo que contestas. Abre cada pestaña. Vas a practicar esto de verdad en el módulo 8, con Marco y Ray llevándote la contraria.`,
        sb: { build: 'Rise: bloque Tabs (4 pestañas). Cada pestaña: "Suena así" + "Qué haces".' } },

      { type: 'reflect', id: 'm1-gut-shortcut',
        prompt: `Pregúntate: ¿cuál es un atajo en tu obra que todos aceptan?`,
        placeholder: `Solo tú ves esto. Sé específico: dónde, quién, qué tan seguido.`,
        narration: `Pregúntate. Solo tú vas a ver esto. ¿Cuál es un atajo en tu obra que todos nada más aceptan? Sé específico.`,
        sb: { build: 'Rise: la entrada de texto no es nativa; usa una entrada de texto de Storyline incrustada (variable GutCheck_M1), o un Knowledge Check de Rise (abierto, sin calificar).' } },

      { type: 'callout', variant: 'monday', title: 'Para el lunes',
        body: `Encuentra un "siempre lo hacemos así" en tu obra. No lo arregles todavía. Anota dónde está, quién lo hace y cuál de las cuatro mentalidades lo mantiene en su lugar. Lo vas a arreglar en el módulo 8.`,
        narration: `Este es tu trabajo para el lunes. Encuentra un "siempre lo hacemos así". No lo arregles todavía. Nada más anota dónde está, quién lo hace y cuál de las cuatro mentalidades lo mantiene ahí. Vamos a regresar a eso.` }
    ] }
  ],

  kc: { title: 'Repaso de conocimientos: módulo 1', questions: [
    { question: `Ray dice que se ha salido del cable "cien veces" sin problema. ¿Qué te dice ese historial sobre el riesgo de la vez 101?`,
      options: [
        { text: `Es menor. Ya demostró que puede hacerlo.`, correct: false, fb: `La suerte pasada no es prueba. El borde y la caída son los mismos cada vez.` },
        { text: `Nada bueno. El peligro es el mismo cada vez; el historial solo hace que todos dejen de verlo.`, correct: true, fb: `Eso es normalización: el éxito hace invisible el riesgo.` },
        { text: `Está bien mientras sea el único que lo hace.`, correct: false, fb: `Dee ya lo está mirando.` }
      ],
      explain: `Normalización del riesgo: cada vez que un atajo funciona, la cuadrilla se siente más segura aunque la exposición no haya cambiado.`, cite: '1926.501(b)(1)' },
    { question: `Un trabajador está amarrado con una eslinga con amortiguador de 6 pies a un anclaje a nivel de los pies, a 12 pies sobre una losa. ¿Está protegido?`,
      options: [
        { text: `Sí. Se están usando una eslinga y un anclaje certificados.`, correct: false, fb: `Las piezas certificadas se pueden montar de forma que no te paren a tiempo.` },
        { text: `No. El sistema necesita unos 15.5 pies debajo del anclaje antes de que paren las botas, más un margen. La losa está a 12 pies.`, correct: true, fb: `Correcto. El trabajador pegaría en el nivel inferior.` },
        { text: `Solo si la eslinga es nueva.`, correct: false, fb: `Nueva o vieja, el problema es la geometría.` }
      ],
      explain: `Eslinga 6 + desaceleración 3.5 + estiramiento del arnés 1 + del anillo D a las botas 5 = 15.5 pies debajo de un anclaje a nivel de los pies. Un PFAS debe evitar el contacto con cualquier nivel inferior.`, cite: '1926.502(d)(16)(iii)' },
    { question: `Marco dice: "Quita el barandal para la manguera de la bomba, lo volvemos a poner después del colado." ¿Qué mentalidad es esa?`,
      options: [
        { text: `Presión de producción`, correct: true, fb: `Sí. El programa está tomando la decisión.` },
        { text: `Cultura de la cuadrilla`, correct: false, fb: `Esta vez no. Nadie habla de orgullo. Es el reloj.` },
        { text: `Sesgo optimista`, correct: false, fb: `Cerca, pero lo que la mueve es el horario de la bomba, no "a mí no me va a pasar".` }
      ],
      explain: `Presión de producción: el programa se vuelve la razón para aceptar un borde abierto. Contéstala con una solución que cueste minutos, no con un sermón.`, cite: '1926.501(b)(1)' },
    { question: `Un hueco en la losa del nivel 3 está rodeado de cinta de precaución. ¿Qué hace eso como protección contra caídas?`,
      options: [
        { text: `Cumple la regla si la cinta está a 42 pulgadas.`, correct: false, fb: `La cinta no aguanta 200 libras. La altura no es el problema.` },
        { text: `Nada. Es una advertencia. El hueco necesita una cubierta asegurada y marcada, con capacidad para el doble de la carga, o un barandal de verdad.`, correct: true, fb: `Correcto. La cinta no detiene a nadie.` },
        { text: `Está bien para huecos de menos de 6 pies de ancho.`, correct: false, fb: `El tamaño no convierte la cinta en una barrera.` }
      ],
      explain: `Las cubiertas deben aguantar el doble del peso de los trabajadores, el equipo y los materiales, estar aseguradas y marcadas con HOLE o COVER (HUECO o CUBIERTA). Los barandales deben aguantar 200 libras.`, cite: '1926.502(i)' }
  ] }
});
