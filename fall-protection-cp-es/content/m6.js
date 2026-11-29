/* ==========================================================================
   Module 6 — Inspection: trust nothing you haven't checked (40 min)
   Build: Storyline (inspection call drag-drop, log review, crew talk) + Rise.
   ========================================================================== */
COURSE.addModule({
  id: 'm6', num: 6, title: 'Inspección: no confíes en nada que no hayas revisado', minutes: 40,
  build: 'Storyline + Rise',
  tagline: 'Si no lo revisaste, no lo sabes.',
  hero: 'img_m6_hero',
  objectives: [
    'Hacer la inspección antes de cada uso de arneses, eslingas, SRL, conectores y anclajes.',
    'Saber cuándo le toca la inspección periódica a la persona competente y cómo se documenta según Z359.2.',
    'Retirar de servicio cualquier equipo que haya detenido una caída o tenga defectos, y saber quién puede regresarlo al servicio.'
  ],
  citations: ['1926.502(d)(19)', '1926.502(d)(21)', 'ANSI/ASSP Z359.2', 'ANSI/ASSP Z359.11', 'ANSI/ASSP Z359.14', 'Manufacturer instructions'],
  jobAids: [{
    title: 'Lista de inspección antes de cada uso + registro periódico', file: 'jobaids/pre-use-inspection-checklist.html', pdf: 'jobaids/pdf/pre-use-inspection-checklist.pdf',
    desc: 'Página 1: la revisión de 60 segundos antes de cada uso, con criterios para retirar. Página 2: el registro de inspección periódica de la persona competente.'
  }],

  lessons: [
    /* ------------------------------------------------------------------ */
    {
      id: 'm6-l1', title: 'Un arnés agarrado del gancho', minutes: 6,
      blocks: [
        { type: 'hero', kicker: 'Módulo 6 · Inspección', title: 'No confíes en nada que no hayas revisado',
          text: 'Todos los arneses de la caja de herramientas se ven bien a seis pies de distancia. Ese es el problema.',
          media: 'img_m6_hero',
          narration: 'Todos los arneses de la caja de herramientas se ven bien a seis pies de distancia. Ese es el problema.',
          sb: { visual: 'Foto en primer plano de un arnés en inspección, unas manos doblando la cinta.', search: 'fall protection harness inspection', build: 'Bloque de banner de Rise.' } },

        { type: 'dialogue', title: '6:25 a. m. — la caja de herramientas', lines: [
          { speaker: 'dee', text: 'El mío está en la lavada. ¿Puedo agarrar uno de estos?' },
          { speaker: 'ray', text: 'Llévate el azul. Lo revisé la semana pasada. Está bien.' },
          { speaker: 'dee', text: 'Va.' }
        ],
          narration: 'Seis veinticinco, en la caja de herramientas. Dee necesita un arnés. Ray le dice que se lleve el azul, que él lo revisó la semana pasada.',
          sb: { visual: 'Caja de herramientas con tres arneses colgados en ganchos; Dee estirando la mano; Ray con un café.', search: 'construction gang box tools', build: 'Diapositiva de diálogo en Storyline, 3 estados de globo.' } },

        { type: 'mcq', id: 'm6-decide-gangbox',
          question: 'Dee está por ponerse el arnés azul. ¿Qué debe pasar primero?',
          options: [
            { text: 'Nada. Ray lo revisó la semana pasada.', correct: false,
              fb: 'La semana pasada no es esta mañana. A un arnés le puede pasar algo en un día: lo arrastraron sobre varilla, lo dejaron sobre un escape caliente, lo usó alguien que se cayó y no dijo nada.' },
            { text: 'Dee lo inspecciona ella misma antes de ponérselo.', correct: true,
              fb: 'Correcto. La inspección antes de cada uso es en cada uso, y la hace quien lo va a llevar puesto. Tu trabajo es asegurarte de que ella sepa cómo hacerla y que de verdad la haga.' },
            { text: 'Tú lo inspeccionas por ella, ya que eres la persona competente.', correct: false,
              fb: 'Buena intención, pero así aprende a esperarte. Ella inspecciona; tú revisas al azar y la orientas.' }
          ],
          explain: 'Los sistemas personales de detención de caídas se inspeccionan antes de cada uso, y los componentes defectuosos se retiran de servicio.',
          cite: '1926.502(d)(21)',
          narration: 'Dee está por ponerse el arnés azul. ¿Qué debe pasar primero?' },

        { type: 'text', heading: 'Dos tipos de inspección. Las dos son tuyas.',
          body: ['<b>Antes de cada uso:</b> cada trabajador, cada vez, antes de ponérselo. Como un minuto.',
                 '<b>Periódica:</b> tú, la persona competente, por lo menos una vez al año y por escrito. Más seguido si el fabricante o la obra lo piden.',
                 'Tú no haces cada revisión antes de cada uso. Te aseguras de que de verdad se haga.'],
          narration: 'Hay dos tipos de inspección, y las dos son tuyas. Antes de cada uso: cada trabajador, cada vez, como un minuto. Periódica: tú, la persona competente, por lo menos una vez al año y por escrito. Tú no haces cada revisión antes de cada uso. Te aseguras de que de verdad se haga.' },

        { type: 'callout', variant: 'field-check', title: 'Revisión en campo',
          body: '¿Cuándo fue la última vez que viste a alguien de tu cuadrilla doblar de verdad la cinta y revisarla antes de ponerse el equipo? No echarle un ojo. Revisarla.',
          input: true,
          narration: 'Revisión en campo. ¿Cuándo fue la última vez que viste a alguien de tu cuadrilla doblar de verdad la cinta y revisarla antes de ponerse el equipo?' }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'm6-l2', title: 'La revisión de 60 segundos antes de cada uso', minutes: 10,
      blocks: [
        { type: 'process', title: 'De arriba abajo, cada vez', steps: [
          { title: '1. Etiqueta y marbete', body: 'Etiqueta legible: fabricante, fecha, norma, número de serie. Marbete de inspección vigente. Sin etiqueta no hay prueba. Se retira.' },
          { title: '2. La cinta, pulgada por pulgada', body: 'Dóblala en U para abrir los cortes escondidos. Busca cortes, quemaduras, deshilachado, manchas químicas, partes tiesas o descoloridas.' },
          { title: '3. Costuras', body: 'Hilos jalados, cortados o rotos. Muchos arneses usan hilo de otro color para que el daño se note.' },
          { title: '4. Herrajes', body: 'Anillos D, hebillas, ajustadores: grietas, dobleces, filos, picaduras, óxido. Las hebillas deben cerrar limpio.' },
          { title: '5. Indicadores de impacto', body: 'En el arnés, la eslinga o el gancho de la SRL. Si muestra que recibió carga, queda fuera hasta que decida una persona competente.' },
          { title: '6. Eslinga o SRL', body: 'Funda del amortiguador entera, sin desplegar. SRL: carcasa entera, la línea se recoge completa y un jalón fuerte la bloquea.' },
          { title: '7. Conectores', body: 'Los seguros cierran y traban solos. Sin dobleces, rebabas ni cinta adhesiva sobre el seguro.' },
          { title: '8. El anclaje', body: 'Sigue donde debe estar, con marbete o diseñado por ingeniero, sin daño, sin moverlo desde ayer.' }
        ],
          narration: 'La revisión de sesenta segundos, de arriba abajo. Etiqueta y marbete. La cinta, pulgada por pulgada, doblada en U. Costuras. Herrajes. Indicadores de impacto. La eslinga o la SRL. Conectores. Y el anclaje mismo.',
          sb: { visual: 'Cada paso combina un ícono o ilustración en primer plano con la revisión; barra de progreso 1–8.', search: 'harness inspection close up webbing', build: 'Bloque Process de Rise (8 pasos).' } },

        { type: 'image', media: 'img_harness', size: 'wide', caption: 'Dobla la cinta en U. Los cortes y las quemaduras se esconden en la parte de adentro de la curva.' },

        { type: 'video', media: 'vid_m6', caption: 'Una inspección completa de arnés y eslinga, de principio a fin (video en inglés).',
          watchFor: 'Fíjate en las manos: doblan cada pulgada de la cinta, no solo la miran.',
          narration: 'Aquí tienes una inspección completa, de principio a fin. Fíjate en las manos. Doblan cada pulgada de la cinta.' },

        { type: 'sort', id: 'm6-inspection-call', title: 'Tú decides',
          prompt: 'Doce piezas de la caja de herramientas de Riverside. Decide cada una: sigue en servicio, se retira o se consulta a una persona calificada.',
          buckets: [
            { id: 'in', label: 'En servicio', hint: 'Pasa la revisión antes del uso' },
            { id: 'out', label: 'Retirar de servicio', hint: 'Etiquétalo, retíralo' },
            { id: 'qp', label: 'Consultar a una persona calificada', hint: 'Duda de diseño o compatibilidad' }
          ],
          items: [
            { text: 'Arnés: costuras firmes, etiqueta legible, marbete periódico de hace 4 meses', art: 'assets/art/equip-good-harness.svg', bucket: 'in',
              fb: 'En servicio. Etiqueta limpia, costuras enteras, marbete vigente. Así se ve un equipo bueno.' },
            { text: 'Arnés: una muesca en la orilla de una correa del hombro, con fibras salidas', art: 'assets/art/equip-cut-webbing.svg', bucket: 'out',
              fb: 'Retirar. Cualquier corte en cinta que carga peso lo saca de servicio. Una muesca en la orilla es donde empiezan las rasgaduras.' },
            { text: 'Arnés: cinta descolorida, pálida y como gis; el tramo bajo el pasador sigue naranja brillante', art: 'assets/art/equip-uv-faded.svg', bucket: 'out',
              fb: 'Retirar. Esa diferencia de color es daño por sol que se ve. Los rayos UV debilitan las fibras mucho antes de que se vean rotas.' },
            { text: 'Arnés: manchas negras derretidas cerca del anillo D de la espalda', art: 'assets/art/equip-burned-webbing.svg', bucket: 'out',
              fb: 'Retirar. Las chispas de soldadura derriten el nylon y el poliéster. Una mancha dura y vidriosa es un punto débil.' },
            { text: 'Eslinga: funda del amortiguador entera, etiqueta legible, los dos ganchos traban', art: 'assets/art/equip-good-lanyard.svg', bucket: 'in',
              fb: 'En servicio. Amortiguador sellado, etiqueta legible, los seguros traban solos.' },
            { text: 'Eslinga: funda del amortiguador rota, costura de desgarre desprendida', art: 'assets/art/equip-deployed-absorber.svg', bucket: 'out',
              fb: 'Retirar. Esa eslinga detuvo una caída. Su amortiguador ya se gastó. <cite>1926.502(d)(19)</cite>' },
            { text: 'Eslinga: con un nudo para acortarla', art: 'assets/art/equip-knot-lanyard.svg', bucket: 'out',
              fb: 'Retirar e inspeccionar. Un nudo puede bajar la resistencia hasta la mitad y pudo haber dañado la cinta. Consigue una eslinga del largo correcto.' },
            { text: 'Gancho de seguridad: seguro doblado hacia afuera, no cierra solo', art: 'assets/art/equip-bent-gate.svg', bucket: 'out',
              fb: 'Retirar. Un seguro que no cierra y traba se puede zafar del anillo D.' },
            { text: 'SRL: indicador de impacto intacto, la línea se recoge completa, bloquea con un jalón fuerte, marbete vigente', art: 'assets/art/equip-good-srl.svg', bucket: 'in',
              fb: 'En servicio. La prueba del jalón fuerte es la que casi todos se saltan. Tú no.' },
            { text: 'SRL: jalas la línea con fuerza y sigue soltando cable', art: 'assets/art/equip-srl-no-lock.svg', bucket: 'out',
              fb: 'Retirar. Si no bloquea con tu jalón, no va a bloquear en una caída. Las SRL regresan al fabricante o a un centro de servicio autorizado, no al banco del taller.' },
            { text: 'SRL de borde de avance de una marca en el arnés de otra marca, unidos con un tercer mosquetón', art: 'assets/art/equip-mixed-brands.svg', bucket: 'qp',
              fb: 'Consultar a una persona calificada. Mezclar marcas puede estar bien, pero una SRL de borde de avance tiene reglas sobre cómo se conecta. Revisa el manual o pide que una persona calificada apruebe la combinación.' },
            { text: 'Línea de vida horizontal que la cuadrilla tendió entre dos columnas, con un nudo en un extremo', art: 'assets/art/equip-hll-kit.svg', bucket: 'qp',
              fb: 'Consultar a una persona calificada, y nadie se engancha hasta entonces. Las líneas de vida horizontales se diseñan, instalan y usan bajo la supervisión de una persona calificada, con un factor de seguridad de 2. <cite>1926.502(d)(8)</cite>' }
          ],
          narration: 'Tú decides. Doce piezas de la caja de herramientas de Riverside. Sigue en servicio, se retira o se consulta a una persona calificada.',
          sb: { visual: 'Ilustraciones de equipo con acercamientos; tres contenedores: verde / etiqueta roja / azul persona calificada.', search: 'damaged harness webbing',
                build: 'Arrastrar y soltar en Storyline, 12 elementos, 3 zonas de destino, "Enviar" por elemento con capas de retroalimentación por elemento. Registrar m6_callScore. Se recomienda cambiar luego a fotos si hay fotos reales del equipo.' } }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'm6-l3', title: 'La inspección periódica y el papeleo', minutes: 8,
      blocks: [
        { type: 'table', title: 'Quién inspecciona qué, y cuándo',
          headers: ['Inspección', 'Quién', 'Cuándo', '¿Por escrito?'],
          rows: [
            ['Antes de cada uso', 'El trabajador que lo usa', 'Antes de cada uso', 'No se exige formato. Haz que sea algo que se vea suceder.'],
            ['Periódica', 'Una persona competente (no el usuario)', 'Por lo menos una vez al año; más seguido si el fabricante o las condiciones de la obra lo piden', 'Sí: fecha, equipo e identificación, resultado, inspector'],
            ['Después de una caída o impacto', 'Persona competente', 'Fuera de servicio de inmediato', 'Sí: retiro, decisión y destrucción o devolución'],
            ['Servicio de la SRL', 'Fabricante o centro de servicio autorizado', 'Según el manual, y después de detener cualquier caída', 'Registro o marbete de servicio']
          ],
          note: 'Z359.2 fija el intervalo periódico en no más de un año. Las obras duras (soldadura, concreto, químicos, sol) merecen intervalos más cortos.',
          narration: 'Quién inspecciona, y cuándo. Antes de cada uso: el trabajador, cada vez. Periódica: una persona competente, por lo menos una vez al año, por escrito. Después de una caída: fuera de servicio de inmediato. Servicio de la SRL: de regreso al fabricante, según el manual.' },

        { type: 'accordion', items: [
          { title: 'Vida útil: ¿quién decide?', body: 'El fabricante. Algunos arneses tienen una vida útil fija; otros dicen "hasta que no pase la inspección". Lee la etiqueta y el manual, y anota la fecha en tu registro.' },
          { title: 'Qué lleva una buena anotación en el registro', body: 'Fecha, tipo de equipo, número de serie o identificación, fecha de fabricación, resultado (pasa / retirado), qué encontraste y la firma de una persona competente.' },
          { title: 'Por qué importa el papel', body: 'Después de un incidente, el registro es lo primero que todos piden. "Sí lo revisamos" sin registro vale lo mismo que "no lo revisamos".' },
          { title: 'Obras calientes, mojadas y sucias', body: 'Soldadura, concreto, solventes, trabajo en techos en verano: inspecciona más seguido. Anota por qué, para que la siguiente persona competente lo sepa.' }
        ],
          narration: 'Algunas cosas en las que la gente se tropieza. La vida útil la decide el fabricante. Una buena anotación lleva fecha, equipo, número de serie, resultado y la firma de una persona competente. Y después de un incidente, el registro es lo primero que todos piden.' },

        { type: 'checkreview', id: 'm6-log-review', title: 'Encuentra lo que se le pasó al último inspector',
          intro: 'Este es el registro de inspección periódica de Riverside del lunes. Cuatro anotaciones tienen un problema. Toca cada fila que no firmarías.',
          columns: ['Fecha', 'Equipo / ID', 'Fecha de fab.', 'Inspeccionó', 'Resultado', 'Notas'],
          rows: [
            { cells: ['11/02/2026', 'Arnés H-07', '04/2022', 'Tasha (PC)', 'Pasa', 'Etiqueta legible, costuras bien'] },
            { cells: ['11/02/2026', 'Arnés H-11', '02/2015', 'Tasha (PC)', 'Pasa', 'Vida útil del fabricante: 10 años'],
              error: { text: 'Fabricado en 2015 con 10 años de vida útil. Venció en 2025. Retíralo, se vea como se vea.', cite: 'Manufacturer instructions; ANSI/ASSP Z359.2' } },
            { cells: ['', 'SRL S-02', '06/2023', 'Tasha (PC)', 'Pasa', 'Se recoge suave, bloquea'],
              error: { text: 'Sin fecha. Una inspección sin fecha no puede probar que se hizo, ni cuándo toca la siguiente.', cite: 'ANSI/ASSP Z359.2' } },
            { cells: ['11/02/2026', 'Eslinga L-14', '01/2024', 'Dee (aprendiz)', 'Pasa', '—'],
              error: { text: 'Las inspecciones periódicas son trabajo de una persona competente. Dee puede inspeccionar su propio equipo antes de usarlo, no firmar el registro periódico.', cite: 'ANSI/ASSP Z359.2' } },
            { cells: ['11/02/2026', 'SRL S-05', '03/2024', 'Tasha (PC)', 'Pasa', 'Indicador de impacto en rojo; todavía se recoge'],
              error: { text: 'Un indicador de impacto activado significa que detuvo una caída. Fuera de servicio y de regreso al fabricante, aunque todavía se recoja.', cite: '1926.502(d)(19)' } },
            { cells: ['11/02/2026', 'Abrazadera de viga BC-3', '09/2023', 'Tasha (PC)', 'Pasa', 'Las mordazas asientan completo, marbete vigente'] },
            { cells: ['11/02/2026', 'Arnés H-02', '07/2021', 'Tasha (PC)', 'Retirado', 'Corte en la correa del hombro izquierdo; etiquetado y destruido'] },
            { cells: ['11/02/2026', 'Eslinga L-09', '05/2023', 'Tasha (PC)', 'Pasa', 'Amortiguador sellado, ganchos traban'] }
          ],
          findCount: 4,
          narration: 'Este es el registro de inspección periódica de Riverside del lunes. Cuatro anotaciones tienen un problema. Toca cada fila que no firmarías.',
          sb: { visual: 'Tabla estilo tabla con clip; las filas marcadas llevan una marca roja en el margen.', build: 'Storyline: cada fila es un botón con estado Seleccionado; Enviar compara con las 4 filas con error (variables V/F Row2, Row3, Row4, Row5). La capa de retroalimentación lista cada error con su razón. Alternativa en Rise: gráfico etiquetado sobre una imagen del registro.' } },

        { type: 'callout', variant: 'receipt', cite: '1926.502(d)(21)',
          body: 'Inspecciona antes de cada uso por desgaste, daño y otro deterioro; retira de servicio los componentes defectuosos. La inspección periódica y por escrito de una persona competente viene de ANSI/ASSP Z359.2 y del fabricante.',
          narration: 'El comprobante. OSHA dice que inspecciones antes de cada uso y retires cualquier cosa defectuosa. La inspección anual por escrito de una persona competente viene de Z359.2 y del fabricante.' }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'm6-l4', title: 'Retirado es retirado', minutes: 6,
      blocks: [
        { type: 'text', heading: 'Una etiqueta en un gancho no es fuera de servicio',
          body: 'Si un arnés malo regresa a la caja de herramientas con una etiqueta, alguien se lo va a poner a las 6:30 de una mañana oscura. Fuera de servicio significa fuera del alcance.',
          narration: 'Una etiqueta en un gancho no es fuera de servicio. Si un arnés malo regresa a la caja de herramientas con una etiqueta, alguien se lo va a poner a las seis y media de una mañana oscura. Fuera de servicio significa fuera del alcance.' },

        { type: 'mcq', id: 'm6-arrested',
          question: 'Ayer la eslinga de Dee la detuvo cuando se resbaló del patín de una viga. Ella está bien. La eslinga también se ve bien. ¿Y ahora qué?',
          options: [
            { text: 'De vuelta al servicio. Hizo su trabajo y pasa una revisión visual.', correct: false,
              fb: 'Una eslinga que detuvo una caída ya se gastó, aunque se vea bien. El amortiguador hizo su único trabajo.' },
            { text: 'Fuera de servicio hasta que una persona competente decida que no tiene daño y sirve para volver a usarse, y la mayoría de los fabricantes dicen que se destruya.', correct: true,
              fb: 'Correcto. Todo lo que detuvo una caída queda fuera hasta que decida una persona competente, y normalmente el fabricante ya decidió por ti: destrúyelo.' },
            { text: 'Seguir usándola, pero solo para trabajo de posicionamiento.', correct: false,
              fb: 'Pasar equipo dañado a un trabajo "más ligero" es como termina otra vez en detención de caídas.' }
          ],
          explain: 'Los componentes que recibieron una carga de impacto se retiran de servicio de inmediato y no se vuelven a usar hasta que una persona competente determine que no tienen daño y son aptos para volver a usarse.',
          cite: '1926.502(d)(19)',
          narration: 'Ayer la eslinga de Dee la detuvo. Ella está bien. La eslinga también se ve bien. ¿Y ahora qué?' },

        { type: 'checklist', id: 'm6-tagout', title: 'La rutina para retirar de servicio',
          items: [
            'Quítaselo al trabajador y sácalo de la caja de herramientas, hoy.',
            'Etiquétalo: NO USAR, la fecha, qué tiene, tu nombre.',
            'Guárdalo bajo llave o en el contenedor rojo, lejos del equipo bueno.',
            'Anótalo en el registro.',
            'Consíguele un reemplazo al trabajador en el mismo turno, para que nadie caiga en la tentación.',
            'Destrúyelo (corta la cinta) o regrésalo al fabricante, según el manual.',
            'Cuéntale a la cuadrilla qué encontraste. Esa es la lección que se queda.'
          ],
          narration: 'La rutina para retirar de servicio. Quítaselo al trabajador. Etiquétalo. Guárdalo bajo llave. Anótalo. Reemplázalo en el mismo turno. Destrúyelo o regrésalo. Y cuéntale a la cuadrilla qué encontraste.' },

        { type: 'cards', title: 'Mito o verdad de campo: inspección', mode: 'myth', cards: [
          { front: '"Detuvo una caída, pero se ve bien, así que está bien."', back: 'Mito. El equipo que recibió un impacto queda fuera hasta que decida una persona competente. La mayoría de los fabricantes dicen que se destruya.', verdict: 'myth', cite: '1926.502(d)(19)' },
          { front: '"Tiene la calcomanía de inspección vigente, así que me puedo saltar la revisión antes de usarlo."', back: 'Mito. La calcomanía es la revisión anual. La de antes de cada uso es cada vez.', verdict: 'myth', cite: '1926.502(d)(21)' },
          { front: '"Todos los arneses vencen a los cinco años."', back: 'Mito. El fabricante fija la vida útil. Algunos dan un número fijo; muchos dicen hasta que no pase la inspección. Lee la etiqueta.', verdict: 'myth' },
          { front: '"Guarda los arneses en una bolsa en la caja de herramientas, no en la caja de la camioneta."', back: 'Verdad de campo. El sol, el calor, el combustible y el ácido de batería acaban con la cinta sin que se note.', verdict: 'truth' },
          { front: '"Las SRL se pueden abrir y arreglar en el taller."', back: 'Mito. La reparación de una SRL le toca al fabricante o a un centro de servicio autorizado.', verdict: 'myth', cite: 'Manufacturer instructions' }
        ],
          narration: 'Mito o verdad de campo. Voltea cada tarjeta.',
          sb: { build: 'Cuadrícula de tarjetas (Flashcard Grid) de Rise.' } }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'm6-l5', title: 'Plática con la cuadrilla: el arnés de la suerte de Ray', minutes: 10,
      blocks: [
        { type: 'text', heading: 'Lo difícil no es darte cuenta',
          body: 'Vas a ver el arnés malo en dos segundos. Lo difícil son los dos minutos que siguen, cuando lo trae puesto un capataz con 28 años de oficio frente a su cuadrilla.',
          narration: 'Lo difícil no es darte cuenta de un arnés malo. Eso lo haces en dos segundos. Lo difícil son los dos minutos que siguen, cuando lo trae puesto un capataz con veintiocho años de oficio frente a su cuadrilla.' },

        { type: 'scenario', id: 'm6-lucky-harness', title: '"Ese arnés está bien. Es mi arnés de la suerte."',
          intro: 'Tres rondas. Tus palabras deciden cómo le cae.',
          start: 'n1',
          nodes: {
            n1: { speaker: 'ray',
              text: '6:32 a. m. Ray saca su arnés de la camioneta. La cinta está rosada de tanto sol, tiene una mancha derretida cerca del anillo D de la espalda y la etiqueta es una mancha gris. Empiezas a decir algo. "Ese arnés está bien. Es mi arnés de la suerte."',
              choices: [
                { text: '"La suerte está bien. Vamos a revisarlo juntos antes de subir."', next: 'n2', tone: 'good',
                  fb: 'Pedir que lo revisen juntos mantiene el tema en el equipo, no en Ray.' },
                { text: '"Ese está fuera de servicio. Quítatelo. Ya."', next: 'n2b', tone: 'ok',
                  fb: 'Decisión correcta, frente a toda la reunión de arranque. Fíjate en lo que eso le hace a Ray.' },
                { text: 'No dices nada. Tiene 28 años en esto.', next: 'endSilent', tone: 'bad',
                  fb: 'Sus años no inspeccionan su arnés.' }
              ] },
            n2b: { speaker: 'ray',
              text: 'Ray, tan fuerte que lo oye la cuadrilla: "¿Y quién te hizo la policía de los arneses?"',
              choices: [
                { text: '"Marco, por escrito. Prefiero hacer esto contigo que en tu contra. Vamos a revisarlo juntos."', next: 'n2', tone: 'good',
                  fb: 'Te recuperaste. Dijiste cuál es tu autoridad sin esconderte detrás de ella.' },
                { text: '"Soy la persona competente. Eso es."', next: 'endCold', tone: 'ok',
                  fb: 'Es cierto, y termina la conversación en vez de ganarla.' }
              ] },
            n2: { speaker: 'ray',
              text: 'Ray lo levanta. "¿Ves? La cinta está bien. La etiqueta es puro papel." Encuentras la mancha derretida: vidriosa y dura. La etiqueta no tiene fecha, norma ni número de serie legibles.',
              choices: [
                { text: '"Sin etiqueta no puedo probar para qué está clasificado ni cuántos años tiene. Y eso es una quemadura de soldadura. Hay uno nuevo de tu talla en el tráiler. Cámbialo ahora, yo etiqueto este y subes en cinco."', next: 'n3', tone: 'good',
                  fb: 'Hechos, una solución y un costo de cinco minutos. Difícil discutir con eso.', cite: '1926.502(d)(21)' },
                { text: '"OSHA te puede multar por usar eso."', next: 'n3b', tone: 'bad',
                  fb: 'Tú no pones multas, y Ray lo sabe. Las amenazas lo convierten en un pleito.' },
                { text: '"Está bien, pero consigue uno nuevo para el viernes."', next: 'endFriday', tone: 'bad',
                  fb: 'Ponerle fecha límite a un defecto es darle permiso de seguir usándolo.' }
              ] },
            n3b: { speaker: 'ray',
              text: 'Ray se ríe. "Pues ponme la multa." La reunión se deshace y él se va hacia el elevador de obra.',
              choices: [
                { text: 'Lo alcanzas en el elevador: "Olvida la multa. Quemadura de soldadura, sin etiqueta. Hay uno nuevo en el tráiler. Cámbialo y yo etiqueto este."', next: 'n3', tone: 'good',
                  fb: 'Te recuperaste: dejaste la amenaza y le diste los hechos y la solución.' },
                { text: 'Lo dejas pasar por hoy.', next: 'endSilent', tone: 'bad',
                  fb: 'Hoy es el día en que lo trae puesto.' }
              ] },
            n3: { speaker: 'ray',
              text: 'Ray se queda callado. "Me lo compró mi hijo cuando me hicieron capataz. Doce años." Dee está mirando desde la caja de herramientas.',
              choices: [
                { text: '"Entonces guárdalo. Cuélgalo en tu camioneta, no en ti. Dee va a usar lo que tú uses."', next: 'endGood', tone: 'good',
                  fb: 'Respetaste lo que significa para él y aun así lo sacaste de servicio.' },
                { text: 'Cortas las correas ahí mismo para que no pueda regresar.', next: 'endCut', tone: 'ok',
                  fb: 'Ya no puede regresar. Puede que la confianza de Ray tampoco.' },
                { text: '"Úsalo hasta que llegue el nuevo a la hora de la comida."', next: 'endLunch', tone: 'bad',
                  fb: 'Cuatro horas con un arnés defectuoso, con tu permiso.' }
              ] },
            endGood: { end: true, outcome: 'good', title: 'Lo cambió, y Ray te sigue hablando',
              text: 'Ray lo cambia. A la mañana siguiente, Dee te pide que revises su arnés antes de la reunión de arranque. Así se mueve la cultura, y te costó cinco minutos.',
              cite: '1926.502(d)(21)' },
            endCut: { end: true, outcome: 'ok', title: 'Buen resultado, forma muy cara',
              text: 'El arnés ya no está y la cuadrilla está más segura. Ray trabaja el día con el nuevo y no te dirige la palabra. Destruir equipo malo es lo correcto; hacerlo como espectáculo te cuesta la siguiente conversación.' },
            endCold: { end: true, outcome: 'ok', title: 'Ganaste la ronda',
              text: 'Lo cambia, enojado. Tenías razón. La próxima vez que Ray vea un problema, a lo mejor no te lo dice.' },
            endFriday: { end: true, outcome: 'bad', title: 'Aprobaste equipo defectuoso',
              text: 'Cuatro días más con un arnés quemado y sin etiqueta. Si se cae el miércoles, el registro muestra que la persona competente sabía. Los componentes defectuosos se retiran de servicio. No el viernes.',
              cite: '1926.502(d)(21)' },
            endLunch: { end: true, outcome: 'bad', title: 'Cuatro horas porque tú lo dijiste',
              text: 'No pasó nada esta mañana. Pero Dee vio que lo permitiste, y eso es lo que va a copiar.',
              cite: '1926.502(d)(21)' },
            endSilent: { end: true, outcome: 'bad', title: 'No pasó nada. Hoy.',
              text: 'Dee se fijó en el arnés y se fijó en que no dijiste nada. El mes que entra va a traer uno igualito.' }
          },
          narration: 'Tres rondas con Ray. Tus palabras deciden cómo le cae.',
          sb: { visual: 'Personajes fotográficos de Ray y Tasha junto a la camioneta; acercamiento del arnés en el nodo n2.', search: 'construction foreman pickup truck morning',
                build: 'Simulación de diálogo en Storyline: una diapositiva por nodo, opciones como botones; el tono controla el estado de expresión de Ray (tranquilo/molesto/callado). Variable m6_rayRapport +1 bueno, −1 malo, mostrada como medidor. Termina en diapositivas de resultado con Repetir.' } },

        { type: 'reflect', id: 'm6-gut',
          prompt: 'Pregúntate: ¿a quién de tu cuadrilla te costaría decirle algo sobre su equipo? ¿Por qué?',
          placeholder: 'Una línea. Solo tú lo ves.',
          narration: 'Pregúntate. ¿A quién de tu cuadrilla te costaría decirle algo sobre su equipo? ¿Por qué?' },

        { type: 'callout', variant: 'monday', title: 'Para el lunes: observa una revisión antes del uso',
          body: ['En la primera reunión de arranque, pídele a alguien que inspeccione su arnés en voz alta mientras la cuadrilla mira. Luego haz la tuya.', 'Retira todo lo que no pase. Reemplázalo en el mismo turno.', 'Revisa las fechas en tu registro periódico. Todo lo que pase de un año está atrasado.'],
          narration: 'Para el lunes. En la primera reunión de arranque, pídele a alguien que inspeccione su arnés en voz alta mientras la cuadrilla mira. Luego haz la tuya. Retira todo lo que no pase, y reemplázalo en el mismo turno.' },

        { type: 'download', title: 'Lista de inspección antes de cada uso + registro periódico', desc: 'Página 1: la revisión de 60 segundos con criterios para retirar. Página 2: el registro periódico de la persona competente.',
          file: 'jobaids/pre-use-inspection-checklist.html', pdf: 'jobaids/pdf/pre-use-inspection-checklist.pdf',
          narration: 'Descarga la lista de inspección antes de cada uso y el registro periódico.' }
      ]
    }
  ],

  kc: {
    title: 'Repaso de conocimientos del módulo 6',
    questions: [
      { id: 'm6-kc1', question: '¿Cada cuánto debe un trabajador inspeccionar su arnés, eslinga o SRL?',
        options: [
          { text: 'Antes de cada uso', correct: true, fb: 'Correcto. Antes de cada uso, cada vez.' },
          { text: 'Una vez a la semana', correct: false, fb: 'Cada semana es para las redes de seguridad. El PFAS es antes de cada uso.' },
          { text: 'Una vez al año', correct: false, fb: 'Una vez al año es la inspección periódica de la persona competente, además de la de antes de cada uso.' }
        ],
        explain: 'Los sistemas personales de detención de caídas se inspeccionan antes de cada uso por desgaste, daño y otro deterioro.',
        cite: '1926.502(d)(21)' },
      { id: 'm6-kc2', question: 'El indicador de impacto de una SRL está activado, pero la SRL todavía se recoge y bloquea. ¿Qué haces?',
        options: [
          { text: 'La dejas en servicio; pasó la prueba de bloqueo', correct: false, fb: 'Un indicador activado significa que recibió la carga de una caída. La prueba de bloqueo no borra eso.' },
          { text: 'La retiras de servicio; regresa al fabricante o a un centro de servicio autorizado', correct: true, fb: 'Correcto. Los componentes que recibieron un impacto salen hasta que decida una persona competente, y las SRL regresan al fabricante.' },
          { text: 'Reinicias el indicador y lo anotas', correct: false, fb: 'Reiniciarlo esconde la evidencia. Nunca.' }
        ],
        explain: 'Los componentes que recibieron una carga de impacto se retiran de servicio hasta que una persona competente determine que no tienen daño y son aptos para volver a usarse.',
        cite: '1926.502(d)(19)' },
      { id: 'm6-kc3', question: '¿Quién puede firmar el registro de inspección periódica de los arneses de la cuadrilla?',
        options: [
          { text: 'Cualquier trabajador que use ese arnés', correct: false, fb: 'Los trabajadores hacen la revisión antes de cada uso. La inspección periódica le toca a una persona competente.' },
          { text: 'Una persona competente', correct: true, fb: 'Correcto. Y va por escrito, con fecha, equipo, resultado y firma.' },
          { text: 'El superintendente, porque él está a cargo', correct: false, fb: 'Tener autoridad no es lo mismo que ser competente para inspeccionar.' }
        ],
        explain: 'Las inspecciones periódicas, a intervalos de no más de un año, las hace y documenta una persona competente.',
        cite: 'ANSI/ASSP Z359.2' },
      { id: 'm6-kc4', question: 'El arnés de Ray no tiene etiqueta legible. Todo lo demás se ve bien. ¿Qué decides?',
        options: [
          { text: 'En servicio; las etiquetas se borran', correct: false, fb: 'Sin la etiqueta no puedes probar la capacidad, la norma ni la edad.' },
          { text: 'Lo retiras de servicio y le consigues un reemplazo hoy', correct: true, fb: 'Correcto. Sin etiqueta no hay prueba. Reemplázalo en el mismo turno.' },
          { text: 'Le escribes los datos con un marcador', correct: false, fb: 'Adivinar la capacidad y la edad no es inspeccionar.' }
        ],
        explain: 'Según las instrucciones de la mayoría de los fabricantes, una etiqueta faltante o ilegible no pasa la inspección antes de cada uso; los componentes defectuosos se retiran de servicio.',
        cite: '1926.502(d)(21); manufacturer instructions' }
    ]
  }
});
