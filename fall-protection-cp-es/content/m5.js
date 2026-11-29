/* ==========================================================================
   Module 5 — Anchors, connectors and clearance (45 min)
   Build: Storyline (anchor sort, clearance calculator, swing fall) inside Rise.
   Clearance numbers follow BUILD-SPEC §7 and FP.clearance() exactly.
   ========================================================================== */
COURSE.addModule({
  id: 'm5', num: 5, title: 'Anclajes, conectores y distancia libre de caída', minutes: 45,
  build: 'Storyline',
  tagline: 'Estar amarrado no es lo mismo que estar protegido.',
  hero: 'img_m5_hero',
  objectives: [
    'Escoger puntos de anclaje que aguanten 5,000 libras por trabajador conectado, o que diseñe una persona calificada con un factor de seguridad de 2.',
    'Calcular la distancia libre de caída total: caída libre, desaceleración (máximo 3.5 pies), estiramiento del arnés, altura del trabajador y margen de seguridad.',
    'Escoger conectores y SRL según el trabajo, incluidas las SRL para borde de avance y los riesgos de amarrarse a la altura de los pies.',
    'Reconocer la caída en péndulo y los peligros de borde, y corregirlos antes de que alguien se amarre.'
  ],
  citations: ['1926.502(d)(15)', '1926.502(d)(16)', '1926.502(d)(5)', '1926.502(d)(6)', '1926.502(d)(23)',
    'ANSI/ASSP Z359.6', 'ANSI/ASSP Z359.12', 'ANSI/ASSP Z359.13', 'ANSI/ASSP Z359.14'],
  jobAids: [{
    title: 'Tarjeta de bolsillo de distancia libre de caída', file: 'jobaids/pocket-clearance-card.html', pdf: 'jobaids/pdf/pocket-clearance-card.pdf',
    desc: 'Tarjetas recortables para la cartera: la fórmula de distancia libre, el ejemplo resuelto de Dee, una tabla rápida para eslingas de 6 pies y las reglas de SRL y caída en péndulo.'
  }],

  lessons: [
    /* ------------------------------------------------------------------ */
    {
      id: 'm5-l1', title: 'Dee está amarrada. ¿Está segura?', minutes: 7,
      blocks: [
        { type: 'hero', kicker: 'Módulo 5 · Anclajes, conectores y distancia libre de caída', title: 'Estar amarrado no es lo mismo que estar protegido',
          text: 'Losa del nivel 3, Riverside. 7:40 a. m. Dee trabaja en el borde de la losa, enganchada. Todos en la losa ven la eslinga. Nadie está haciendo las cuentas.',
          media: 'img_m5_hero',
          narration: 'Losa del nivel tres en Riverside, veinte para las ocho. Dee trabaja en el borde de la losa y está enganchada. Todos ven la eslinga. Nadie está haciendo las cuentas.',
          sb: { visual: 'Foto a sangre completa de un trabajador amarrado en el borde de una losa; degradado oscuro para el texto.', search: 'construction worker harness lanyard deck edge', build: 'Bloque Banner de Rise (imagen + texto superpuesto).' } },

        { type: 'quote', speaker: 'dee', mood: 'proud',
          text: 'Estoy bien. Estoy enganchada al anclaje de la losa, el que tiene la etiqueta. Ray dijo que aguanta cinco mil.',
          narration: 'Estoy bien. Estoy enganchada al anclaje de la losa, el que tiene la etiqueta. Ray dijo que aguanta cinco mil.' },

        { type: 'text', heading: 'Así está amarrada',
          body: ['Una eslinga con amortiguador de 6 pies. Un anclaje certificado colado en la losa, justo a la altura de sus botas. La losa de abajo está 14 pies más abajo.',
                 'Decide antes de seguir leyendo.'],
          narration: 'Así está amarrada. Una eslinga con amortiguador de seis pies. Un anclaje certificado colado en la losa, justo a la altura de sus botas. La losa de abajo está catorce pies más abajo. Decide antes de seguir leyendo.' },

        { type: 'mcq', id: 'm5-decide-dee',
          question: 'Dee se cae del borde ahora mismo. ¿Qué pasa?',
          options: [
            { text: 'La eslinga la detiene muy por encima de la losa. Anclaje certificado, eslinga certificada.', correct: false,
              fb: 'Eso piensa la mayoría de las cuadrillas. El anclaje va a aguantar. El problema es la distancia: con el anclaje a sus pies, cae libre unos 11 pies antes de que la eslinga empiece a trabajar.' },
            { text: 'Pega contra la losa de abajo, aunque todo lo que trae puesto está certificado.', correct: true,
              fb: 'Correcto. Sus pies necesitarían unos 15.5 pies para detenerse. Solo tiene 14. Todo aguantó y aun así pega. Haremos las cuentas en la lección 3.' },
            { text: 'El anclaje se arranca de la losa.', correct: false,
              fb: 'No es probable. Un anclaje de losa etiquetado está hecho para esa carga. El anclaje es lo único de esta escena que está bien.' }
          ],
          explain: 'Un sistema de detención de caídas tiene que detener la caída antes de tocar el nivel de abajo y limitar la caída libre a 6 pies.',
          cite: '1926.502(d)(16)(iii)',
          narration: 'Dee se cae del borde ahora mismo. ¿Qué pasa? Escoge una.',
          sb: { visual: 'Vista lateral fija de Dee en el borde de la losa, anclaje a la altura de las botas, cota de 14 pies hasta la losa de abajo.', build: 'Escoger una en forma libre de Storyline, 3 capas de retroalimentación; sin puntaje. Alternativa en Rise: bloque Knowledge Check (sin calificación).' } },

        { type: 'art', src: 'assets/art/m5-clearance-dee.svg', alt: 'Corte lateral de la losa del nivel 3. Una eslinga va de un anclaje a la altura de los pies hasta Dee después de una caída; sus pies llegan a la losa 14 pies más abajo. Las cotas muestran eslinga de 6 pies, desaceleración de 3.5 pies, estiramiento del arnés de 1 pie, 5 pies hasta sus pies y 2 pies de margen: necesita 17.5 pies.',
          caption: 'Anclaje certificado, eslinga certificada, instalación equivocada. Necesita 17.5 pies. Tiene 14.',
          narration: 'Anclaje certificado. Eslinga certificada. Instalación equivocada. Necesita diecisiete pies y medio. Tiene catorce.',
          sb: { visual: 'Diagrama de distancia libre hecho con formas; las cotas aparecen animadas de arriba abajo.', build: 'Storyline: animaciones de entrada en cada forma de cota, 0.5 s de desfase, sincronizadas con puntos de referencia de la narración.' } },

        { type: 'tabs', items: [
          { title: 'A: Anclaje', body: 'A lo que te amarras. Tiene que aguantar 5,000 libras por trabajador conectado, o diseñarlo una persona calificada con un factor de seguridad de 2.' },
          { title: 'B: Soporte del cuerpo', body: 'Un arnés de cuerpo completo. Los cinturones de seguridad no se permiten para detención de caídas. Ajústalo bien: el anillo D de la espalda entre los omóplatos.' },
          { title: 'C: Conectores', body: 'Eslingas, SRL, ganchos de seguridad, mosquetones. Compatibles entre sí y con el anclaje, solo con seguro automático.' },
          { title: 'D: Distancia', body: 'Espacio libre abajo, caída libre, péndulo. Esta es la que las cuadrillas se saltan, y es la que mandó a Dee contra la losa.' }
        ],
          narration: 'Todo sistema personal de detención de caídas tiene cuatro partes. A de anclaje. B de soporte del cuerpo. C de conectores. Y D de distancia: espacio libre, caída libre y péndulo. La D es la que las cuadrillas se saltan.',
          sb: { visual: 'Cuatro pestañas con un ícono cada una (anclaje, arnés, mosquetón, cinta métrica).', build: 'Bloque Tabs de Rise.' } },

        { type: 'callout', variant: 'field-check', title: 'Revisión en campo',
          body: 'Piensa en tu última losa o techo. ¿Alguien que estaba amarrado a la altura de los pies sabía a qué distancia estaba el nivel de abajo?',
          input: true,
          narration: 'Revisión en campo. Piensa en tu última losa o techo. ¿Alguien que estaba amarrado a la altura de los pies sabía a qué distancia estaba el nivel de abajo?' }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'm5-l2', title: '¿Anclaje o no?', minutes: 9,
      blocks: [
        { type: 'text', heading: 'Dos formas de que un anclaje califique',
          body: ['<b>Forma 1:</b> aguanta 5,000 libras por cada trabajador conectado. Sin cálculos, sin ingeniero, solo una resistencia conocida.',
                 '<b>Forma 2:</b> una persona calificada lo diseña, lo instala o supervisa su uso como parte de un sistema completo con un factor de seguridad de por lo menos 2.',
                 'Si no puedes comprobar ninguna de las dos, no es un anclaje. Es una apuesta.'],
          narration: 'Un anclaje califica de una de dos formas. Forma uno: aguanta cinco mil libras por cada trabajador conectado. Forma dos: una persona calificada lo diseña como parte de un sistema completo con un factor de seguridad de por lo menos dos. Si no puedes comprobar ninguna de las dos, no es un anclaje. Es una apuesta.' },

        { type: 'stats', items: [
          { value: '5,000 lb', label: 'por trabajador conectado, cuando nadie lo diseñó', source: '1926.502(d)(15)' },
          { value: '2×', label: 'factor de seguridad mínimo cuando una persona calificada diseña el sistema', source: '1926.502(d)(15)(ii)' },
          { value: '1,800 lb', label: 'fuerza máxima que un sistema con arnés puede poner sobre el cuerpo del trabajador', source: '1926.502(d)(16)(ii)' }
        ],
          note: '¿Por qué 5,000 si el cuerpo solo recibe 1,800? Bordes, ángulos, dos personas en un anclaje, una abrazadera oxidada. El margen es para todo lo que no ves.',
          narration: 'Cinco mil libras por trabajador. O el diseño de una persona calificada con un factor de seguridad de dos. Y el cuerpo nunca debe recibir más de mil ochocientas libras. El margen cubre bordes, ángulos y todo lo que no ves.' },

        { type: 'callout', variant: 'tip', title: '5,000 libras es una camioneta pickup',
          body: 'Pregúntate: ¿colgaría una pickup de media tonelada de esto? El tubo conduit, la tubería de rociadores y una varilla de espera acaban de reprobar esa prueba.',
          narration: 'Una prueba rápida. Cinco mil libras es más o menos una camioneta pickup. ¿Colgarías una pickup de ahí? El conduit, la tubería de rociadores y la varilla acaban de reprobar.' },

        { type: 'anchorjudge', id: 'm5-anchor-or-not', title: '¿Anclaje o no?',
          prompt: 'Nueve puntos para amarrarse en Riverside. Para cada uno: apruébalo, recházalo o consulta a una persona calificada antes de que alguien se enganche.',
          buckets: [
            { id: 'approve', label: 'Aprobar', hint: '5,000 lb conocidas, o diseñado y etiquetado' },
            { id: 'reject', label: 'Rechazar', hint: 'Nunca es un anclaje' },
            { id: 'qp', label: 'Consultar a una persona calificada', hint: 'Podría servir; necesita diseño o aprobación' }
          ],
          items: [
            { text: 'Abrazadera de viga en una viga de patín ancho, etiquetada, con una SRL colgando', art: 'assets/art/anchor-beam-clamp.svg', bucket: 'approve',
              fb: 'Aprobar. Una abrazadera de viga certificada en acero estructural, del tamaño del patín e instalada según el manual. Revisa la etiqueta y que las mordazas asienten completas.' },
            { text: 'Correa de anclaje ahorcada alrededor de una viga I estructural, con protectores en los bordes', art: 'assets/art/anchor-beam-strap.svg', bucket: 'approve',
              fb: 'Aprobar. Una correa de anclaje certificada en un miembro de acero estructural, con los bordes protegidos. ¿Sin protectores en un patín con filo? Entonces se rechaza.' },
            { text: 'Poste de anclaje de techo diseñado, atornillado a la estructura, etiquetado', art: 'assets/art/anchor-roof-stanchion.svg', bucket: 'approve',
              fb: 'Aprobar. Diseñado, instalado a la estructura del techo y etiquetado. Asegúrate de que su registro de instalación y su fecha de inspección estén al día.' },
            { text: 'Anclaje etiquetado colado en la losa a la altura de los pies', art: 'assets/art/anchor-embedded-deck.svg', bucket: 'approve',
              fb: 'Aprueba el anclaje. Luego revisa el conector: a la altura de los pies, una eslinga de 6 pies cae libre unos 11 pies. Este anclaje necesita una SRL-LE o una eslinga para caída libre de 12 pies, y espacio libre real abajo.' },
            { text: 'Tubo conduit EMT que corre por el techo', art: 'assets/art/anchor-conduit.svg', bucket: 'reject',
              fb: 'Rechazar. El conduit cuelga de abrazaderas ligeras y lleva cable energizado. No está hecho para sostener a una persona, mucho menos 5,000 libras.' },
            { text: 'Cable superior del barandal perimetral', art: 'assets/art/anchor-guardrail.svg', bucket: 'reject',
              fb: 'Rechazar. Los barandales están diseñados para 200 libras, no para la carga de una caída. Nunca te amarres a un barandal. <cite>1926.502(d)(23)</cite>' },
            { text: 'Varilla de espera vertical, sin capuchón, con la eslinga enrollada alrededor', art: 'assets/art/anchor-rebar.svg', bucket: 'reject',
              fb: 'Rechazar. Una varilla se dobla con la carga, y enrollar la eslinga sobre sí misma puede cortarla o hacer que el gancho se suelte. Y no tiene capuchón: también es un peligro de empalamiento.' },
            { text: 'Tubería principal de rociadores contra incendio, arriba', art: 'assets/art/anchor-sprinkler-pipe.svg', bucket: 'reject',
              fb: 'Rechazar. La tubería de rociadores cuelga de varilla roscada. Una caída la arrancaría e inundaría el piso. Lo mismo para ductos, charolas de cable y pasamanos.' },
            { text: 'Correa ahorcada alrededor de la cuerda superior de una vigueta de alma abierta', art: 'assets/art/anchor-bar-joist.svg', bucket: 'qp',
              fb: 'Consulta a una persona calificada. Algunas viguetas aguantan en ciertos nodos del panel, muchas no. Eso lo responde la ingeniería, no una suposición en campo.' }
          ],
          narration: 'Nueve puntos para amarrarse en Riverside. Para cada uno, apruébalo, recházalo o consulta a una persona calificada antes de que alguien se enganche.',
          sb: { visual: 'Una tarjeta por anclaje con la ilustración de cada anclaje; tres zonas para soltar.', search: 'fall protection anchor beam clamp',
                build: 'Arrastrar y soltar de Storyline (forma libre). Zonas de destino: Aprobar / Rechazar / Consultar a persona calificada. Cada elemento tiene su propia capa de retroalimentación. La variable m5_anchorScore cuenta los aciertos. Móvil: tocar el elemento y luego tocar el destino.' } },

        { type: 'dialogue', title: '10:15 a. m. — Ray en el borde de la losa', lines: [
          { speaker: 'ray', text: 'Tranquila. Estoy enganchado.' },
          { speaker: 'tasha', text: 'Al cable del barandal.' },
          { speaker: 'ray', text: 'Es cable de acero. Aguanta un camión.' },
          { speaker: 'tasha', text: 'Está hecho para que lo empujen con 200 libras. Tu caída le mete miles, y se va a llevar los postes contigo.' },
          { speaker: 'ray', text: '¿Y dónde se supone que me engancho? Aquí afuera no hay nada.' }
        ],
          narration: 'Diez y cuarto. Ray está en el borde de la losa, guiando un atado de varilla, y está enganchado al cable del barandal.',
          sb: { visual: 'Ray (personaje fotográfico, señalando) y Tasha; los globos de diálogo aparecen uno a la vez.', search: 'construction foreman pointing hard hat', build: 'Storyline: diapositiva con 5 estados en el globo; el botón Siguiente avanza. Alternativa en Rise: bloque Scenario.' } },

        { type: 'mcq', id: 'm5-ray-cable',
          question: '¿Cuál es tu mejor respuesta a "Aquí afuera no hay nada"?',
          options: [
            { text: '"Entonces no sales para allá."', correct: false,
              fb: 'Es cierto, y no te va a hacer caso. Ray necesita una forma de sacar el trabajo, no solo un no.' },
            { text: '"Desengánchate del cable. Te pongo una abrazadera de viga en el acero de arriba, o guiamos el atado desde dentro del barandal con una cuerda guía."', correct: true,
              fb: 'Esa es la jugada: paras el mal amarre y le das un anclaje de verdad, o sacas el borde del trabajo con una cuerda guía.' },
            { text: '"Está bien, pero dale doble vuelta para que no se resbale."', correct: false,
              fb: 'Darle vueltas no convierte un barandal en anclaje. Sigue siendo un diseño de 200 libras bajo una carga mucho mayor.' }
          ],
          explain: 'Un barandal nunca es un anclaje, y el trabajo de la persona competente es cambiar la mala opción por una que funcione.',
          cite: '1926.502(d)(23)',
          narration: '¿Cuál es tu mejor respuesta a "aquí afuera no hay nada"?' },

        { type: 'callout', variant: 'receipt', cite: '1926.502(d)(23)',
          body: 'Los sistemas de detención de caídas nunca se conectan a sistemas de barandal. Barandal de cable, de tubo o de madera: sin excepciones.',
          narration: 'La prueba: los sistemas de detención de caídas nunca se conectan a sistemas de barandal.' }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'm5-l3', title: 'Las cuentas de la distancia libre', minutes: 13,
      blocks: [
        { type: 'text', heading: 'Cinco números deciden si una detención es de verdad una detención',
          body: 'Todos están en pies, y todos se miden hacia abajo desde el anclaje. Lo puedes hacer en el dorso de un guante.',
          narration: 'Cinco números deciden si una detención es de verdad una detención. Todos en pies, medidos hacia abajo desde el anclaje. Lo puedes hacer en el dorso de un guante.' },

        { type: 'process', title: 'La suma de la distancia libre (eslinga de 6 pies)', steps: [
          { title: 'L — largo de la eslinga: 6 pies', body: 'Lo que baja el anillo D antes de que la eslinga se tense. ¿El anclaje está a tus pies? Súmale la altura de tu anillo D: esa es la caída libre.' },
          { title: 'DD — desaceleración: 3.5 pies', body: 'El amortiguador se rasga para frenarte. OSHA lo limita a 3.5 pies.' },
          { title: 'HS — estiramiento del arnés: 1 pie', body: 'Las cintas se estiran y el anillo D se sube por tu espalda. Cuenta 1 pie.' },
          { title: 'H — del anillo D a las botas: 5 pies', body: 'Quedas colgando de la espalda. Tus pies quedan unos 5 pies abajo del anillo D.' },
          { title: 'SM — margen de seguridad: 2 pies', body: 'Espacio para errores, rebote y lo que haya en el piso de abajo. Nunca te lo saltes.' },
          { title: 'Resta la altura del anclaje', body: 'Suma L + DD + HS + H + SM y luego resta qué tan alto está el anclaje sobre tus botas. Ese es el espacio libre que necesitas abajo de la losa.' }
        ],
          narration: 'Esta es la suma. Largo de la eslinga, seis pies. Desaceleración, tres y medio. Estiramiento del arnés, uno. Del anillo D a las botas, cinco. Margen de seguridad, dos. Súmalos y luego resta qué tan alto está el anclaje sobre tus botas. Ese es el espacio libre que necesitas abajo de la losa.',
          sb: { visual: 'Columna vertical de cotas que crece un segmento por paso, junto a la figura de un trabajador.', build: 'Bloque Process de Rise, o diapositiva de Storyline con 6 capas y Siguiente/Atrás.' } },

        { type: 'clearance', id: 'm5-clear-dee', title: '¿Dee pega contra la losa?',
          intro: 'Así está amarrada Dee en la losa del nivel 3. Primero predice, luego córrelo. Después prueba las dos soluciones.',
          setup: { connector: 'lanyard', L: 6, DD: 3.5, HS: 1, H: 5, A: 0, SM: 2, available: 14, label: 'Dee · eslinga de 6 pies · anclaje a la altura de sus botas · 14 pies a la losa' },
          ask: 'hits',
          fixes: [
            { label: 'Solución 1: abrazadera de viga en el acero de arriba (anclaje a 7 pies)', set: { A: 7 },
              text: 'La caída libre baja a 4 pies. Los pies se detienen a 8.5 pies; con el margen de 2 pies necesita 10.5 pies. Tiene 14. Libre.' },
            { label: 'Solución 2: SRL arriba de la cabeza', set: { connector: 'srl', A: 7, FFsrl: 2, DD: 3.5 },
              text: 'Una SRL arriba de la cabeza se traba en unos 2 pies. Los pies se detienen a 6.5 pies; necesita 8.5 pies. Le sobra espacio.' }
          ],
          explain: 'Anclaje a sus pies: caída libre = 6 + 5 − 0 = 11 pies (pasa el límite de 6 pies). Los pies se detienen a 6 + 3.5 + 1 + 5 − 0 = 15.5 pies. Suma 2 pies de margen: necesita 17.5 pies y tiene 14. Pega.',
          narration: 'Así está amarrada Dee. Primero predice: ¿pega contra la losa? Luego córrelo y prueba las dos soluciones.',
          sb: { visual: 'Corte lateral: losa, anclaje, figura, eslinga, losa de abajo a 14 pies; las cotas crecen durante la animación de la caída.',
                build: 'Storyline: variables numéricas L, DD, HS, H, A, SM, AVAIL; variable de texto Prediction. Calcular F = L+DD+HS+H−A y RC = F+SM con disparadores Adjust Variable. Trayectoria de movimiento de la figura de largo = F × escala. Capa HIT si RC > AVAIL, si no CLEAR. Los botones de solución ponen A=7 o cambian al estado SRL y repiten.' } },

        { type: 'callout', variant: 'warning', title: 'Dos reglas escondidas en esas cuentas',
          body: 'La caída libre no puede pasar de 6 pies. Y el sistema te tiene que detener antes de que toques el nivel de abajo. Dee rompió las dos con equipo que estaba todo "certificado".',
          cite: '1926.502(d)(16)(iii)',
          narration: 'Dos reglas escondidas en esas cuentas. La caída libre no puede pasar de seis pies. Y el sistema te tiene que detener antes de que toques el nivel de abajo. Dee rompió las dos con equipo que estaba todo certificado.' },

        { type: 'video', media: 'vid_m5', caption: 'Cómo calculan los expertos la distancia libre de caída (video en inglés).',
          watchFor: 'Fíjate desde dónde miden y cuánto cambia la respuesta según la altura del anclaje.',
          narration: 'Mira cómo calculan los expertos la distancia libre de caída. Fíjate desde dónde miden y cuánto cambia la respuesta según la altura del anclaje.' },

        { type: 'quote', speaker: 'luis', mood: 'serious',
          text: 'Hice todo lo que me dijeron. Arnés, eslinga, enganchado a un anillo en el piso. Doce pies de altura. Aun así pegué contra el concreto. Nadie me dijo nunca que la eslinga necesita espacio.',
          narration: 'Hice todo lo que me dijeron. Arnés, eslinga, enganchado a un anillo en el piso. Doce pies de altura. Aun así pegué contra el concreto. Nadie me dijo nunca que la eslinga necesita espacio.' },

        { type: 'clearance', id: 'm5-clear-luis', title: 'La eslinga de Luis, otra vez',
          intro: 'Así estaba amarrado Luis hace nueve años: eslinga de 6 pies, anclaje en el piso a la altura de sus botas, un entrepiso de 12 pies. Córrelo.',
          setup: { connector: 'lanyard', L: 6, DD: 3.5, HS: 1, H: 5, A: 0, SM: 2, available: 12, label: 'Luis · eslinga de 6 pies · anclaje en el piso · entrepiso de 12 pies' },
          ask: 'hits',
          fixes: [
            { label: 'Anclaje arriba, a 7 pies', set: { A: 7 }, text: 'Necesita 10.5 pies. Tenía 12. Sale caminando.' },
            { label: 'SRL arriba de la cabeza', set: { connector: 'srl', A: 7, FFsrl: 2, DD: 3.5 }, text: 'Necesita 8.5 pies. Sale caminando.' }
          ],
          explain: 'Sus pies necesitaban 15.5 pies para detenerse. La losa estaba 12 pies abajo, así que pegó con casi toda una caída de 12 pies encima. El equipo hizo su trabajo. La instalación no.',
          narration: 'Así estaba amarrado Luis hace nueve años. Eslinga de seis pies, anclaje en el piso, un entrepiso de doce pies. Córrelo.',
          sb: { visual: 'Reusar la diapositiva de distancia libre con los valores de Luis; fondo de entrepiso de bodega.', build: 'Mismo patrón de diapositiva de Storyline que Dee; asignar variables al inicio de la línea de tiempo (AVAIL=12).' } },

        { type: 'table', title: 'Números rápidos: eslinga con amortiguador de 6 pies',
          headers: ['Altura del anclaje sobre tus botas', 'Caída libre', 'Espacio libre necesario abajo de la losa'],
          rows: [
            ['A tus pies (0 pies)', '11 pies (pasa el límite)', '17.5 pies'],
            ['A la altura del anillo D (5 pies)', '6 pies', '12.5 pies'],
            ['Arriba de la cabeza (7 pies)', '4 pies', '10.5 pies'],
            ['SRL arriba de la cabeza en su lugar', '≈2 pies', '8.5 pies']
          ],
          note: 'La misma fórmula siempre: L + DD + HS + H − A + SM. Estas filas vienen en tu tarjeta de bolsillo de distancia libre de caída.',
          narration: 'Estos son los números rápidos para una eslinga de seis pies. Anclaje a tus pies, necesitas diecisiete pies y medio. A la altura del anillo D, doce y medio. Arriba de la cabeza, diez y medio. SRL arriba de la cabeza, ocho y medio.' },

        { type: 'clearance', id: 'm5-clear-explore', title: 'Te toca: el hueco de la escalera del nivel 2',
          intro: 'Un trabajador de acabados tiene que trabajar en el borde del hueco de la escalera del nivel 2. Eslinga a una abrazadera de viga a la altura del anillo D. 18 pies hasta el piso de abajo. ¿Cuánto espacio libre necesita?',
          setup: { connector: 'lanyard', L: 6, DD: 3.5, HS: 1, H: 5, A: 5, SM: 2, available: 18, label: 'Hueco de escalera · anclaje a la altura del anillo D · 18 pies al nivel de abajo' },
          ask: 'total',
          fixes: [
            { label: '¿Y si la abrazadera se resbala hasta sus pies?', set: { A: 0 }, text: 'Ahora necesita 17.5 pies y tiene 18. Seis pulgadas de margen no son un plan. Mantén el anclaje arriba.' },
            { label: 'Cambiar a una SRL arriba de la cabeza', set: { connector: 'srl', A: 7, FFsrl: 2, DD: 3.5 }, text: 'Necesita 8.5 pies. Por eso las SRL ganan sobre los huecos.' }
          ],
          explain: '6 + 3.5 + 1 + 5 − 5 = 10.5 pies hasta las botas, más 2 pies de margen = 12.5 pies. Tiene 18. Libre.',
          narration: 'Te toca. Un trabajador de acabados trabaja en el borde del hueco de la escalera del nivel dos, con eslinga a una abrazadera de viga a la altura del anillo D, a dieciocho pies del piso de abajo. ¿Cuánto espacio libre necesita?',
          sb: { build: 'Campo de entrada numérica de Storyline ligado a la variable Answer; tolerancia ±0.5 pies. Las capas de correcto/incorrecto muestran la suma de cotas.' } }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'm5-l4', title: 'Conectores, SRL y el borde de avance', minutes: 8,
      blocks: [
        { type: 'testout', id: 'm5-testout-connectors', title: 'Probablemente ya sabes esto',
          text: 'Contesta bien las tres y esta lección queda como terminada. La pregunta del borde de avance al final igual vale dos minutos.',
          questions: [
            { question: 'Dos ganchos de seguridad de eslinga en un solo anillo D: ¿está bien?', options: [
              { text: 'Solo si los dos ganchos tienen seguro y el anillo D y los ganchos están diseñados para eso', correct: true },
              { text: 'Siempre está bien si los dos ganchos tienen seguro', correct: false },
              { text: 'Nunca se permite bajo ninguna circunstancia', correct: false } ] },
            { question: '¿Qué conector se permite hoy para detención de caídas en una obra?', options: [
              { text: 'Gancho de seguridad con seguro (de cierre y bloqueo automático)', correct: true },
              { text: 'Gancho sin seguro si es del tamaño del anillo D', correct: false },
              { text: 'Cualquier mosquetón certificado para 5,000 libras', correct: false } ] },
            { question: 'Una eslinga que se pasa alrededor de una viga y se engancha de vuelta en su propia cinta es...', options: [
              { text: 'Aceptable solo con una eslinga de auto-amarre hecha para eso', correct: true },
              { text: 'Aceptable con cualquier eslinga si el gancho tiene seguro', correct: false },
              { text: 'Mejor que una abrazadera de viga', correct: false } ] }
          ],
          skips: ['m5-l4'],
          narration: 'Probablemente ya sabes esto. Contesta bien las tres y puedes avanzar más rápido por lo básico de los conectores.' },

        { type: 'cards', title: 'Mito o verdad de campo: conectores', mode: 'myth', cards: [
          { front: '"Cualquier gancho sirve en cualquier anillo D."', back: 'Mito. Los ganchos tienen que ser compatibles en tamaño y forma, o un giro puede presionar la compuerta y el gancho se zafa. Solo ganchos con seguro.', verdict: 'myth', cite: '1926.502(d)(5)' },
          { front: '"Nunca enganches un gancho de seguridad a una cinta, a otro gancho o a un anillo D con carga."', back: 'Verdad de campo, a menos que el gancho sea de un tipo con seguro diseñado para esa conexión exacta.', verdict: 'truth', cite: '1926.502(d)(6)' },
          { front: '"Una SRL siempre necesita menos espacio libre que una eslinga."', back: 'Mito. Arriba de la cabeza, sí. A la altura de los pies sobre un borde, una SRL puede caer libre más y arrastrarse sobre el borde. Para eso existe la SRL-LE.', verdict: 'myth', cite: 'ANSI/ASSP Z359.14' },
          { front: '"Amarrarte a los pies duplica tu caída libre."', back: 'Casi cierto. Una eslinga de 6 pies a la altura de tus botas cae libre unos 11 pies antes de detenerte. El anillo D de tu espalda empieza 5 pies arriba.', verdict: 'truth', cite: '1926.502(d)(16)(iii)' },
          { front: '"Una SRL para borde de avance es una SRL normal con una calcomanía."', back: 'Mito. Las SRL-LE se prueban sobre un borde de acero, muchas veces con un amortiguador del lado del arnés, y traen reglas de distancia al borde y de espacio libre.', verdict: 'myth', cite: 'ANSI/ASSP Z359.14' },
          { front: '"Hazle un nudo a la eslinga para acortarla. Menos caída libre."', back: 'Mito. Un nudo puede bajar la resistencia de la cinta hasta la mitad. Usa una eslinga ajustable o una más corta.', verdict: 'myth' }
        ],
          narration: 'Mito o verdad de campo. Voltea cada tarjeta y decide antes de leer el reverso.',
          sb: { visual: 'Tarjetas con sello naranja "MITO" / verde "VERDAD DE CAMPO" en el reverso.', build: 'Bloque Flashcard Grid de Rise.' } },

        { type: 'tabs', items: [
          { title: 'Eslinga con amortiguador', body: 'Barata, sencilla, de 6 pies. Es la que más espacio libre necesita. Funciona mejor con el anclaje a la altura del anillo D o más arriba. No es para amarrarse a los pies, a menos que esté certificada para caída libre de 12 pies.', media: 'img_connector_lanyard' },
          { title: 'SRL arriba de la cabeza', body: 'Se traba en unos 2 pies. Deja que el trabajador se mueva. Es la que menos espacio libre necesita. Instálala arriba de la cabeza y casi a plomo sobre el trabajo.', media: 'img_connector_srl' },
          { title: 'SRL-LE (borde de avance)', body: 'Para anclajes a la altura de los pies cerca de un borde, como en lámina de piso o techos. Probada sobre un borde de acero. Sigue la distancia al borde, la tabla de espacio libre y las reglas de borde del manual.', media: 'img_connector_srl_le' }
        ],
          narration: 'Tres conectores entre los que vas a escoger en Riverside. La eslinga con amortiguador. La línea de vida autorretráctil arriba de la cabeza. Y la SRL para borde de avance, para anclajes a la altura de los pies cerca de un borde.',
          sb: { search: 'self retracting lifeline construction', build: 'Bloque Tabs de Rise con una imagen por pestaña.' } },

        { type: 'callout', variant: 'warning', title: 'Amarrarse a los pies: primero, tres preguntas',
          body: ['¿El conector está certificado para usarse a la altura de los pies (SRL-LE o eslinga para caída libre de 12 pies)?', '¿Hay espacio libre para la caída más grande?', '¿El borde está protegido o la línea está certificada para ese borde?'],
          narration: 'Antes de que alguien se amarre a la altura de los pies, tres preguntas. ¿El conector está certificado para eso? ¿Hay espacio libre para la caída más grande? ¿El borde está protegido, o la línea está certificada para ese borde?' },

        { type: 'mcq', id: 'm5-decking',
          question: 'Cuadrilla de lámina de piso en el nivel 4, trabajando en el borde de avance. Los únicos anclajes están empotrados al nivel de la losa. ¿Con qué los pones a trabajar?',
          options: [
            { text: 'Eslingas con amortiguador normales de 6 pies', correct: false, fb: 'A la altura de los pies eso es una caída libre de 11 pies, pasa el límite, y la cinta corre sobre un borde filoso de la lámina.' },
            { text: 'SRL para borde de avance certificadas para uso a la altura de los pies y bordes filosos, instaladas según la distancia al borde y la tabla de espacio libre del fabricante', correct: true, fb: 'La herramienta correcta. Después confirma la tabla de espacio libre de esa unidad y la distancia del anclaje al borde.' },
            { text: 'SRL normales de uso arriba de la cabeza enganchadas a los anclajes de la losa', correct: false, fb: 'Una SRL normal no está probada para trabarse sobre un borde desde abajo. Usa la SRL-LE hecha para eso.' }
          ],
          explain: 'Los anclajes a la altura de los pies cerca de un borde requieren conectores diseñados y probados para ese uso.',
          cite: 'ANSI/ASSP Z359.14 (SRL-LE)',
          narration: 'Cuadrilla de lámina de piso en el nivel cuatro, trabajando en el borde de avance. Los únicos anclajes están al nivel de la losa. ¿Con qué los pones a trabajar?' }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'm5-l5', title: 'Caídas en péndulo y alejarse del anclaje', minutes: 8,
      blocks: [
        { type: 'text', heading: 'La caída buena es la que va derecho hacia abajo',
          body: 'Trabaja hacia un lado de tu anclaje y una caída se vuelve un péndulo. Caes más de lo que dicen las cuentas y te columpias contra lo que esté en el camino: una columna, un muro, el borde de la losa.',
          narration: 'La caída buena es la que va derecho hacia abajo. Trabaja hacia un lado de tu anclaje y una caída se vuelve un péndulo. Caes más de lo que dicen las cuentas y te columpias contra lo que esté en el camino.' },

        { type: 'swing', id: 'm5-swing', title: 'Aléjate del anclaje',
          intro: 'Dee está en una SRL arriba de la cabeza. Muévela lejos del punto que queda justo abajo del anclaje y observa el péndulo y la caída extra.',
          R: 12, offsets: [0, 3, 6, 8, 10],
          narration: 'Dee está en una SRL arriba de la cabeza. Muévela lejos del punto que queda abajo del anclaje y observa el péndulo, y la caída extra.',
          sb: { visual: 'Anclaje arriba, línea de la SRL hasta el trabajador; un deslizador mueve al trabajador en horizontal; al soltar se reproduce un arco de péndulo contra una columna.',
                build: 'Deslizador de Storyline (0–10 pies) ligado a la variable Offset; trayectoria de movimiento escogida según el rango de Offset (4 trayectorias). Texto de caída extra = R − √(R² − d²). Estado de choque con la columna cuando Offset ≥ 6.' } },

        { type: 'video', media: 'vid_m5_swing', caption: 'Una caída en péndulo en cámara lenta (video en inglés).',
          watchFor: 'Fíjate qué tanto se mueve el trabajador hacia un lado y contra qué habría pegado.',
          narration: 'Mira una caída en péndulo en cámara lenta. Fíjate qué tanto se mueve el trabajador hacia un lado.' },

        { type: 'accordion', items: [
          { title: 'Mantén el anclaje arriba', body: 'Lo mejor es a plomo sobre el trabajo. Mueve el anclaje (carro de viga, segunda abrazadera) conforme se mueve el trabajo, en vez de estirar la línea.' },
          { title: 'Conoce tu zona de trabajo', body: 'La mayoría de los manuales de SRL limitan qué tanto puedes trabajar hacia un lado. Revisa el manual y marca la zona si hace falta.' },
          { title: 'Suma la caída extra a tu espacio libre', body: 'El péndulo le agrega altura a la caída. Si el espacio libre estaba justo en línea recta, en ángulo no alcanza.' },
          { title: 'Despeja la trayectoria del péndulo', body: 'Columnas, material apilado, una plataforma elevadora. Si le pegarías en el péndulo, muévelo o mueve el anclaje.' }
        ],
          narration: 'Cuatro formas de corregir una caída en péndulo. Mantén el anclaje arriba. Conoce tu zona de trabajo. Suma la caída extra a tu espacio libre. Y despeja la trayectoria del péndulo.' },

        { type: 'reflect', id: 'm5-gut',
          prompt: 'Pregúntate: en tu cuadrilla, ¿quién decide dónde se amarra la gente? ¿Es una decisión o una costumbre?',
          placeholder: 'Una línea. Solo tú lo ves.',
          narration: 'Pregúntate. En tu cuadrilla, ¿quién decide dónde se amarra la gente? ¿Es una decisión, o una costumbre?' },

        { type: 'callout', variant: 'monday', title: 'Para el lunes: tres preguntas antes de que alguien se enganche',
          body: ['<b>¿Para cuánto está certificado?</b> 5,000 libras por persona, o el diseño de una persona calificada.', '<b>¿Dónde está?</b> Arriba de la cabeza le gana a la altura del anillo D. A los pies quiere decir equipo especial.', '<b>¿A qué distancia está lo que hay abajo?</b> Haz la suma. Trae la tarjeta en la cartera.'],
          narration: 'Para el lunes. Tres preguntas antes de que alguien se enganche. ¿Para cuánto está certificado? ¿Dónde está? ¿Y a qué distancia está lo que hay abajo? Haz la suma. Trae la tarjeta en la cartera.' },

        { type: 'download', title: 'Tarjeta de bolsillo de distancia libre de caída', desc: 'Tarjetas recortables para la cartera: la fórmula, el ejemplo resuelto de Dee, una tabla rápida para eslingas de 6 pies y las reglas de SRL y caída en péndulo.',
          file: 'jobaids/pocket-clearance-card.html', pdf: 'jobaids/pdf/pocket-clearance-card.pdf',
          narration: 'Descarga tu tarjeta de bolsillo de distancia libre de caída.' }
      ]
    }
  ],

  kc: {
    title: 'Repaso de conocimientos del módulo 5',
    questions: [
      { id: 'm5-kc1', question: 'Nadie diseñó el anclaje. ¿Cuánto tiene que aguantar por cada trabajador conectado?',
        options: [
          { text: '1,800 libras', correct: false, fb: '1,800 libras es la fuerza máxima permitida sobre el cuerpo del trabajador, no la resistencia del anclaje.' },
          { text: '3,600 libras', correct: false, fb: '3,600 libras es la prueba de carga de los ganchos de seguridad y los anillos D.' },
          { text: '5,000 libras', correct: true, fb: 'Correcto: 5,000 libras por trabajador, o el diseño de una persona calificada con un factor de seguridad de 2.' },
          { text: 'El doble del peso del trabajador', correct: false, fb: '"El doble" es para las cubiertas de huecos. Los anclajes son de 5,000 libras o diseñados.' }
        ],
        explain: 'Los anclajes aguantan 5,000 libras por trabajador conectado, o los diseña una persona calificada con un factor de seguridad de por lo menos 2.',
        cite: '1926.502(d)(15)' },
      { id: 'm5-kc2', question: 'Eslinga con amortiguador de 6 pies en una abrazadera de viga a la altura del anillo D (5 pies). Con DD 3.5, HS 1, H 5 y un margen de 2 pies, ¿cuánto espacio libre se necesita abajo de la losa?',
        options: [
          { text: '10.5 pies', correct: false, fb: '10.5 pies es la respuesta para un anclaje a 7 pies, arriba de la cabeza.' },
          { text: '12.5 pies', correct: true, fb: '6 + 3.5 + 1 + 5 − 5 = 10.5 pies hasta las botas, más 2 pies de margen = 12.5 pies.' },
          { text: '17.5 pies', correct: false, fb: '17.5 pies es para un anclaje a la altura de los pies.' },
          { text: '6 pies', correct: false, fb: '6 pies es el límite de caída libre, no el espacio libre.' }
        ],
        explain: 'Espacio libre requerido = L + DD + HS + H − A + SM = 6 + 3.5 + 1 + 5 − 5 + 2 = 12.5 pies.',
        cite: '1926.502(d)(16)' },
      { id: 'm5-kc3', question: 'Ray engancha su eslinga al cable superior del barandal perimetral. ¿Qué le dices?',
        options: [
          { text: 'Está bien si el cable está tensado y con banderines', correct: false, fb: 'La tensión y los banderines lo hacen un buen barandal. Sigue sin ser un anclaje.' },
          { text: 'Desengánchate. Un barandal nunca es anclaje para detención de caídas. Vamos a conseguirte uno de verdad.', correct: true, fb: 'Correcto. Luego dale la opción que funciona: abrazadera de viga arriba o una cuerda guía desde dentro del barandal.' },
          { text: 'Está bien para una tarea corta de menos de 10 minutos', correct: false, fb: 'Lo que dura la tarea no cambia la carga que una caída le pone al barandal.' }
        ],
        explain: 'Los sistemas personales de detención de caídas no se deben conectar a sistemas de barandal.',
        cite: '1926.502(d)(23)' },
      { id: 'm5-kc4', question: 'Dee está en una SRL arriba de la cabeza pero trabaja 10 pies hacia un lado, junto a una columna. ¿Cuál es la mejor solución?',
        options: [
          { text: 'Mover el anclaje para que quede otra vez sobre el trabajo', correct: true, fb: 'Correcto. Derecho hacia abajo es la caída corta. Mueve el anclaje con el trabajo.' },
          { text: 'Cambiar a una eslinga de 6 pies en el mismo anclaje', correct: false, fb: 'Sigue habiendo péndulo, y ahora con más caída libre y más espacio libre.' },
          { text: 'Decirle que mantenga la línea tensa', correct: false, fb: 'La SRL ya mantiene la línea tensa. El problema es el ángulo.' }
        ],
        explain: 'Trabajar hacia un lado del anclaje crea una caída en péndulo: caída extra y peligro de golpe.',
        cite: 'ANSI/ASSP Z359.14; manufacturer instructions' }
    ]
  }
});
