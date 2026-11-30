/* ==========================================================================
   Module 4 — Your daily inspection: in service or tagged out (35 min)
   Told from the competent person's chair: Tasha is the competent person designated by the employer
   for the daily before-use inspection (1926.251(a)(6)); she removes and tags out on the spot and keeps the records.
   Build: Storyline (illustrated in-service / remove sort, log review) + Rise.
   Facts: docs/rigging-signal-person/facts-rigging.md. 1926.251 = primary; ASME B30.9/.10/.26 via OSHA sling guidance
   or manufacturer summaries = taught as "ASME" / "manufacturer", never as OSHA rules.
   ========================================================================== */
COURSE.addModule({
  id: 'm4', num: 4, title: 'Tu inspección diaria: en servicio o etiquetado fuera de servicio', minutes: 35,
  build: 'Storyline',
  tagline: '"Ayer la usamos" no es una inspección. La tuya sí.',
  hero: 'img_m4_hero',
  objectives: [
    'Hacer la inspección diaria antes del uso de eslingas, sujetadores y accesorios como la persona competente designada por el empleador.',
    'Aplicar los criterios de retiro para cable de acero, cadena de aleación, eslingas sintéticas, grilletes, ganchos y cáncamos, y decidir tú mismo si queda en servicio o se etiqueta fuera de servicio.',
    'Retirar y etiquetar fuera de servicio en el momento los aparejos dañados o sin marca, llevar los registros (inspección periódica de cadena por lo menos cada 12 meses) y enseñar a la cuadrilla a traerte el equipo dudoso.'
  ],
  citations: ['1926.32(f) (competent person)', '1926.251(a)(1)', '1926.251(a)(2)', '1926.251(a)(3)', '1926.251(a)(6)', '1926.251(b)(5)–(6)', '1926.251(c)(4)(iv)', '1926.251(e)(8)', '1926.1433(d)(4)', '1926.1425(c)(2)', 'ASME B30.9', 'ASME B30.10', 'ASME B30.26'],
  jobAids: [{
    title: 'Lista de verificación para inspección de aparejos', file: 'jobaids/rigging-inspection-checklist.html', pdf: 'jobaids/pdf/rigging-inspection-checklist.pdf',
    desc: 'Página 1: revisión antes de cada turno, con criterios para retirar cada tipo de eslinga y herraje. Página 2: pasos para etiquetar fuera de servicio y el registro diario / periódico.'
  }],

  lessons: [
    /* ------------------------------------------------------------------ */
    {
      id: 'm4-l1', title: '"Ayer la usamos"', minutes: 10,
      blocks: [
        { type: 'hero', kicker: 'Módulo 4 · Tu inspección diaria', title: 'En servicio o fuera de servicio: tú decides',
          text: 'Soy la persona competente designada, así que la inspección diaria me toca a mí. Desde la caja de herramientas, todas las eslingas se ven bien. El daño está en un paso del cable, en un eslabón, en una pulgada de reata.',
          media: 'img_m4_hero',
          narration: 'Soy la persona competente que designó la compañía, así que la inspección diaria de aparejos me toca a mí. Desde la caja de herramientas, todas las eslingas del rack se ven bien. El daño está en un paso del cable, en un eslabón, en una pulgada de reata.',
          sb: { visual: 'Foto en primer plano de eslingas y grilletes en un rack de aparejos.', search: 'rigging inspection slings shackles', build: 'Bloque de banner de Rise.' } },

        { type: 'dialogue', title: '6:40 a. m. — el rack de aparejos', lines: [
          { speaker: 'dee', text: '¿Qué eslingas uso para el primer izaje de acero?' },
          { speaker: 'ray', text: 'Las dos largas de cable de la izquierda. Esa eslinga está bien, ayer la usamos.' },
          { speaker: 'dee', text: 'Va. Las cuelgo en el gancho.' },
          { speaker: 'tasha', text: 'No hasta que yo las inspeccione. Las dos, de punta a punta. Dee, ven a ver.' }
        ],
          narration: 'Seis cuarenta, en el rack de aparejos. Ray dice que las eslingas largas de cable están bien. Ayer las usaron. Hoy yo no las he inspeccionado.',
          sb: { visual: 'Rack de aparejos con eslingas de cable de acero, cadena y reata; Dee estirando la mano; Ray con un café; Tasha acercándose.', search: 'rigging rack construction site', build: 'Diapositiva de diálogo en Storyline, 4 líneas.' } },

        { type: 'mcq', id: 'm4-decide-yesterday',
          question: 'Ayer en la tarde esas eslingas ahorcaron un atado de varilla cortada con soplete. Tú eres la persona competente designada. ¿Qué pasa antes de que vayan al gancho hoy?',
          options: [
            { text: 'Nada nuevo. Ayer en el izaje estaban bien.', correct: false,
              fb: 'El izaje de ayer es justo lo que las pudo dañar: puntas filosas, calor, un aterrizaje duro. Los aparejos se revisan antes de usarlos en cada turno.' },
            { text: 'Las inspecciono hoy, antes de usarlas, y lo que esté dañado sale ahorita mismo.', correct: true,
              fb: 'Correcto. Cada día antes del uso se inspeccionan las eslingas y todos sus sujetadores y accesorios, y las dañadas se retiran de inmediato. <cite>1926.251(a)(6)</cite>' },
            { text: 'La inspección anual las cubre, así que basta con echarles un ojo.', correct: false,
              fb: 'La inspección periódica va además de la revisión diaria, no en lugar de ella.' }
          ],
          explain: 'Los aparejos se inspeccionan antes de usarlos en cada turno y durante el uso cuando haga falta; cada día antes del uso, una persona competente designada por el empleador inspecciona las eslingas y sus accesorios.',
          cite: '1926.251(a)(1), (a)(6)',
          narration: 'Primero decide tú. Ayer esas eslingas ahorcaron varilla cortada con soplete, y la inspección diaria te toca a ti. ¿Qué pasa antes de que vayan al gancho?' },

        { type: 'table', title: 'Quién inspecciona qué, y cuándo',
          headers: ['Inspección', 'Quién', 'Cuándo', '¿Registro?'],
          rows: [
            ['Antes de cada turno / diaria (ASME: frecuente)', 'Una persona competente designada por el empleador', 'Cada día antes del uso; otra vez durante el uso cuando las condiciones lo pidan', 'OSHA no lo exige; un registro o marbete es buena práctica'],
            ['Periódica, eslingas de cadena de aleación', 'Una persona competente, a fondo', 'Por lo menos cada 12 meses, más seguido en servicio pesado', 'Sí: el mes más reciente en que se inspeccionó cada cadena'],
            ['Periódica, otras eslingas (ASME)', 'Una persona calificada, según ASME B30.9', 'Una vez al año en servicio normal; de cada mes a cada tres meses en servicio severo', 'Disposiciones de ASME; Upchurch lleva un registro'],
            ['Durante el izaje', 'Todos los que están en el izaje', 'Cada vez que algo se vea mal', 'Parar, bajar la carga, llevarlo a la persona competente']
          ],
          note: 'Comprobantes: diaria <cite>1926.251(a)(6)</cite> · periódica de cadena y registro <cite>1926.251(b)(6)</cite> · intervalos para otras eslingas <cite>OSHA sling guidance (ASME B30.9)</cite>.',
          narration: 'Quién inspecciona, y cuándo. Cada día antes del uso, una persona competente designada por el empleador. La cadena de aleación lleva una inspección periódica a fondo por lo menos cada doce meses, con registro. ASME agrega revisiones periódicas anuales para las otras eslingas, más seguido en servicio pesado.' },

        { type: 'callout', variant: 'receipt', cite: '1926.251(a)(6)',
          body: 'Cada día antes del uso, una persona competente designada por el empleador inspecciona la eslinga y todos sus sujetadores y accesorios para ver si tienen daños o defectos. Las eslingas dañadas o defectuosas se retiran de servicio de inmediato.',
          narration: 'El comprobante. Cada día antes del uso, una persona competente designada inspecciona las eslingas y sus accesorios. Las eslingas dañadas salen de inmediato.' },

        { type: 'callout', variant: 'note', title: 'Tu autoridad: en el momento',
          body: 'Una persona competente tiene autoridad para tomar medidas correctivas rápidas. En el rack, eso quiere decir que retiras una eslinga en cuanto encuentras el defecto. No necesitas el visto bueno del capataz ni del superintendente. Etiquétala, al contenedor rojo, anótala, y luego ayuda a conseguir un reemplazo.',
          cite: '1926.32(f)',
          narration: 'Esta es la autoridad que viene con el puesto. Una persona competente tiene autoridad para tomar medidas correctivas rápidas. En el rack, eso quiere decir que retiro una eslinga en cuanto encuentro el defecto. No necesito el visto bueno de Ray ni de Marco. La etiqueto, va al contenedor rojo, la anoto, y luego ayudo a conseguir un reemplazo.' },

        { type: 'callout', variant: 'field-check', title: 'Revisión en campo',
          body: 'Pregúntales a dos personas de tu cuadrilla quién es la persona competente designada para inspeccionar los aparejos. Si tienen que pensarlo, díselo, y diles que te traigan cualquier cosa que se vea mal.',
          input: true,
          narration: 'Revisión en campo. Pregúntales a dos personas de tu cuadrilla quién es la persona competente designada para inspeccionar los aparejos. Si tienen que pensarlo, díselo, y diles que te traigan cualquier cosa que se vea mal.' }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'm4-l2', title: 'En servicio o retirar: la decisión', minutes: 15,
      blocks: [
        { type: 'process', title: 'Pásala por tus manos', steps: [
          { title: '1. Primero la etiqueta', body: 'Identificación legible con la capacidad nominal para el enganche. Sin etiqueta o no se lee: fuera. <cite>1926.251(a)(2)(iii)</cite>' },
          { title: '2. Cable de acero, de punta a punta', body: 'Alambres rotos, cocas, partes aplastadas o en jaula de pájaro, cambio de color por calor, corrosión, terminales dañadas.' },
          { title: '3. Cadena, eslabón por eslabón', body: 'Eslabones estirados o doblados, mellas y muescas, desgaste más allá del límite, daño por calor, ganchos agrietados.' },
          { title: '4. Sintéticas, cada pulgada', body: 'Cortaduras, enganchones, agujeros, quemaduras, partes derretidas o carbonizadas, costuras rotas, nudos, hilos rojos o el núcleo expuesto.' },
          { title: '5. Herrajes', body: 'Grilletes: perno del fabricante, sin dobleces. Ganchos: el pestillo funciona, la garganta no está abierta, sin torcedura. Cáncamos: derechos, roscas limpias.' }
        ],
          narration: 'Pásala por tus manos. Primero la etiqueta. El cable de acero de punta a punta. La cadena eslabón por eslabón. Las sintéticas, cada pulgada. Luego los herrajes.',
          sb: { visual: 'Manos con guantes recorriendo cada tipo de eslinga; recuadros en primer plano de cada defecto.', search: 'sling inspection gloved hands', build: 'Bloque Process de Rise (5 pasos).' } },

        { type: 'sort', id: 'm4-inspection-sort', title: 'La revisión del rack de las 6:45',
          prompt: 'Tu inspección diaria de las 6:45: veinticuatro piezas de aparejo del rack de Riverside. Como persona competente designada, decide en cada una: la dejas en servicio, o la retiras y la etiquetas fuera de servicio.',
          buckets: [
            { id: 'in', label: 'En servicio', hint: 'Pasa la revisión antes del turno' },
            { id: 'out', label: 'Retirar de servicio', hint: 'Etiquétala, al contenedor rojo, anótala' }
          ],
          items: [
            /* wire rope */
            { text: 'Eslinga de cable de acero: etiqueta legible, sin alambres rotos, ojos y casquillos limpios', art: 'assets/art/eq-wr-good.svg', bucket: 'in',
              fb: 'En servicio. Cuerpo limpio, terminales sanas, etiqueta legible. Así se ve una buena.' },
            { text: 'Eslinga de cable de acero: un grupo de alambres rotos saliendo de un paso', art: 'assets/art/eq-wr-broken-wires.svg', bucket: 'out',
              fb: 'Retirar. OSHA retira el cable cuando los alambres rotos pasan del 10 % de los alambres en 8 diámetros; ASME es más estricta (10 en un paso, o 5 en un torón en un paso). Alambres salidos no son cuestión de criterio. <cite>1926.251(c)(4)(iv)</cite> <cite>ASME B30.9</cite>' },
            { text: 'Eslinga de cable de acero: un doblez fuerte y permanente donde se hizo una coca', art: 'assets/art/eq-wr-kink.svg', bucket: 'out',
              fb: 'Retirar. Una coca deforma los torones para siempre. Enderezarla no la arregla. <cite>1926.251(c)(7)</cite> <cite>ASME B30.9</cite>' },
            { text: 'Eslinga de cable de acero: torones abiertos como una jaula', art: 'assets/art/eq-wr-birdcage.svg', bucket: 'out',
              fb: 'Retirar. La jaula de pájaro quiere decir que la estructura del cable falló; los torones ya no se reparten la carga. <cite>ASME B30.9</cite>' },
            { text: 'Eslinga de cable de acero: una parte aplastada donde le cayó algo encima', art: 'assets/art/eq-wr-crushed.svg', bucket: 'out',
              fb: 'Retirar. El aplastamiento deforma la estructura del cable. Baja las cargas sobre polines, no sobre las eslingas. <cite>ASME B30.9</cite>' },
            { text: 'Eslinga de cable de acero: franjas de color azul y café cerca del ojo', art: 'assets/art/eq-wr-heat.svg', bucket: 'out',
              fb: 'Retirar. El cambio de color por calor quiere decir que el alambre pudo perder su resistencia, y un alma de fibra puede estar quemada por dentro. <cite>1926.251(c)(14)</cite> <cite>ASME B30.9</cite>' },
            /* chain */
            { text: 'Eslinga de cadena de aleación: la etiqueta muestra tamaño, grado, capacidad nominal y fabricante; eslabones parejos', art: 'assets/art/eq-ch-good.svg', bucket: 'in',
              fb: 'En servicio. Etiqueta completa, eslabones uniformes. Revisa también su fecha de inspección periódica. <cite>1926.251(b)(1)</cite>' },
            { text: 'Eslinga de cadena de aleación: unos eslabones se ven más largos y angostos que los demás', art: 'assets/art/eq-ch-stretched.svg', bucket: 'out',
              fb: 'Retirar. Eslabones estirados quieren decir que la cadena se sobrecargó. Ya no articula ni reparte la carga como debe. <cite>OSHA sling guidance (ASME B30.9)</cite>' },
            { text: 'Eslinga de cadena de aleación: una muesca profunda en un eslabón', art: 'assets/art/eq-ch-gouge.svg', bucket: 'out',
              fb: 'Retirar. Las mellas y muescas son criterio de retiro, y el desgaste más allá de la Tabla H-1 saca todo el ensamble. <cite>1926.251(b)(5)</cite> <cite>ASME B30.9</cite>' },
            { text: 'Eslinga de cadena de aleación: los eslabones se ven bien, pero no tiene etiqueta', art: 'assets/art/eq-ch-no-tag.svg', bucket: 'out',
              fb: 'Retirar. Las eslingas de cadena llevan identificación permanente con tamaño, grado, capacidad nominal y fabricante. Sin etiqueta no hay izaje. <cite>1926.251(b)(1)</cite> <cite>1926.251(a)(2)(iii)</cite>' },
            /* synthetics */
            { text: 'Eslinga de reata: etiqueta legible, reata limpia, orillas sanas', art: 'assets/art/eq-web-good.svg', bucket: 'in',
              fb: 'En servicio. Etiqueta legible, sin cortaduras ni quemaduras.' },
            { text: 'Eslinga de reata: una cortadura en la orilla de la reata', art: 'assets/art/eq-web-cut.svg', bucket: 'out',
              fb: 'Retirar. Enganchones, perforaciones, desgarres o cortaduras sacan una eslinga de reata de inmediato. Las orillas son donde empiezan. <cite>1926.251(e)(8)(iii)</cite>' },
            { text: 'Eslinga de reata: una parte dura, brillosa y derretida', art: 'assets/art/eq-web-burn.svg', bucket: 'out',
              fb: 'Retirar. Derretido o carbonizado en cualquier parte de la superficie. Casi siempre es chisporroteo de soldadura o una carga caliente. <cite>1926.251(e)(8)(ii)</cite>' },
            { text: 'Eslinga de reata: se ve bien, pero de la etiqueta solo queda un pedazo roto', art: 'assets/art/eq-web-no-tag.svg', bucket: 'out',
              fb: 'Retirar. Una eslinga de reata lleva marcado el fabricante, la capacidad nominal por enganche y el material. Sin eso, no sabes cuánto aguanta. <cite>1926.251(e)(1)</cite> <cite>1926.251(a)(2)(iii)</cite>' },
            { text: 'Eslinga de reata: hilos rojos de advertencia que se ven por una parte gastada', art: 'assets/art/eq-web-red-core.svg', bucket: 'out',
              fb: 'Retirar. Los hilos rojos son el aviso de daño que pone el fabricante. Pero no esperes a ver rojo: una eslinga sin rojo visible también puede estar acabada. <cite>Manufacturer guidance (Lift-All)</cite>' },
            { text: 'Eslinga redonda: funda sana, sin hilos del núcleo visibles, etiqueta legible', art: 'assets/art/eq-round-good.svg', bucket: 'in',
              fb: 'En servicio. Funda entera, etiqueta legible. Si algún día se ven los hilos del núcleo, ya no sirve. <cite>OSHA sling guidance (ASME B30.9)</cite>' },
            /* hardware */
            { text: 'Grillete de perno roscado: perno del fabricante bien asentado, capacidad legible, cuerpo derecho', art: 'assets/art/eq-shackle-good.svg', bucket: 'in',
              fb: 'En servicio. El perno correcto, bien apretado, capacidad legible. <cite>1926.251(f)(1)</cite>' },
            { text: 'Grillete: el arco se ve doblado', art: 'assets/art/eq-shackle-bent.svg', bucket: 'out',
              fb: 'Retirar. Doblado, torcido o estirado quiere decir que se sobrecargó o se le dio carga lateral más allá de su límite. <cite>ASME B30.26</cite>' },
            { text: 'Grillete: un tornillo hexagonal con tuerca donde debería ir el perno', art: 'assets/art/eq-shackle-bolt-pin.svg', bucket: 'out',
              fb: 'Retirar. Solo el perno del fabricante. Un tornillo de ferretería aquí no tiene capacidad nominal. <cite>ASME B30.26</cite>' },
            { text: 'Gancho de grúa: el pestillo de resorte cierra la garganta; sin desgaste ni torcedura', art: 'assets/art/eq-hook-good.svg', bucket: 'in',
              fb: 'En servicio. El pestillo cierra la garganta y mantiene las eslingas flojas dentro del gancho. <cite>1926.1433(d)(4)(iii)</cite>' },
            { text: 'Gancho de grúa: le falta el pestillo', art: 'assets/art/eq-hook-no-latch.svg', bucket: 'out',
              fb: 'Retirar de uso hasta que se repare. Los ganchos de grúa necesitan pestillo, y si hay trabajadores en la zona de caída de la carga, el pestillo tiene que cerrar solo. <cite>1926.1433(d)(4)</cite> <cite>1926.1425(c)(2)</cite>' },
            { text: 'Gancho: garganta abierta comparada con la forma original', art: 'assets/art/eq-hook-throat-open.svg', bucket: 'out',
              fb: 'Retirar. ASME retira un gancho cuando la abertura de la garganta crece más del 5 % (no más de 1/4 de pulgada). Una garganta abierta quiere decir sobrecarga. <cite>ASME B30.10</cite>' },
            { text: 'Gancho: la punta torcida, fuera de línea con el vástago', art: 'assets/art/eq-hook-twisted.svg', bucket: 'out',
              fb: 'Retirar. Cualquier torcedura visible fuera del plano del gancho es criterio de retiro. <cite>ASME B30.10</cite>' },
            { text: 'Cáncamo con hombro: asentado al ras, roscas limpias, vástago derecho', art: 'assets/art/eq-eyebolt-shoulder.svg', bucket: 'in',
              fb: 'En servicio. Hombro al ras, vástago derecho. Cárgalo en el plano del ojo. <cite>Manufacturer guidance (Crosby)</cite>' }
          ],
          narration: 'Mi inspección diaria de las seis cuarenta y cinco. Veinticuatro piezas de aparejo. Tú decides en cada una: la dejas en servicio, o la retiras y la etiquetas fuera de servicio.',
          sb: { visual: 'Primeros planos ilustrados del equipo (eq-*.svg) como tarjetas para arrastrar; dos contenedores: verde En servicio, rojo Retirar de servicio.', search: 'damaged wire rope sling; damaged web sling; bent shackle',
                build: 'Arrastrar y soltar en Storyline: 24 elementos en 4 rondas de 6 (cable de acero, cadena, sintéticas, herrajes), 2 destinos, capas de retroalimentación por elemento; variable M4_SortScore. Cambiar por fotos reales si Upchurch las proporciona.' } },

        { type: 'callout', variant: 'tip', title: '¿OSHA o ASME? Usa la más estricta',
          body: 'La regla de construcción de OSHA retira el cable de acero cuando los alambres rotos pasan del 10 % de los alambres en 8 diámetros. ASME B30.9 es más estricta: 10 en un paso o 5 en un torón. En Upchurch aparejamos con el número más estricto.',
          cite: '1926.251(c)(4)(iv); ASME B30.9',
          narration: '¿OSHA o ASME? La regla de construcción retira el cable de acero cuando los alambres rotos pasan del diez por ciento en ocho diámetros. ASME es más estricta. Nosotros aparejamos con el número más estricto.' },

        { type: 'checkreview', id: 'm4-log-review', title: 'Audita el registro: mi primera semana como persona competente',
          intro: 'El registro de aparejos del martes en Riverside, en mi primera semana como persona competente. Cuatro entradas nunca debieron marcarse "Aprobado". Toca cada fila que tú no firmarías.',
          columns: ['Fecha', 'Equipo / ID', 'Inspeccionó', 'Resultado', 'Notas'],
          rows: [
            { cells: ['11/17/2026', 'Eslinga de cable de acero S-14', 'Tasha (persona competente)', 'Aprobado', 'Etiqueta legible, sin alambres rotos, ojos bien'] },
            { cells: ['11/17/2026', 'Eslinga de reata W-03', 'Tasha (persona competente)', 'Aprobado', 'Etiqueta desteñida, no se lee la capacidad; reata bien'],
              error: { text: 'Una eslinga con marca ilegible no se puede usar, por más buena que se vea la reata. Retírala.', cite: '1926.251(a)(2)(iii)' } },
            { cells: ['11/17/2026', 'Eslinga de cadena C-02', 'Tasha (persona competente)', 'Aprobado', 'Diaria bien. Última periódica: 08/2025'],
              error: { text: 'La última inspección periódica fue hace más de 12 meses. Las eslingas de cadena llevan una inspección periódica a fondo por lo menos cada 12 meses, con registro.', cite: '1926.251(b)(6)' } },
            { cells: ['11/17/2026', 'Grillete SH-7 (3/4 pulg.)', 'Tasha (persona competente)', 'Aprobado', 'Se perdió el perno; se cambió por tornillo de 3/4 pulg.'],
              error: { text: 'Un tornillo no es un perno de grillete. Etiqueta el grillete fuera de servicio hasta que tenga el perno del fabricante.', cite: 'ASME B30.26' } },
            { cells: ['11/17/2026', 'Eslinga de reata W-06', 'Tasha (persona competente)', 'Aprobado', 'Cortadura chica en la orilla, tapada con cinta'],
              error: { text: 'Las cortaduras sacan una eslinga de reata de inmediato. La cinta esconde el daño; no lo arregla.', cite: '1926.251(e)(8)(iii)' } },
            { cells: ['11/17/2026', 'Bloque de gancho, grúa 1', 'Tasha (persona competente)', 'Aprobado', 'El pestillo cierra, garganta medida, sin torcedura'] },
            { cells: ['11/17/2026', 'Eslinga de cable de acero S-09', 'Tasha (persona competente)', 'Retirada', 'Ramal con coca; etiquetada NO USAR, contenedor rojo'] }
          ],
          findCount: 4,
          narration: 'Este es el registro de aparejos del martes, de mi primera semana como persona competente. Me equivoqué en cuatro. Toca cada fila que tú no firmarías.',
          sb: { visual: 'Registro estilo tabla con clip; las filas marcadas llevan una marca roja en el margen.', build: 'Storyline: cada fila es un botón con estado Seleccionado; Enviar compara con las 4 filas con error; la capa de retroalimentación lista cada error con el motivo y la cita. Alternativa en Rise: gráfico con etiquetas sobre una imagen del registro.' } }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'm4-l3', title: 'Etiquétala fuera de servicio en el mismo turno', minutes: 10,
      blocks: [
        { type: 'quote', speaker: 'ray', mood: 'pushback',
          text: 'Si sacas esa eslinga, nos falta una para el izaje de la unidad de techo. Ponla hasta abajo del montón y úsala al último.',
          narration: 'Ray tiene razón con lo del programa. Con lo de la eslinga, no.' },

        { type: 'mcq', id: 'm4-decide-pile',
          question: 'Ray quiere poner la eslinga de reata cortada hasta abajo del montón para "usarla al último". ¿Qué decides como persona competente?',
          options: [
            { text: 'Estás de acuerdo. Hasta abajo del montón, solo para izajes ligeros.', correct: false,
              fb: 'Hasta abajo del montón es como termina en el gancho la semana que entra, con una carga que nadie planeó para ella. Las eslingas dañadas salen de inmediato.' },
            { text: 'Retirarla ya: etiquetarla NO USAR, al contenedor rojo, anotarla y conseguir una eslinga de reemplazo antes del izaje de la unidad de techo.', correct: true,
              fb: 'Correcto. Se retira de inmediato, fuera del área de trabajo, y el problema del programa se resuelve con una eslinga que esté buena. Esa decisión es tuya; no espera a Ray. <cite>1926.251(a)(6)</cite> <cite>1926.251(a)(3)</cite> <cite>1926.32(f)</cite>' },
            { text: 'Cortarla en pedazos ahorita para que nadie la use.', correct: false,
              fb: 'Destruirla está bien después, pero primero etiquétala y anótala para que el registro de inspección muestre qué pasó y por qué.' }
          ],
          explain: 'Las eslingas dañadas o defectuosas se retiran de servicio de inmediato, y los aparejos que no se están usando se retiran del área inmediata de trabajo.',
          cite: '1926.251(a)(6)',
          narration: 'Ray quiere poner la eslinga cortada hasta abajo del montón. Él es el capataz. Pero la decisión sigue siendo tuya. ¿Qué haces?' },

        { type: 'sequence', id: 'm4-tagout', title: 'Etiquetar fuera de servicio, en orden',
          prompt: 'Pon en orden los pasos para etiquetar fuera de servicio, como los harías en el rack.',
          items: [
            'Para: no la cuelgues, ni para "una ligerita"',
            'Etiquétala NO USAR con la fecha, el defecto y tu nombre',
            'Llévala al contenedor rojo o a la caja con candado, fuera del área de trabajo',
            'Anótala en el registro de inspección y avísale al capataz',
            'Consigue un reemplazo bueno antes del izaje',
            'Destrúyela o devuélvela al fabricante según la política de Upchurch'
          ],
          fb: 'Parar, etiquetar, apartar, anotar, reemplazar y luego desechar. Etiquetarla antes de irte es lo que evita que regrese sola al rack.',
          narration: 'Pon en orden los pasos para etiquetar fuera de servicio.',
          sb: { visual: 'Seis tarjetas de pasos con íconos: mano, etiqueta, contenedor rojo, tabla con clip, eslinga nueva, tijeras.', build: 'Arrastre de secuencia en Storyline (6 elementos) o actividad Sorting de Rise.' } },

        { type: 'callout', variant: 'warning', title: 'Los aparejos sin usar también son un peligro',
          body: 'Las eslingas tiradas en la zona del izaje se pisan, les pasan encima con el equipo y se aplastan, y mañana alguien las cuelga. Guarda los aparejos cuando no se están usando.',
          cite: '1926.251(a)(3)',
          narration: 'Los aparejos sin usar también son un peligro. Las eslingas tiradas en la zona del izaje se aplastan, y mañana alguien las cuelga. Guárdalas.' },

        { type: 'callout', variant: 'note', title: 'Tus registros',
          body: 'Eslingas de cadena de aleación: una inspección periódica a fondo por lo menos cada 12 meses, y un registro del mes más reciente en que se inspeccionó cada una. Revisiones diarias: OSHA no exige registro, pero un registro o marbete con fecha muestra qué retiraste y por qué. Revisa los lunes la fecha periódica de cada cadena.',
          cite: '1926.251(b)(6)',
          narration: 'Los registros. La cadena de aleación lleva una inspección periódica a fondo por lo menos cada doce meses, y guardas un registro del mes más reciente de cada eslinga. OSHA no pide registro de la revisión diaria, pero un registro o marbete con fecha muestra qué retiraste y por qué. Yo reviso los lunes la fecha de cada cadena.' },

        { type: 'callout', variant: 'tip', title: 'Que sea fácil traerte el equipo malo',
          body: 'Dale las gracias a quien te traiga una eslinga dañada, aunque haya sido su culpa. Retírala frente a la cuadrilla y di el defecto en voz alta. Cuando Dee ve que etiquetar algo no le cuesta nada, empieza a encontrarlas antes que tú.',
          narration: 'Que sea fácil traerte el equipo malo. Dale las gracias a quien lo traiga, aunque haya sido su culpa. Retíralo frente a la cuadrilla y di el defecto en voz alta. Cuando Dee ve que etiquetar algo no le cuesta nada, empieza a encontrarlas antes que yo.' },

        { type: 'reflect', id: 'm4-reflect', prompt: 'Piensa en la última eslinga que viste que debió salir de servicio. ¿Qué hizo que a todos les resultara fácil seguir usándola?',
          placeholder: 'Privado. No se califica.',
          narration: 'Pregúntate con honestidad. Piensa en la última eslinga que debió salir de servicio. ¿Qué hizo que fuera fácil seguir usándola?' },

        { type: 'callout', variant: 'monday', title: 'Para el lunes',
          body: 'Imprime la lista de verificación para inspección de aparejos. Como persona competente designada, revisa todo tu rack con ella antes del primer izaje, manda al contenedor rojo lo que no pase, revisa la fecha periódica de cada cadena y pon el registro donde la cuadrilla lo vea.',
          narration: 'Para el lunes. Imprime la lista de verificación para inspección de aparejos. Revisa todo tu rack antes del primer izaje, revisa la fecha periódica de cada cadena y pon el registro a la vista.' },

        { type: 'download', title: 'Lista de verificación para inspección de aparejos', desc: 'Revisiones antes de cada turno con criterios para retirar cada tipo de eslinga y herraje, pasos para etiquetar fuera de servicio y el registro diario / periódico.',
          file: 'jobaids/rigging-inspection-checklist.html', pdf: 'jobaids/pdf/rigging-inspection-checklist.pdf' }
      ]
    }
  ],

  kc: {
    title: 'Repaso de conocimientos del módulo 4',
    questions: [
      { id: 'm4-kc1', question: 'Según 1926.251, ¿cuándo se inspeccionan las eslingas y todos sus sujetadores y accesorios?',
        options: [
          { text: 'Cada día antes de usarlas, por una persona competente designada por el empleador', correct: true, fb: 'Correcto. Y más seguido durante el uso cuando las condiciones del servicio lo pidan.' },
          { text: 'Una vez a la semana, por el operador de grúa', correct: false, fb: 'El operador inspecciona la grúa. Los aparejos se inspeccionan cada día antes del uso.' },
          { text: 'Una vez al año, por el fabricante', correct: false, fb: 'Las revisiones periódicas anuales van además de la inspección diaria.' }
        ],
        explain: 'Cada día antes del uso, una persona competente designada por el empleador inspecciona la eslinga y todos sus sujetadores y accesorios; las eslingas dañadas salen de inmediato.',
        cite: '1926.251(a)(6)' },
      { id: 'm4-kc2', question: '¿Cuál condición de una eslinga de reata NO es, por sí sola, motivo para retirarla?',
        options: [
          { text: 'Una parte derretida o carbonizada en la superficie', correct: false, fb: 'Derretido o carbonizado es criterio de retiro.' },
          { text: 'Con polvo y sucia, pero con la etiqueta legible y sin daño', correct: true, fb: 'Correcto. La suciedad sola no es daño. Límpiala e inspecciónala bien.' },
          { text: 'Costuras rotas o gastadas', correct: false, fb: 'Las costuras rotas o gastadas son criterio de retiro.' }
        ],
        explain: 'Las eslingas sintéticas de reata se retiran por quemaduras de ácido o cáusticos, partes derretidas o carbonizadas, enganchones, perforaciones, desgarres o cortaduras, costuras rotas o gastadas, y accesorios deformados.',
        cite: '1926.251(e)(8)' },
      { id: 'm4-kc3', question: 'En tu inspección diaria, la eslinga de cadena C-02 se ve bien, pero su registro dice que la última inspección periódica a fondo fue hace 15 meses. ¿Qué decides?',
        options: [
          { text: 'Sacarla de servicio hasta que le hagan su inspección periódica, y anotar el mes', correct: true, fb: 'Correcto. Por lo menos cada 12 meses, con registro; más seguido en servicio severo.' },
          { text: 'Dejarla en servicio. Pasó la revisión de hoy y no hace falta registro', correct: false, fb: 'La revisión diaria no reemplaza a la periódica, y la cadena es el único tipo de eslinga para el que OSHA exige registro.' },
          { text: 'Dejarla en servicio hasta la próxima sobrecarga', correct: false, fb: 'Después de una sobrecarga sale de inmediato; la inspección periódica se programa, por lo menos una vez al año.' }
        ],
        explain: 'Las eslingas de cadena de acero de aleación llevan una inspección periódica a fondo a intervalos de no más de 12 meses, y el empleador guarda un registro del mes más reciente en que se inspeccionó cada eslinga.',
        cite: '1926.251(b)(6)' },
      { id: 'm4-kc4', question: 'La garganta de un gancho de grúa se abrió notablemente. ¿Qué dice ASME B30.10?',
        options: [
          { text: 'Está bien hasta que se abra un 15 %', correct: false, fb: 'El 15 % es una cifra antigua de OSHA para industria general, para grúas puente. ASME B30.10 es más estricta.' },
          { text: 'Retirarlo: si la abertura de la garganta crece más del 5 % (máximo 1/4 de pulgada), es criterio de retiro', correct: true, fb: 'Correcto. Una garganta abierta es señal de sobrecarga.' },
          { text: 'Doblarlo de regreso y seguir usándolo', correct: false, fb: 'Nunca calientes ni dobles un gancho para regresarlo a su forma. Sale de servicio.' }
        ],
        explain: 'ASME B30.10 retira los ganchos cuando la abertura de la garganta crece más del 5 % (sin pasar de 1/4 de pulgada), con cualquier torcedura visible, desgaste de más del 10 %, grietas o sin identificación.',
        cite: 'ASME B30.10' }
    ]
  }
});
