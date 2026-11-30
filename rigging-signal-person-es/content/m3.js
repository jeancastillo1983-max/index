/* ==========================================================================
   Module 3 — Approve the rigging: slings, hitches and hardware (30 min)
   Told from the competent person's chair: Tasha approves or sends back the crew's rigging plan.
   Build: Storyline (hitch selector, shackle diagram tagging) + Rise (tabs, text, KC).
   Facts: docs/rigging-signal-person/facts-rigging.md (1926.251 = primary; ASME/Crosby = secondary, taught as such).
   ========================================================================== */
COURSE.addModule({
  id: 'm3', num: 3, title: 'Aprueba el aparejo: eslingas, enganches y herrajes', minutes: 30,
  build: 'Storyline + Rise',
  tagline: 'La cuadrilla arma el aparejo. Tú lo apruebas o lo regresas.',
  hero: 'img_m3_hero',
  objectives: [
    'Revisar que el material de la eslinga que eligió la cuadrilla sea el adecuado para la carga, los filos y el calor, y regresar el plan que no cumpla.',
    'Verificar en la etiqueta la capacidad nominal para el enganche que se está armando, con las reducciones por ahorque, canasta, ángulo y relación D/d, antes de aprobar el izaje.',
    'Detener en el momento grilletes, cáncamos y argollas giratorias sustituidos o mal usados, y explicarle a la cuadrilla por qué.'
  ],
  citations: ['1926.32(f) (competent person)', '1926.251(a)(2)', '1926.251(b)(1)–(3)', '1926.251(c)(4)(iii)', '1926.251(c)(8)–(12)', '1926.251(c)(16)', '1926.251(e)(1)', '1926.251(e)(6)–(7)', '1926.251(f)(1)', 'ASME B30.9', 'ASME B30.26', 'Manufacturer guidance (Crosby)'],
  jobAids: [{
    title: 'Tarjeta de ángulo y capacidad de eslingas', file: 'jobaids/sling-angle-capacity-card.html', pdf: 'jobaids/pdf/sling-angle-capacity-card.pdf',
    desc: 'Tarjeta de bolsillo: factores por ángulo de eslinga, reducciones por enganche, relación D/d y reglas de ángulo para herrajes.'
  }],

  lessons: [
    /* ------------------------------------------------------------------ */
    {
      id: 'm3-l1', title: 'Tres tipos de eslinga, una etiqueta que leer', minutes: 10,
      blocks: [
        { type: 'hero', kicker: 'Módulo 3 · Aprueba el aparejo', title: 'Aprueba el aparejo o regrésalo',
          text: 'La cuadrilla escoge la eslinga y el enganche. Yo los reviso contra la carga, los filos y el calor, y apruebo el plan o lo regreso.',
          media: 'img_m3_hero',
          narration: 'La cuadrilla escoge la eslinga y el enganche. Como persona competente, yo los reviso contra la carga, los filos y el calor. Después apruebo el plan, o lo regreso con una corrección.',
          sb: { visual: 'Foto: eslingas colgadas en un rack de aparejos o tendidas sobre polines (dunnage).', search: 'rigging slings rack construction', build: 'Bloque de banner de Rise.' } },

        { type: 'mcq', id: 'm3-decide-sling',
          question: 'La cuadrilla de Ray va a izar un atado de varilla del área de acopio donde los herreros estuvieron cortando con soplete toda la mañana. Las varillas siguen calientes, las puntas tienen filo y Dee lo aparejó con una eslinga de banda de poliéster. ¿Qué decides?',
          options: [
            { text: 'Lo apruebas. La banda es ligera y no raya las varillas.', correct: false,
              fb: 'El calor y las puntas filosas son justo lo que las sintéticas no aguantan. Las eslingas de banda de nailon y poliéster no se usan arriba de 180°F, y una cortadura significa retirarla. <cite>1926.251(e)(7)</cite> <cite>1926.251(e)(8)</cite>' },
            { text: 'Lo regresas: eslinga de cadena de aleación con etiqueta, y las puntas acolchadas.', correct: true,
              fb: 'Correcto. La cadena aguanta mejor el calor y el trato rudo. Revisa su etiqueta y aun así protege los filos. Explícale a Dee por qué, para que la próxima vez escoja cadena. <cite>1926.251(b)(1)</cite> <cite>1926.251(c)(9)</cite>' },
            { text: 'Lo apruebas. Una eslinga es una eslinga.', correct: false,
              fb: 'Una eslinga tiene capacidad para un material, un enganche y ciertas condiciones. Agarrar la primera que está arriba es como termina una eslinga de banda sobre una varilla cortada con soplete.' }
          ],
          explain: 'Escoge el material de la eslinga según la carga: calor y filos piden cadena; las sintéticas necesitan protección contra el calor y los filos.',
          cite: '1926.251(e)(7)',
          narration: 'Decide primero. Varilla caliente, puntas filosas cortadas con soplete, y Dee le puso una eslinga de banda. ¿Lo apruebas o lo regresas?' },

        { type: 'tabs', items: [
          { title: 'Cable de acero', media: 'img_wire_rope_sling',
            body: ['Resistente, aguanta la abrasión, buena para todo con acero. No soporta las cocas ni los dobleces cerrados.',
                   'Etiqueta: diámetro, capacidad nominal para cada enganche y el ángulo en que se basa, y número de ramales. <cite>1926.251(c)(16)</cite>',
                   'Los ojos nunca se hacen con grapas para cable ni con nudos. <cite>1926.251(c)(4)(iii)</cite>'] },
          { title: 'Cadena de aleación', media: 'img_chain_sling',
            body: ['La mejor con calor, trato rudo y filos. Pesada, y se mella fácil.',
                   'Etiqueta: diámetro, grado, capacidad nominal, fabricante. <cite>1926.251(b)(1)</cite>',
                   'Ganchos y eslabones con capacidad igual o mayor que la cadena. Nada de ganchos ni pernos hechos en el taller. <cite>1926.251(b)(2)–(3)</cite>'] },
          { title: 'Sintética de banda', media: 'img_synthetic_sling',
            body: ['Ligera, agarra bien la carga, no marca los paneles terminados. Se corta y se derrite fácil.',
                   'Etiqueta: fabricante, capacidad nominal por enganche, material. <cite>1926.251(e)(1)</cite>',
                   'Nailon: nada de ácidos. Poliéster: nada de cáusticos. No arriba de 180°F. <cite>1926.251(e)(6)–(7)</cite>'] },
          { title: 'Eslingas redondas',
            body: ['Hilos de núcleo que cargan el peso, dentro de una funda protectora. Suaves con las superficies terminadas; buenas para marcos de muro cortina.',
                   'Si una cortadura, un enganchón o una quemadura deja ver los hilos del núcleo, se retira. Mantenlas lejos de filos y del calor.',
                   '<cite>OSHA sling guidance (ASME B30.9)</cite>'] }
        ],
          narration: 'Cuatro familias. Cable de acero: resistente, pero no soporta las cocas. Cadena de aleación: la mejor con calor y trato rudo. Sintética de banda: ligera, agarra bien, pero se corta y se derrite. Eslingas redondas: funda suave sobre hilos de núcleo; si se ve el núcleo, ya no sirve. Todas tienen etiqueta, y la etiqueta es la capacidad.',
          sb: { visual: 'Cada pestaña muestra una foto de cerca del tipo de eslinga junto con su etiqueta.', search: 'wire rope sling; alloy chain sling; web sling; roundsling', build: 'Bloque de pestañas (Tabs) de Rise, 4 pestañas.' } },

        { type: 'callout', variant: 'warning', title: 'Sin etiqueta, no se iza',
          body: 'El aparejo debe tener una marca fija y legible con su capacidad nominal, y no se puede usar sin ella. Una eslinga que no puedes leer es una eslinga que no puedes evaluar ni aprobar. La etiquetas fuera de servicio en ese momento.',
          cite: '1926.251(a)(2)(i)–(iii)',
          narration: 'Sin etiqueta, no se iza. Si no puedes leer la capacidad nominal, no puedes evaluar la eslinga, y no la puedes aprobar. La etiquetas fuera de servicio en ese momento.' },

        { type: 'cards', title: '¿Mito o verdad de campo?', mode: 'myth', cards: [
          { front: '"La cadena es lo más fuerte, así que siempre es la opción segura."', verdict: 'myth',
            back: 'La cadena tiene capacidad según su diámetro y grado, como todo lo demás. Una cadena chica puede ser más débil que un cable de acero grueso. Lee la etiqueta.', cite: '1926.251(b)(4)' },
          { front: '"Una eslinga de banda está bien alrededor del acero si tienes cuidado."', verdict: 'myth',
            back: 'El cuidado no le quita el filo al patín de una viga. Protege cada filo, o usa una eslinga que lo aguante.', cite: '1926.251(c)(9)' },
          { front: '"La capacidad de la etiqueta es para el enganche y el ángulo impresos en ella."', verdict: 'truth',
            back: 'Correcto. Las capacidades vertical, de ahorque y de canasta son distintas, y los ramales en ángulo las bajan otra vez.', cite: '1926.251(c)(16)' }
        ],
          narration: '¿Mito o verdad de campo? Voltea cada tarjeta.' },

        { type: 'callout', variant: 'field-check', title: 'Revisión en campo',
          body: 'Ve a tu rack de aparejos. ¿Cuántas eslingas podrías aprobar ahorita solo con la etiqueta, sin adivinar?',
          input: true,
          narration: 'Revisión en campo. ¿Cuántas eslingas de tu rack podrías aprobar solo con la etiqueta?' }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'm3-l2', title: 'Enganches: misma eslinga, distinta capacidad', minutes: 10,
      blocks: [
        { type: 'poll', id: 'm3-poll-choker',
          question: 'Cuando ahorcas una eslinga alrededor de una carga, ¿cuánto de su capacidad vertical crees que conservas?',
          options: [{ label: 'Toda', pct: 22 }, { label: 'Como tres cuartos', pct: 51 }, { label: 'Como la mitad', pct: 19 }, { label: 'No sé', pct: 8 }],
          note: 'Resultados ilustrativos de compañeros. La capacidad en ahorque suele andar entre el 75 y el 80 % de la vertical. La etiqueta da el número real.',
          narration: 'Encuesta rápida. Ahorcas una eslinga alrededor de una carga. ¿Cuánto de su capacidad vertical conservas?' },

        { type: 'process', title: 'Cuatro enganches que vas a armar en Riverside', steps: [
          { title: 'Vertical', body: 'Un ramal derecho hacia arriba a un punto de izaje. Tienes la capacidad vertical completa. No controla que la carga se voltee.', media: null },
          { title: 'Ahorque (choker)', body: 'Envuelve la carga y se ahorca en sí misma. Agarra bien los atados. Tiene menos capacidad que el vertical; la etiqueta da la capacidad en ahorque. Si jalas el ahorque bien cerrado, baja otra vez.' },
          { title: 'Canasta', body: 'Acuna la carga, con los dos ramales hacia arriba. Con los ramales verticales, como el doble de la capacidad vertical. Mantén la carga balanceada para que no se resbale. <cite>1926.251(c)(8)</cite>' },
          { title: 'Brida de 2 ramales', body: 'Dos ramales a dos puntos de izaje. La tensión de cada ramal sube cuando el ángulo se aplana. Por debajo de 30° desde la horizontal, no lo armes.' }
        ],
          narration: 'Cuatro enganches. El vertical tiene la capacidad completa. El de ahorque agarra bien los atados, pero tiene menos capacidad. La canasta, con los ramales verticales, más o menos la duplica, si la carga está balanceada. La brida depende del ángulo.',
          sb: { visual: 'Cada paso muestra su diagrama: dg-hitch-vertical, dg-hitch-choker, dg-hitch-basket, dg-hitch-bridle.', search: 'sling hitch types diagram', build: 'Bloque de proceso (Process) de Rise (4 pasos) con imágenes de diagramas.' } },

        { type: 'art', src: 'assets/art/dg-hitch-choker.svg', alt: 'Enganche de ahorque: la eslinga envuelve un atado y se ahorca por su propio ojo; se marca el ángulo de ahorque.',
          caption: 'El ángulo de ahorque importa. Por debajo de 120°, la capacidad en ahorque baja: 87 % entre 90 y 120°, 74 % entre 60 y 89°, 62 % entre 30 y 59°, 49 % por debajo de 30°.' },

        { type: 'art', src: 'assets/art/dg-hitch-basket.svg', alt: 'Enganche de canasta: la eslinga acuna la carga con los dos ramales subiendo al gancho.',
          caption: 'La capacidad en canasta supone que la eslinga dobla alrededor de algo lo bastante grande. Si doblas cable de acero alrededor de un perno chico, pierdes capacidad (relación D/d).' },

        { type: 'hitchselect', id: 'm3-hitch-riverside', title: 'Escoge el enganche: cuatro izajes en Riverside',
          intro: 'El plan de aparejo de Dee usa la eslinga S-14 para cuatro izajes: cable de acero de 1/2 pulg. Etiqueta de ejemplo: vertical 4,400 libras, ahorque 3,300 libras, canasta 8,800 libras. Revisa el enganche de cada carga y las cuentas antes de firmar.',
          sling: { kind: 'wire', vertical: 4400, choker: 3300, label: 'S-14 · eslinga de cable de acero de 1/2 pulg. (etiqueta de ejemplo: vertical 4,400 · ahorque 3,300 · canasta 8,800 libras)' },
          tasks: [
            { prompt: 'Atado de varilla: cuarenta varillas del #5, de 40 pies de largo (40 × 40 × 1.043 ≈ 1,670 libras). Las varillas tienen que ir juntas en el aire.',
              load: 1670, best: 'choker',
              fb: 'Un ahorque de doble vuelta aprieta el atado para que las varillas no se salgan. Capacidad sobra; el enganche se escoge por control. En la práctica, arma dos ahorques cerca de los cuartos del largo, con separador o brida, para que el atado cuelgue nivelado.' },
            { prompt: 'Panel de muro cortina, como 1,100 libras, con un clip de izaje diseñado por ingeniería en su centro de gravedad.',
              load: 1100, best: 'vertical', ok: ['bridle'],
              fb: 'Un punto de izaje con capacidad nominal sobre el centro de gravedad: un enganche vertical da las 4,400 libras completas. Usa lo que diseñó el fabricante del panel; no ahorques un marco con vidrio.' },
            { prompt: 'Unidad de techo, 6,800 libras, cuatro orejas de izaje. Tienes dos eslingas S-14 para una brida de 2 ramales a 60°. (El separador se encarga del otro lado.)',
              load: 6800, angle: 60, best: 'bridle',
              fb: 'Dos ramales a 60°: 2 × 4,400 × 0.866 = 7,621 libras. Eso cubre las 6,800. Aplánalo a 45° y baja a unas 6,220 libras, menos que la carga. Mantén los ramales empinados.' },
            { prompt: 'Viga de soporte de la pantalla de equipos, 6,200 libras, izada en canasta alrededor de un perno muñón de 4 pulg. Diámetro del cuerpo de la eslinga 1/2 pulg., así que D/d = 8.',
              load: 6200, D: 4, d: 0.5, best: 'basket',
              fb: 'Canasta = 2 × 4,400 = 8,800 libras en papel. Con D/d de 8:1, una tabla del fabricante da como 84 %: unas 7,390 libras. Todavía pasa de 6,200, pero perdiste 1,400 libras por un doblez cerrado. Usa la tabla del fabricante de tu eslinga.' }
          ],
          explain: 'La capacidad depende del enganche: vertical, capacidad completa; ahorque, según la etiqueta (y menos con ángulos de ahorque cerrados); canasta, como el doble con ramales verticales; los ramales en ángulo y los dobleces cerrados la reducen. La etiqueta y la tabla del fabricante tienen la última palabra.',
          cite: '1926.251(c)(16)',
          narration: 'Te toca. El plan de Dee usa la eslinga S-14 para cuatro izajes en Riverside. Revisa el enganche de cada uno y las cuentas contra la carga antes de firmarlo.',
          sb: { visual: 'Izquierda: tarjeta de tarea con la carga y foto o diagrama. Derecha: cinco botones de enganche con mini diagramas; el panel de resultado muestra la fórmula y el veredicto en verde o rojo.', search: 'sling hitch capacity chart', build: 'Storyline: variables V=4400, Choker=3300, Load, Angle; los botones de enganche fijan Cap según la fórmula; Siguiente tarea; puntaje M3_HitchScore. Alternativa en Rise: 4 preguntas de repaso con las cuentas en la retroalimentación.' } },

        { type: 'mcq', id: 'm3-decide-rtu-angle',
          question: 'Para librar el pretil, el plan revisado de Dee para la unidad de techo acorta los dos ramales de la brida S-14 a 45°. Bev está lista. ¿Qué decides?',
          options: [
            { text: 'Lo apruebas. El separador aguanta parte del peso.', correct: false,
              fb: 'Dos ramales S-14 a 45° dan unas 6,220 libras. La unidad sola pesa 6,800 libras. El separador no arregla los ramales.' },
            { text: 'Lo regresas: a 45° los ramales dan unas 6,220 libras, menos que la unidad. Eslingas más largas para mantener 60°, o eslingas de mayor capacidad.', correct: true,
              fb: 'Correcto. Aprueba la corrección, no el atajo. <cite>1926.251(a)(1)</cite>' },
            { text: 'Lo apruebas si Bev iza despacio.', correct: false,
              fb: 'Ir despacio no agrega capacidad. Los ramales ya están por debajo de la carga antes de que se mueva el gancho.' }
          ],
          explain: 'Capacidad de la brida = 2 × vertical × sen θ: 2 × 4,400 × 0.707 ≈ 6,220 libras a 45°, contra una unidad de 6,800 libras. El aparejo nunca se carga más allá de su capacidad nominal.',
          cite: '1926.251(a)(1)',
          narration: 'Dee acortó la brida de la unidad de techo a cuarenta y cinco grados para librar el pretil. Bev está lista. ¿Lo apruebas o lo regresas?' },

        { type: 'process', title: 'Buenos hábitos de aparejo que revisas antes de aprobar', steps: [
          { title: 'Protege los filos', body: 'Protectores o cantoneras en patines de vigas, puntas de varilla y marcos de unidades. <cite>1926.251(c)(9)</cite>' },
          { title: 'Manos fuera del ahorque', body: 'Nada de dedos entre la eslinga y la carga mientras se tensa. Usa un cabo guía o una vara de empuje. <cite>1926.251(c)(10)</cite>' },
          { title: 'Sin cargas de impacto', body: 'Quita lo flojo despacio. Un jalón puede multiplicar la carga sobre el aparejo. <cite>1926.251(c)(11)</cite>' },
          { title: 'Nunca la saques a jalones', body: 'No jales una eslinga de debajo de una carga que descansa sobre ella. Asienta sobre polines. <cite>1926.251(c)(12)</cite>' },
          { title: 'Sin nudos, sin atajos', body: 'No acortes una eslinga con nudos ni pernos, y nunca le hagas cocas a los ramales. <cite>1926.251(c)(6)–(7)</cite>' }
        ],
          narration: 'Cinco hábitos que reviso antes de aprobar un aparejo, y que enseño cuando no los veo. Protege los filos. Manos fuera del ahorque. Sin cargas de impacto. Nunca saques una eslinga a jalones de debajo de una carga. Sin nudos, sin atajos.',
          sb: { visual: 'Un ícono por hábito: protector, mano con guante y vara de empuje, cable flojo, polines, nudo tachado.', search: 'sling edge protection softener', build: 'Bloque de proceso (Process) de Rise.' } },

        { type: 'callout', variant: 'tip', title: 'Usa la etiqueta, no la regla de dedo',
          body: 'El 75–80 % del ahorque y la regla de "el doble en canasta" sirven para darle una revisada rápida al plan de la cuadrilla. El número que apruebas es el que viene impreso en la etiqueta para ese enganche.',
          narration: 'Las reglas de dedo sirven para una revisada rápida al plan de la cuadrilla. Lo que tú apruebas es lo que dice la etiqueta.' }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'm3-l3', title: 'Grilletes, cáncamos y argollas giratorias', minutes: 10,
      blocks: [
        { type: 'dialogue', title: 'Preparación de la unidad de techo, 7:10 a. m.', lines: [
          { speaker: 'dee', text: 'A uno de los grilletes le falta el perno. Hay un tornillo en el bote que le queda.' },
          { speaker: 'ray', text: '¿Del mismo tamaño? Úsalo. Vamos tarde.' },
          { speaker: 'tasha', text: 'Espérate, Dee. Tráeme ese grillete.' }
        ],
          narration: 'Preparación de la unidad de techo. A un grillete le falta el perno, y hay un tornillo en el bote que le queda.',
          sb: { visual: 'Dee sosteniendo el cuerpo de un grillete y un tornillo hexagonal; Ray al fondo con una tabla de apuntes.', search: 'shackle pin bolt', build: 'Diapositiva de diálogo en Storyline.' } },

        { type: 'mcq', id: 'm3-decide-pin',
          question: 'El tornillo pasa justo por las orejas del grillete. Ray dice que lo usen. ¿Qué decides como persona competente?',
          options: [
            { text: 'Lo apruebas, siempre que la tuerca esté apretada.', correct: false,
              fb: 'Un tornillo no está hecho ni tiene capacidad para ser perno de grillete. Se puede doblar o romper muy por debajo de la capacidad del grillete. <cite>ASME B30.26</cite>' },
            { text: 'Lo paras. Etiquetas el grillete fuera de servicio, usas un grillete completo con su propio perno de fábrica, y le explicas a Dee por qué.', correct: true,
              fb: 'Correcto. Solo el perno del fabricante, bien metido. Un grillete sin su perno se va al bote rojo hasta que tenga el perno correcto. No necesitas el permiso de Ray para sacarlo. <cite>ASME B30.26</cite> <cite>1926.251(f)(1)</cite> <cite>1926.32(f)</cite>' },
            { text: 'Lo apruebas, pero reduces la capacidad nominal a la mitad.', correct: false,
              fb: 'Un tornillo desconocido no tiene capacidad. Adivinar una reducción sigue siendo adivinar.' }
          ],
          explain: 'Los grilletes solo se usan con el perno del fabricante, bien metido, y dentro de la capacidad nominal marcada. Los sujetadores improvisados hechos con tornillos tampoco se usan con eslingas de cadena.',
          cite: '1926.251(b)(3)',
          narration: 'El tornillo le queda, y Ray dice que lo usen. ¿Qué decides?' },

        { type: 'callout', variant: 'tip', title: 'Enséñalo, no nada más lo marques',
          body: 'Cuando regreses un aparejo, da la razón en una frase: "Un tornillo no tiene capacidad como perno". Dee aprende la regla, Ray la escucha sin quedar mal, y la próxima vez ella te trae el grillete antes de que nadie le pregunte.',
          narration: 'Cuando regreso un aparejo, doy la razón en una frase. Un tornillo no tiene capacidad como perno. Dee aprende la regla, Ray la escucha sin quedar mal, y la próxima vez ella me trae el grillete antes de que nadie le pregunte.' },

        { type: 'match', id: 'm3-shackle-tag', title: 'Etiqueta el diagrama del grillete',
          src: 'assets/art/dg-shackle-load.svg', alt: 'Dos grilletes de perno roscado: el de la izquierda cargado en línea con el cuerpo, el de la derecha cargado en ángulo hacia un lado.',
          targets: [
            { id: 'pin', x: 23, y: 31 },
            { id: 'bow', x: 25, y: 52 },
            { id: 'inline', x: 25, y: 78 },
            { id: 'side', x: 84, y: 74 }
          ],
          tags: [
            { text: 'Perno del fabricante, bien metido', target: 'pin', fb: 'Solo el perno del fabricante. Los pernos roscados se aprietan hasta el fondo.' },
            { text: 'Cuerpo (arco): revisa dobleces y desgaste', target: 'bow', fb: 'Un cuerpo doblado o estirado significa retirarlo. <cite>ASME B30.26</cite>' },
            { text: 'Jalón en línea: capacidad nominal completa', target: 'inline', fb: 'Cargado en línea con el cuerpo, tienes la capacidad marcada.' },
            { text: 'Carga lateral: reduce (45° ≈ 70 %, 90° ≈ 50 %)', target: 'side', fb: 'Según la guía de Crosby para grilletes de perno roscado y de perno con tuerca y chaveta. Nunca le pongas carga lateral a un grillete de perno liso. Revisa la tabla del fabricante.' }
          ],
          narration: 'Etiqueta el diagrama del grillete. Arrastra cada etiqueta a la parte que describe.',
          sb: { visual: 'dg-shackle-load.svg con cuatro zonas para soltar.', search: 'shackle side loading diagram', build: 'Arrastrar y soltar en Storyline: 4 elementos, 4 zonas destino, retroalimentación por etiqueta. Alternativa en Rise: gráfico con etiquetas (Labeled graphic) con 4 marcadores.' } },

        { type: 'accordion', items: [
          { title: 'Carga lateral en grilletes', body: 'En línea: 100 %. A 45°: como 70 %. A 90°: como 50 % (guía de Crosby, perno roscado y perno con tuerca y chaveta). Grilletes de perno liso: nunca con carga lateral. Usa el catálogo vigente de tu grillete.' },
          { title: 'Cáncamos con hombro', body: 'Asienta el hombro al ras. Carga en el plano del ojo. Los jalones en ángulo bajan la capacidad: 45° ≈ 30 %, 90° ≈ 25 % (guía de Crosby). Pon rondanas para alinear el ojo, según el fabricante.' },
          { title: 'Cáncamos lisos (sin hombro)', body: 'Solo jalones derechos, en línea. Cualquier ángulo puede doblar el vástago. Si el izaje no es vertical, es la pieza equivocada.' },
          { title: 'Argollas giratorias de izaje', body: 'Giran y pivotean para que la argolla se alinee con el jalón. Instálalas con el tornillo y el torque del fabricante, y no pases la capacidad marcada.' },
          { title: 'Cada pieza de herraje', body: 'Marcada con fabricante y capacidad nominal, y nunca cargada más allá. <cite>1926.251(f)(1)</cite> Sin marca, con daño por calor, dobleces, grietas o desgaste excesivo: se retira. <cite>ASME B30.26</cite>' }
        ],
          narration: 'Reglas de herrajes. Los grilletes pierden capacidad con carga lateral. Los cáncamos con hombro pierden la mayor parte de la suya en ángulo. Cáncamos lisos: solo jalones derechos. Las argollas giratorias se alinean con el jalón, instaladas con el torque del fabricante. Y cada pieza va marcada y se carga dentro de su capacidad.' },

        { type: 'art', src: 'assets/art/dg-eyebolt-angle.svg', alt: 'Cáncamo con hombro cargado en el plano del ojo comparado con fuera del plano; un cáncamo de vástago liso cargado solo en línea recta.',
          caption: 'Cáncamo con hombro: carga en el plano del ojo. Cáncamo liso: solo derecho hacia arriba.' },

        { type: 'callout', variant: 'monday', title: 'Para el lunes',
          body: 'Saca todos los grilletes de tu rack. Los que no tengan su perno de fábrica, los que traigan un tornillo, los que no tengan capacidad legible: al bote rojo, hoy. Esa decisión es tuya. Luego imprime la tarjeta de ángulo y capacidad de eslingas para tu casco.',
          narration: 'Para el lunes. Saca todos los grilletes de tu rack. Perno equivocado, un tornillo, sin capacidad: al bote rojo, hoy. Esa decisión es tuya. Luego imprime la tarjeta de capacidad.' },

        { type: 'download', title: 'Tarjeta de ángulo y capacidad de eslingas', desc: 'Factores por ángulo, reducciones por enganche, relación D/d y reglas de ángulo para herrajes en una sola tarjeta.',
          file: 'jobaids/sling-angle-capacity-card.html', pdf: 'jobaids/pdf/sling-angle-capacity-card.pdf' }
      ]
    }
  ],

  kc: {
    title: 'Repaso de conocimientos del módulo 3',
    questions: [
      { id: 'm3-kc1', question: 'A una eslinga de banda se le arrancó la etiqueta, pero Dee sabe que es de 2 pulgadas y 2 capas, y te pide que la apruebes. ¿Qué decides?',
        options: [
          { text: 'La apruebas en cuanto alguien busque la capacidad para ese tamaño', correct: false, fb: 'El aparejo no se puede usar sin su marca fija y legible. La memoria no es una marca.' },
          { text: 'La rechazas. Sin etiqueta legible, se retira de servicio', correct: true, fb: 'Correcto. Sin etiqueta, no se iza. Etiquétala fuera de servicio ahora.' },
          { text: 'La apruebas a la mitad de la capacidad normal', correct: false, fb: 'No hay reducción que compense una etiqueta faltante. Se retira.' }
        ],
        explain: 'El equipo de aparejo debe tener marcas de identificación fijas y legibles, y no se debe usar sin ellas.',
        cite: '1926.251(a)(2)(iii)' },
      { id: 'm3-kc2', question: 'Misma eslinga, misma carga. ¿Qué enganche normalmente da la MENOR capacidad nominal?',
        options: [
          { text: 'Vertical', correct: false, fb: 'El vertical es la capacidad de referencia.' },
          { text: 'Canasta con ramales verticales', correct: false, fb: 'La canasta con ramales verticales es más o menos el doble de la capacidad vertical.' },
          { text: 'Ahorque jalado hasta un ángulo de ahorque cerrado', correct: true, fb: 'Correcto. El ahorque ya está por debajo del vertical, y un ángulo de ahorque menor de 120° lo baja otra vez.' }
        ],
        explain: 'La capacidad en ahorque es menor que la vertical, y los ángulos de ahorque cerrados la reducen todavía más (por ejemplo, 74 % de la capacidad en ahorque entre 60 y 89°).',
        cite: 'OSHA sling guidance (ASME B30.9)' },
      { id: 'm3-kc3', question: 'Un cáncamo con hombro con capacidad de 2,400 libras en jalón vertical se jala a 45° en el plano del ojo. Según la guía de Crosby, ¿como cuánto aguanta?',
        options: [
          { text: 'Como 2,400 libras', correct: false, fb: 'El hombro ayuda, pero un jalón a 45° igual baja mucho la capacidad.' },
          { text: 'Como 1,700 libras (70 %)', correct: false, fb: 'El 70 % a 45° es el dato de carga lateral del grillete, no el del cáncamo.' },
          { text: 'Como 720 libras (30 %)', correct: true, fb: 'Correcto. A 45°, un cáncamo con hombro queda como en 30 % de su capacidad vertical.' }
        ],
        explain: 'Cáncamos con hombro cargados en ángulo en el plano del ojo: como 30 % a 45° y 25 % a 90° de la capacidad nominal (guía del fabricante). Cáncamos lisos: solo en línea.',
        cite: 'Manufacturer guidance (Crosby)' },
      { id: 'm3-kc4', question: 'Estás revisando el aparejo de cable de acero de la cuadrilla en una viga de acero. ¿Cuál de estos apruebas?',
        options: [
          { text: 'Hacerle un nudo a la eslinga para acortarla', correct: false, fb: 'Las eslingas no se acortan con nudos ni pernos.' },
          { text: 'Proteger los filos del patín donde se apoya la eslinga', correct: true, fb: 'Correcto. Las eslingas se acolchan o se protegen de los filos.' },
          { text: 'Sacar la eslinga de debajo de la viga una vez que la viga ya se asentó sobre ella', correct: false, fb: 'Nunca saques una eslinga de debajo de una carga que descansa sobre ella. Asienta sobre polines.' }
        ],
        explain: 'Las eslingas se protegen de los filos, no se acortan con nudos y no se sacan de debajo de una carga asentada.',
        cite: '1926.251(c)(6), (c)(9), (c)(12)' }
    ]
  }
});
