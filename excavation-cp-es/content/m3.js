/* ==========================================================================
   Module 3 — Before the bucket: utilities, traffic and the street (35 min)
   Voice: Tasha (newly designated excavation competent person), first person.
   Facts: docs/excavation-cp/BUILD-SPEC.md §7 (1926.651(a), (b), (d), (i)).
   ========================================================================== */
COURSE.addModule({
  hero: 'img_m3_hero',
  id: 'm3', num: 3, title: 'Antes del cucharón: servicios públicos, tráfico y la calle', minutes: 35,
  build: 'Rise + Storyline',
  tagline: 'Las marcas en el pavimento son un cálculo. Tu trabajo es convertirlas en un hecho.',
  objectives: [
    'Confirmar la localización de servicios públicos antes de abrir una excavación: ticket hecho, respuesta de cada compañía de servicios, marcas vigentes y legibles.',
    'Determinar la ubicación exacta de una línea con medios seguros y aceptables (excavación a mano, excavación por vacío) antes de excavar con máquina cerca, y protegerla o sostenerla una vez descubierta.',
    'Planear el trabajo en la calle: ropa de alta visibilidad en el tráfico, nada de pavimento ni estructuras socavadas sin soporte, obstáculos de superficie retirados o sostenidos.'
  ],
  citations: ['1926.651(a)', '1926.651(b)(1)–(4)', '1926.651(d)', '1926.651(i)(1)–(3)', 'APWA uniform color code', 'State one-call (811) law'],
  jobAids: [{ title: 'Lista de verificación de localización de servicios públicos', file: 'jobaids/utility-locate-checklist.html', pdf: 'jobaids/pdf/utility-locate-checklist.pdf',
              desc: 'Ticket, respuestas, marcas, zona de tolerancia, cómo descubrir y sostener líneas, y qué hacer si golpeas una.' }],

  lessons: [
    /* ------------------------------------------------------------------ */
    { id: 'm3-l1', title: 'El 811 y el ticket de localización', minutes: 12, blocks: [
      { type: 'hero', media: 'img_m3_hero', kicker: 'Módulo 3 · Antes del cucharón', title: 'Servicios públicos, tráfico y la calle',
        text: `El sábado es la conexión bajo Riverside Avenue. Once pies de profundidad, una tubería principal de la ciudad, un fin de semana de cierre de carril. Todo lo que sale mal ahí afuera empieza antes del primer cucharón.`,
        narration: `Módulo tres. El sábado es la conexión bajo Riverside Avenue. Once pies hasta una tubería principal de la ciudad, y un solo fin de semana de cierre de carril. Casi todo lo que sale mal ahí afuera empieza antes de que salga el primer cucharón de tierra.`,
        sb: { visual: 'Foto de trabajo en la calle: excavadora dentro de un cierre de carril, conos, cuadrilla con ropa de alta visibilidad.', search: 'street excavation lane closure excavator workers hi-vis', build: 'Rise: bloque Banner.' } },

      { type: 'poll', id: 'm3-poll-ticket',
        question: `Sé honesto. En tus últimas tres excavaciones, ¿miraste tú mismo el ticket de localización y revisaste que cada compañía de servicios hubiera respondido?`,
        options: [
          { label: 'Cada vez', pct: 22 },
          { label: 'A veces', pct: 34 },
          { label: 'Confié en la pintura', pct: 31 },
          { label: 'De eso se encarga otro', pct: 13 }
        ],
        note: `Resultados de compañeros preparados para este curso. La pintura en el piso te dice que alguien vino. No te dice que vinieron todos.`,
        narration: `Escoge la respuesta que es cierta, no la que suena bien. Nadie la ve más que tú.`,
        sb: { visual: 'Cuatro botones grandes; las barras se animan después de elegir.', search: 'utility locate paint marks', build: 'Storyline de forma libre, elegir una, sin puntaje; capa de resultados con barras fijas (22/34/31/13).' } },

      { type: 'quote', speaker: 'tasha', mood: 'serious',
        text: `Mi primera semana como persona competente, llegué a una zanja donde las marcas amarillas se acababan en la banqueta. La compañía de gas había marcado su acometida. ¿La tubería principal en la calle? Nadie había revisado el ticket.`,
        narration: `Mi primera semana como persona competente, llegué a una zanja donde las marcas amarillas se acababan en la banqueta. La compañía de gas había marcado su acometida. ¿La tubería principal en la calle? Nadie había revisado el ticket.` },

      { type: 'process', title: 'La localización, paso a paso',
        steps: [
          { title: 'Primero llama o entra al 811', body: `Antes de abrir el terreno, tiene que saberse la ubicación aproximada de cada línea subterránea. Eso empieza con un ticket. Marca el área de excavación en blanco para que los localizadores sepan dónde vas a excavar.` },
          { title: 'Espera el tiempo que fija tu estado', body: `La ley de llamada única de tu estado fija cuánto tiempo tienen las compañías para responder. OSHA federal dice que hay que contactarlas dentro de los tiempos de respuesta locales establecidos.` },
          { title: 'Revisa cada respuesta', body: `Mira el estado del ticket, no nada más la pintura. Cada compañía en la lista debe aparecer como marcado, libre, o con una nota. Una respuesta que falta quiere decir que todavía no sabes.` },
          { title: 'Lee las marcas', body: `El color te dice qué es, la pintura y las banderitas te dicen dónde, más o menos, y las distancias o notas te dicen lo que es raro. ¿Despintadas o lavadas? Pide que vuelvan a marcar.` },
          { title: 'Planea la zona de tolerancia', body: `Tu estado fija una zona de tolerancia a cada lado de las marcas, muchas veces de 18 a 24 pulgadas. Adentro de ella, nada de excavar con máquina hasta que la línea esté descubierta.` }
        ],
        narration: `Aquí está la localización, paso a paso. Primero el ticket, con el área de excavación marcada en blanco. Espera el tiempo que fija tu estado. Luego revisa que cada compañía del ticket de verdad haya respondido. Lee las marcas, y planea tu zona de tolerancia antes de que llegue la máquina.`,
        sb: { visual: 'Cinco tarjetas de pasos con íconos: teléfono, reloj, lista de verificación, bote de pintura, regla.', search: 'call before you dig 811 utility marking', build: 'Rise: bloque Process, 5 pasos.' } },

      { type: 'callout', variant: 'receipt', title: 'El comprobante', cite: '1926.651(b)(1)–(2)',
        body: `Antes de abrir una excavación, determina la ubicación aproximada de las instalaciones subterráneas. Contacta a las compañías de servicios dentro de los tiempos de respuesta locales establecidos. Si no pueden responder en 24 horas (a menos que tu estado permita más), o no pueden encontrar la ubicación exacta, solo puedes seguir con precaución, usando equipo de detección u otros medios aceptables.`,
        narration: `Aquí está el comprobante. Antes de abrir una excavación, determina la ubicación aproximada de cada línea subterránea, y contacta a las compañías de servicios dentro de los tiempos de respuesta locales. Si no pueden responder en veinticuatro horas, o no pueden encontrar la ubicación exacta, solo puedes seguir con precaución y con equipo de detección u otros medios aceptables.` },

      { type: 'table', title: 'Colores de pintura: qué quieren decir las marcas',
        headers: ['Color', 'Qué hay ahí abajo'],
        rows: [
          ['Rojo', 'Líneas eléctricas, cables, ductos'],
          ['Amarillo', 'Gas, petróleo, vapor, combustibles'],
          ['Naranja', 'Comunicaciones, alarmas, líneas de señal, televisión por cable'],
          ['Azul', 'Agua potable'],
          ['Verde', 'Alcantarillado y líneas de drenaje'],
          ['Morado', 'Agua tratada, riego, lodos'],
          ['Rosa', 'Marcas temporales de topografía'],
          ['Blanco', 'Excavación propuesta (esto lo marcas tú)']
        ],
        note: 'Código de colores uniforme de la APWA, usado por los centros 811 en todo el país.',
        narration: `Los colores son iguales en todas partes. Rojo es eléctrico. Amarillo es gas, petróleo y vapor. Naranja es comunicaciones. Azul es agua potable. Verde es alcantarillado y drenaje. Morado es agua tratada. Rosa es topografía. Y blanco eres tú: la excavación propuesta.`,
        sb: { visual: 'Tabla con una muestra de color en cada fila.', search: 'utility marking color code paint flags', build: 'Rise: tabla o gráfico con etiquetas y muestras de color.' } },


      { type: 'labeled', src: 'assets/art/m3-street-section.svg',
        alt: 'Corte transversal bajo Riverside Avenue: ductos naranjas de comunicaciones y rojos de electricidad cerca de la superficie, una línea de gas amarilla con su zona de tolerancia rayada, una tubería principal de agua azul, un colector sanitario verde a 11 pies de profundidad, agua subterránea a unos 9 pies, y la zanja propuesta delineada en blanco.',
        markers: [
          { x: 35.6, y: 41, title: 'Línea principal de gas y su zona de tolerancia', body: `El recuadro rayado es la zona de tolerancia. Adentro, el cucharón se detiene. La línea se encuentra a mano o con vacío.` },
          { x: 21.6, y: 33.3, title: 'Comunicaciones', body: `Poco profundas, baratas de reemplazar, caras de explicar. Un corte de fibra deja sin servicio cuadras enteras.` },
          { x: 72.8, y: 36.9, title: 'Banco de ductos eléctricos', body: `El contacto puede matar a través del cucharón y del suelo alrededor de la máquina. Trátalo como cable vivo, porque lo es.` },
          { x: 65, y: 50, title: 'Tubería principal de agua', body: `Una ruptura inunda la zanja y lava las paredes con las que cuentas.` },
          { x: 50, y: 82, title: 'Colector sanitario, 11 pies', body: `Donde hacemos la conexión. Un drenaje activo: piensa en el aire antes de que alguien baje (Módulo 4).` },
          { x: 92, y: 72, title: 'Agua subterránea, a unos 9 pies', body: `El agua en el fondo cambia el suelo y el plan. El Módulo 5 explica por qué.` },
          { x: 50, y: 45, title: 'Nuestra zanja', body: `Once pies de profundidad, en relleno viejo y arena, bajo el tráfico. Cada línea que cruza tiene que descubrirse, protegerse y sostenerse.` }
        ],
        caption: 'Toca cada marcador. Esto es lo que señala la pintura en Riverside Avenue.',
        narration: `Recorre la calle tocando cada punto. La línea principal de gas y su zona de tolerancia. Las líneas de comunicaciones y eléctricas, arriba, poco profundas. La tubería principal de agua. El colector sanitario a once pies, donde hacemos la conexión. El agua subterránea a unos nueve pies. Y nuestra zanja, cruzando todo eso.`,
        sb: { visual: 'Corte transversal SVG a la medida assets/art/m3-street-section.svg con 7 marcadores.', search: 'underground utilities cross section street', build: 'Rise: Labeled Graphic, 7 marcadores.' } },

      { type: 'callout', variant: 'field-check', title: 'Revisión en campo', input: true,
        body: `Abre el ticket de tu próxima excavación. ¿Qué compañías de servicios aparecen? ¿Respondió cada una? Anota las que no.`,
        narration: `Abre el ticket de tu próxima excavación. ¿Qué compañías de servicios aparecen, y respondió cada una? Anota las que no.` },

      { type: 'continue', label: 'Sigue a la lección 2' }
    ]},

    /* ------------------------------------------------------------------ */
    { id: 'm3-l2', title: 'Cómo descubrir una línea sin riesgo', minutes: 12, blocks: [
      { type: 'text', heading: 'Decide primero: sábado, 7:20 a. m.',
        body: `Wes tiene el carril cerrado y el corte con sierra listo. La lluvia de anoche borró la mitad de la pintura amarilla del asfalto. La línea principal de gas cruza justo por donde va nuestra zanja. Tú decides.`,
        narration: `Sábado, siete y veinte. Wes tiene el carril cerrado y el corte con sierra listo. La lluvia de anoche borró la mitad de la pintura amarilla del asfalto, y la línea principal de gas cruza justo nuestra zanja. Tú decides.` },

      { type: 'scenario', id: 'm3-gasline', title: 'La línea amarilla despintada',
        intro: `Conexión en Riverside Avenue. Según el ticket, la línea principal de gas cruza el trazo de la zanja a unos 3 pies de profundidad. Las marcas están despintadas.`,
        start: 'wes',
        nodes: {
          wes: { speaker: 'wes', text: `"Ya casi no hay pintura, pero yo sé exactamente dónde está ese gas. Lo vi en el ticket. Voy a ir rascando suavecito con el cucharón, despacio."`,
            choices: [
              { text: 'Parar la excavación con máquina dentro de la zona de tolerancia. Primero encontrar la línea a mano o con vacío.', next: 'marco', tone: 'good', fb: 'La ubicación exacta se encuentra con medios seguros antes de que el cucharón se acerque.', cite: '1926.651(b)(3)' },
              { text: 'Dejarlo excavar despacio con un observador pendiente de la línea.', next: 'end_spotter', tone: 'ok', fb: 'Un observador ve la línea después de que el cucharón la encuentra.' },
              { text: 'El ticket dice dónde está. Adelante, excava.', next: 'end_strike', tone: 'bad', fb: 'El ticket es un cálculo aproximado, y las marcas en las que confiabas ya no están.' }
            ] },
          marco: { speaker: 'marco', text: `"Si pides que vuelvan a marcar perdemos media mañana. La ciudad nos da este carril un solo fin de semana, Tasha."`,
            choices: [
              { text: 'Pedir que vuelvan a marcar y, mientras tanto, hacer un sondeo de la línea principal de gas con el camión de vacío para saber exactamente dónde está.', next: 'end_good', tone: 'good', fb: 'Las dos cosas a la vez: la nueva marca te cubre, el sondeo te deja seguir excavando.', cite: '1926.651(b)(2)–(3)' },
              { text: 'Empezar a excavar el extremo de la zanja que está lejos de las marcas mientras esperamos.', next: 'end_partial', tone: 'ok', fb: 'Razonable, pero solo gana tiempo. La línea todavía hay que encontrarla.' },
              { text: 'Está bien. Wes, despacio y fíjate si sale algo amarillo.', next: 'end_strike', tone: 'bad', fb: 'Tenías la decisión correcta y se la devolviste al cucharón.' }
            ] },
          end_good: { end: true, outcome: 'good', title: 'Encontrada, a 14 pulgadas de la marca',
            text: `El camión de vacío encuentra la línea principal a 14 pulgadas al este de donde estaba la pintura vieja, y menos honda de lo que decía el ticket. La cuadrilla de Nina la sostiene con una correa a una viga atravesada sobre la zanja. El cucharón nunca la toca. Pierdes 40 minutos, no el fin de semana.`,
            cite: '1926.651(b)(3)–(4)' },
          end_partial: { end: true, outcome: 'ok', title: 'Ganaste tiempo, el problema sigue',
            text: `La cuadrilla abre 20 pies de zanja en el otro extremo. Luego llegan a la zona y se paran de todos modos. Todavía necesitas la ubicación exacta. Nada más pasaste la decisión a las 10 a. m., cuando todos están más cansados y más atrasados.`,
            cite: '1926.651(b)(3)' },
          end_spotter: { end: true, outcome: 'bad', title: 'El observador la vio después',
            text: `Los dientes del cucharón agarran el recubrimiento y abollan el tubo. No hay fuga, pero la compañía de gas cierra la cuadra para inspeccionar. Tres horas perdidas, y el reloj del permiso del carril siguió corriendo. Un observador no es una forma de encontrar una línea. Las herramientas de mano y el vacío sí.`,
            cite: '1926.651(b)(3)' },
          end_strike: { end: true, outcome: 'bad', title: 'Gas en la calle',
            text: `La línea principal estaba a 14 pulgadas de la marca vieja. El cucharón la engancha. Sale gas, todos afuera y contra el viento, motores apagados, llamada al 911 y a la compañía de gas. Nadie sale herido. La calle queda cerrada hasta la tarde y se pierde la ventana del permiso.`,
            cite: '1926.651(b)(3)–(4)' }
        },
        narration: `La línea principal de gas cruza nuestra zanja, y las marcas están despintadas. Wes dice que sabe dónde está. Tú decides.`,
        sb: { visual: 'Cierre de carril en Riverside Ave; Wes en la cabina, pintura amarilla despintada en el asfalto; Marco en la banqueta.', search: 'excavator street utility marking gas line', build: 'Ramificación en Storyline: 2 diapositivas de decisión, 4 diapositivas finales; color del letrero de resultado según el tono; repetir regresa al primer nodo.' } },

      { type: 'sequence', id: 'm3-expose', title: 'Cómo descubrir la línea principal de gas',
        prompt: `Pon los pasos en orden, desde el momento en que la máquina llega a la zona de tolerancia.`,
        items: [
          `Parar la excavación con máquina en el borde de la zona de tolerancia`,
          `Comparar las marcas con el ticket; pedir que vuelvan a marcar si no están claras`,
          `Descubrir la línea excavando a mano o con excavación por vacío hasta que se vea`,
          `Marcar la posición y profundidad reales de la línea descubierta para que el operador las vea`,
          `Sostener o proteger la línea descubierta para que no se cuelgue, no la golpeen y no la pisen`,
          `Seguir excavando con máquina, manteniendo el cucharón lejos de la línea descubierta`
        ],
        fb: `Parar, confirmar, descubrir con medios seguros, marcar, sostener y luego excavar. El cucharón es la última herramienta que se acerca a una línea, no la primera. <cite>1926.651(b)(3)–(4)</cite>`,
        narration: `Pon los pasos en orden, empezando desde el momento en que la máquina llega a la zona de tolerancia.`,
        sb: { visual: 'Seis tarjetas de pasos con agarraderas para arrastrar, sobre un corte de calle desvanecido.', search: 'vacuum excavation utility potholing', build: 'Storyline: secuencia de arrastrar y soltar (6 elementos), 2 intentos, la capa de retroalimentación muestra el orden correcto.' } },


      { type: 'cards', title: '¿Mito o verdad de campo?', mode: 'myth',
        cards: [
          { front: `"La marca del localizador está justo encima de la línea."`, back: `La marca es un cálculo aproximado. Las líneas se desvían, se doblan y están más hondas o más arriba de lo que crees. Para eso existe la zona de tolerancia.`, verdict: 'myth', cite: '1926.651(b)(3)' },
          { front: `"Una vez descubierta, la línea ya está segura."`, back: `Una línea descubierta se puede colgar, rajar con su propio peso, o recibir el golpe del siguiente giro. Sostenla, protégela y mantenla a la vista.`, verdict: 'myth', cite: '1926.651(b)(4)' },
          { front: `"Si golpeo una línea de gas, primero evacuo y luego llamo."`, back: `Verdad de campo. La gente afuera y contra el viento, nada que haga chispa, luego el 911 y la compañía de gas. Nunca trates de prensarla o parcharla tú mismo.`, verdict: 'truth' }
        ],
        narration: `Tres cosas que dicen las cuadrillas sobre los servicios públicos. Voltea cada tarjeta y decide: ¿mito o verdad de campo?`,
        sb: { visual: 'Tres tarjetas que se voltean, con insignia de mito/verdad atrás.', build: 'Rise: bloque Flashcards, 3 tarjetas.' } },

      { type: 'callout', variant: 'warning', title: 'Si golpeas una línea',
        body: `Gas: para, todos afuera y contra el viento, motores apagados, nada de chispas, llama al 911 y a la compañía. Eléctrica: el operador se queda en la cabina a menos que haya fuego; todos los demás lejos de la máquina. Reporta cada raspón, aunque solo sea el recubrimiento.`,
        narration: `Si golpeas una línea. Gas: para, todos afuera y contra el viento, motores apagados, llama al nueve uno uno y a la compañía. Eléctrica: el operador se queda en la cabina a menos que haya fuego, y todos los demás se mantienen lejos de la máquina. Reporta cada raspón, aunque solo sea el recubrimiento.` },

      { type: 'continue' }
    ]},

    /* ------------------------------------------------------------------ */
    { id: 'm3-l3', title: 'La calle: tráfico, pavimento, vecinos', minutes: 11, blocks: [
      { type: 'dialogue', title: 'En la banqueta, 6:45 a. m.',
        lines: [
          { speaker: 'nina', text: `El corte con sierra es de 12 pies de ancho. Vamos a bajar 11. El asfalto va a quedar colgando sobre el borde cuando estemos abajo.` },
          { speaker: 'tasha', text: `Entonces lo cortamos más atrás o lo sostenemos. Nadie trabaja debajo de una ceja de asfalto.` },
          { speaker: 'nina', text: `Y Dee está de banderera con una sudadera gris.` },
          { speaker: 'tasha', text: `En ese carril no. Chaleco puesto antes de que se baje de la banqueta.` }
        ],
        narration: `El corte con sierra es de doce pies de ancho. Vamos a bajar once. El asfalto va a quedar colgando sobre el borde cuando estemos abajo. Entonces lo cortamos más atrás o lo sostenemos. Nadie trabaja debajo de una ceja de asfalto. Y Dee está de banderera con una sudadera gris. En ese carril no. Chaleco puesto antes de que se baje de la banqueta.`,
        sb: { visual: 'Nina y Tasha en la banqueta, líneas de corte con sierra en el asfalto, conos.', search: 'construction workers street pavement saw cut', build: 'Diapositiva de diálogo en Storyline, clic para avanzar.' } },

      { type: 'sort', id: 'm3-street', title: 'Trabajo en la calle: ¿qué lo arregla?',
        prompt: `Todo esto está en Riverside Avenue el sábado en la mañana. Toca un elemento y luego toca el arreglo que le queda.`,
        buckets: [
          { id: 'traffic', label: 'Control de tráfico y alta visibilidad', hint: 'Gente expuesta a los carros' },
          { id: 'support', label: 'Sostenerlo o quitarlo', hint: 'Pavimento, estructuras, obstáculos' },
          { id: 'utility', label: 'Descubrir, sostener, proteger', hint: 'Líneas subterráneas' }
        ],
        items: [
          { text: 'Dee de banderera en el cierre de carril con una sudadera gris', bucket: 'traffic', fb: 'Toda persona expuesta al tráfico público usa chaleco de advertencia u otra ropa de alta visibilidad. <cite>1926.651(d)</cite>' },
          { text: 'Losa de asfalto colgando sobre el borde de la zanja después de que se desmoronan las paredes', bucket: 'support', fb: 'El pavimento no se puede socavar a menos que esté sostenido. Córtalo más atrás o sostenlo. <cite>1926.651(i)(3)</cite>' },
          { text: 'Cable tensor de un poste anclado a 4 pies del trazo de la zanja', bucket: 'support', fb: 'Un obstáculo de superficie que crea un peligro se quita o se sostiene antes de excavar. <cite>1926.651(a)</cite>' },
          { text: 'Zapata del muro de una tienda a 6 pies del corte, con la zanja bajando más que la zapata', bucket: 'support', fb: 'Apuntalamiento, arriostramiento o recalce, o el visto bueno de un ingeniero, antes de excavar debajo de la zapata. <cite>1926.651(i)(1)–(2)</cite>' },
          { text: 'Toma de agua que cruza la zanja, ahora colgando en el aire', bucket: 'utility', fb: 'Las líneas descubiertas se protegen, se sostienen o se retiran mientras la zanja está abierta. <cite>1926.651(b)(4)</cite>' },
          { text: 'Tubero que se mete al carril con tráfico para agarrar un accesorio del camión', bucket: 'traffic', fb: 'El trabajo se queda dentro del cierre, con chaleco puesto. Mueve el camión, no a la persona. <cite>1926.651(d)</cite>' },
          { text: 'Ducto de fibra encontrado a 10 pulgadas de su marca', bucket: 'utility', fb: 'Marca su posición real, protégelo y avísale al operador. <cite>1926.651(b)(3)–(4)</cite>' }
        ],
        narration: `Todo esto está en Riverside Avenue el sábado en la mañana. Toca un elemento y luego toca el arreglo que le queda.`,
        sb: { visual: 'Siete tarjetas de texto, tres destinos con íconos: cono, poste de apuntalamiento, tubo.', build: 'Storyline arrastrar y soltar; retroalimentación por elemento; alternativa en Rise: actividad Sorting.' } },

      { type: 'art', src: 'assets/art/scene-street.svg', alt: 'Conexión en Riverside Avenue: caja de zanja en la calle, cierre de carril, banderero, camión de volteo y una línea de gas descubierta.', caption: 'En la calle, los peligros vienen de arriba, de los lados y de abajo de la zanja.' },

      { type: 'accordion', title: 'Antes del corte con sierra: la lista de la calle',
        items: [
          { title: 'Tráfico', body: `Cierre de carril instalado según el permiso. Todos los que están en el camino, con chaleco. Los camiones se cargan dentro del cierre. <cite>1926.651(d)</cite>` },
          { title: 'Pavimento y banquetas', body: `Corta más ancho de lo que se va a abrir la zanja, o planea sostener las orillas. Nadie debajo de una ceja. <cite>1926.651(i)(3)</cite>` },
          { title: 'Edificios, muros, postes', body: `Todo lo que esté tan cerca que se pueda venir encima se sostiene, o un ingeniero dice que está suficientemente lejos. <cite>1926.651(a); (i)</cite>` },
          { title: 'Servicios públicos', body: `Ticket vigente, todas las respuestas recibidas, marcas legibles, camión de vacío listo para los cruces. <cite>1926.651(b)</cite>` }
        ],
        narration: `Antes del corte con sierra, revisa cuatro cosas. El tráfico. El pavimento y las banquetas. Todo lo cercano que se pueda venir encima: edificios, muros, postes. Y los servicios públicos.`,
        sb: { build: 'Rise: Accordion, 4 elementos.' } },


      { type: 'download', title: 'Lista de verificación de localización de servicios públicos', file: 'jobaids/utility-locate-checklist.html', pdf: 'jobaids/pdf/utility-locate-checklist.pdf',
        desc: 'Ticket y respuestas, marcas y colores, zona de tolerancia, cómo descubrir y sostener líneas, y qué hacer si golpeas una. Una página.',
        sb: { build: 'Rise: adjunto / botón que enlaza al PDF.' } },

      { type: 'callout', variant: 'monday', title: 'Para el lunes',
        body: `Antes de tu próxima excavación, abre el ticket tú mismo. Revisa la respuesta de cada compañía, recorre las marcas, y planea cómo vas a descubrir cada cruce. Si falta algo, el cucharón espera.`,
        narration: `Para el lunes. Antes de tu próxima excavación, abre el ticket tú mismo. Revisa la respuesta de cada compañía, recorre las marcas, y planea cómo vas a descubrir cada cruce. Si falta algo, el cucharón espera.` }
    ]}
  ],

  kc: { title: 'Repaso de conocimientos: antes del cucharón', questions: [
    { id: 'm3-kc1', question: `El ticket muestra marcadas las compañías de agua y electricidad, pero la de gas no ha respondido. Wes está listo para excavar. ¿Qué haces?`, options: [
      { text: 'Detener la excavación en esa área hasta que responda la de gas, o darle seguimiento y usar equipo de detección y un descubrimiento seguro si no pueden venir', correct: true, fb: 'Correcto. Respuesta que falta = ubicación desconocida.' },
      { text: 'Excavar: si no hay marcas de gas, no hay gas', correct: false, fb: 'Sin marcas puede querer decir que nadie vino. Revisa la respuesta, no la pintura.' },
      { text: 'Excavar con cuidado con un observador', correct: false, fb: 'Un observador no localiza una línea.' }],
      explain: 'Se contacta a las compañías de servicios y se les pide localizar antes de excavar; si no pueden responder en 24 horas o no pueden localizar, solo se sigue con precaución y con equipo de detección.', cite: '1926.651(b)(2)' },
    { id: 'm3-kc2', question: `Cuando la excavación se acerca a una línea marcada, ¿cómo se tiene que encontrar su ubicación exacta?`, options: [
      { text: 'Con medios seguros y aceptables, como excavación a mano o excavación por vacío', correct: true, fb: 'Correcto.' },
      { text: 'Con el operador tanteando con el cucharón', correct: false, fb: 'Con el cucharón es como se golpean las líneas.' },
      { text: 'Midiendo desde la marca de pintura', correct: false, fb: 'La marca es un cálculo aproximado.' }],
      explain: 'La ubicación exacta se determina con medios seguros y aceptables a medida que la excavación se acerca a la ubicación aproximada.', cite: '1926.651(b)(3)' },
    { id: 'm3-kc3', question: `¿De qué color se marca una línea de gas?`, options: [
      { text: 'Amarillo', correct: true, fb: 'Correcto: gas, petróleo, vapor, combustibles.' },
      { text: 'Naranja', correct: false, fb: 'Naranja es comunicaciones.' },
      { text: 'Rojo', correct: false, fb: 'Rojo es eléctrico.' }],
      explain: 'Código de colores uniforme de la APWA: amarillo es gas, petróleo, vapor y combustibles.', cite: 'APWA color code' },
    { id: 'm3-kc4', question: `Dee va a hacer de banderera en el cierre de carril junto a la zanja. ¿Qué necesita?`, options: [
      { text: 'Un chaleco de advertencia u otra ropa de alta visibilidad', correct: true, fb: 'Correcto.' },
      { text: 'Nada extra si ya pusieron conos', correct: false, fb: 'Los conos no hacen visible a una persona.' },
      { text: 'Solo un casco', correct: false, fb: 'Toda persona expuesta al tráfico público usa ropa de alta visibilidad.' }],
      explain: 'Los trabajadores expuestos al tráfico vehicular público usan chalecos de advertencia u otra ropa de alta visibilidad.', cite: '1926.651(d)' }
  ]}
});
