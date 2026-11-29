/* ==========================================================================
   Module 0 — Start here: why you, why the dirt (15 min · Rise)
   Objectives: why cave-ins kill and why the competent person is the last line
   of defense in a trench; how the course works, including the field sign-off.
   ========================================================================== */
COURSE.addModule({
  id: 'm0', num: 0, title: 'Empieza aquí: por qué tú, por qué la tierra', minutes: 15,
  build: 'Rise',
  tagline: 'Ya sabes excavar. Esto es sobre lo que la tierra está a punto de hacer.',
  objectives: [
    'Explicar por qué los derrumbes en zanjas son mortales y por qué la persona competente en excavaciones es la última línea de defensa.',
    'Describir cómo funciona el curso, incluida la verificación en campo que se requiere antes de la designación.'
  ],
  citations: ['29 CFR 1926.650(b)', '29 CFR 1926.32(f)', '29 CFR 1926.651(k)', 'NIOSH Science Blog: Preventing Trenching Fatalities (2019)', 'NIOSH Trenching and Excavation Safety'],
  jobAids: [{ title: 'Firma de verificación en campo', file: 'jobaids/field-verification-signoff.html',
              pdf: 'jobaids/pdf/field-verification-signoff.pdf', desc: 'Los ocho puntos de campo que firma tu gerente de seguridad antes de que te designen.' }],
  lessons: [

    /* ------------------------------------------------------------------ */
    { id: 'm0-l1', title: 'Por qué tú', minutes: 8, blocks: [
      { type: 'hero', kicker: 'Módulo 0 · Empieza aquí', title: 'Por qué tú, por qué la tierra',
        text: `Te nombraron la persona que revisa el hoyo antes de que alguien baje. Quince minutos para entender lo que eso significa.`,
        narration: `Bienvenido a Riverside. Si estás aquí, alguien miró a tu cuadrilla y decidió que tú eres quien debe leer la tierra antes de que alguien baje a la zanja. Vamos a hablar de por qué eso importa, y de por qué te toca a ti.`,
        sb: { visual: 'Foto a sangre completa: cuadrilla colocando tubería dentro de una caja de zanja, todos con su equipo de protección completo, excavadora al fondo.', search: 'trench box pipe laying construction', build: 'Rise: página de portada + bloque Banner con imagen superpuesta.' } },

      { type: 'quote', speaker: 'ray', mood: 'pushback',
        text: `Veintiocho años. Nunca hemos tenido un derrumbe. Ni uno.`,
        narration: `Ese es Ray. Capataz. Veintiocho años en el oficio, y está orgulloso de ese récord. Vas a escuchar mucho esa frase de Ray.` },
      { type: 'quote', speaker: 'tasha', mood: 'calm',
        text: `Le creo. También sé que eso es justo lo que todos dicen el día antes.`,
        narration: `Y esa soy yo, Tasha. Líder de cuadrilla, recién designada persona competente en excavaciones en esta obra. Ray no miente sobre su récord. De eso no se trata este curso.` },

      { type: 'mcq', id: 'm0-q-depth',
        question: `Decide primero. El lateral pluvial de tu cuadrilla tiene 6 pies de profundidad en arcilla dura que lleva toda la mañana parada derechita. ¿Puede alguien entrar sin caja, sin talud y sin apuntalamiento?`,
        options: [
          { text: `Sí. La buena arcilla aguanta. Ha estado bien toda la mañana.`, correct: false, fb: `Esa es la última frase más común en un informe de derrumbe. Que aguantó toda la mañana no dice nada del próximo minuto.` },
          { text: `No. A 5 pies o más, todos en la zanja necesitan un sistema de protección, a menos que esté completamente en roca estable.`, correct: true, fb: `Correcto. La arcilla no es roca. A 6 pies, la zanja necesita talud, apuntalamiento o escudo antes de que alguien entre.` },
          { text: `Solo si entran y salen en menos de diez minutos.`, correct: false, fb: `La pared no mira el reloj. Los trabajos cortos matan gente porque parecen demasiado cortos para protegerlos.` }
        ],
        explain: `Se requiere protección a 5 pies o más, a menos que la excavación esté completamente en roca estable. A menos de 5 pies, la persona competente igual tiene que revisar y decidir.`,
        cite: '1926.652(a)(1)',
        narration: `Antes de decirte nada, toma una decisión.`,
        sb: { build: 'Storyline: elegir una opción, capa de retroalimentación por opción, sin puntaje. Alternativa en Rise: bloque Knowledge Check.' } },

      { type: 'stats',
        items: [
          { value: '3,000 lb', label: 'lo que puede pesar una yarda cúbica de tierra: más o menos un carro compacto', source: 'NIOSH, Preventing Trenching Fatalities (2019)' },
          { value: '19 al año', label: 'promedio de muertes en zanjas en la construcción, 2013–2017 (97 en cinco años)', source: 'Boletín de NIOSH, con datos de BLS CFOI' },
          { value: '373', label: 'muertes en zanjas de 2003 a 2017; más del 80% en la construcción', source: 'NIOSH Trenching and Excavation Safety' }
        ],
        note: `Y ninguna tendencia a la baja de 2008 a 2018. Las soluciones se conocen y ninguna es nueva. Solo tienen que estar en el hoyo antes que la gente.`,
        narration: `Una yarda cúbica de tierra puede pesar tres mil libras. Eso es un carro, y una pared puede dejar caer varios encima de alguien en un segundo. Diecinueve personas al año, en promedio, mueren en zanjas de la construcción. Y el número no ha bajado. No es porque nadie conozca la regla. Es porque alguien miró una pared derecha y decidió que iba a aguantar.`,
        sb: { visual: 'Tres recuadros de estadísticas; la silueta de un carro compacto junto a un cubo de tierra en el primer recuadro.', search: 'soil cubic yard weight icon car', build: 'Rise: bloque Statement o Image & Text de tres columnas. Números verificados contra NIOSH (boletín de 2019; página del tema).' } },

      { type: 'text', heading: 'Por qué la persona competente es la última línea de defensa',
        body: [`El material excavado se va arrimando al borde. La lluvia afloja una cara durante la noche. Arrastran la caja hacia adelante y nadie queda adentro.`,
               `Las zanjas cambian de hora en hora. La persona competente es la que está ahí todos los días, con ojo para verlo y la <b>autoridad para arreglarlo</b>, antes de que alguien baje.`],
        narration: `Esto es lo que pasa con una zanja. Nunca es el mismo hoyo dos veces. El material excavado se arrima al borde. La lluvia empapa una cara durante la noche. Jalan la caja hacia adelante y la cuadrilla sigue trabajando detrás. Tú eres quien está ahí todos los días, quien puede ver el cambio, y quien tiene permiso de parar el trabajo hasta que se arregle. El ingeniero diseña. El gerente de seguridad visita. Tú eres quien está parado en el borde a las seis y media.`,
        sb: { visual: 'Tira sencilla de tres paneles: material excavado en el borde, lluvia de noche, caja jalada hacia adelante.', search: 'trench excavation rain spoil pile', build: 'Rise: bloque de texto con galería de 3 imágenes.' } },

      { type: 'accordion', title: 'Las dos mitades del título',
        items: [
          { title: 'Puedes verlo', body: `Puedes identificar peligros <b>existentes y previsibles</b>: la grieta que está ahí ahora, y la pared que se va a mover cuando llegue la lluvia o el camión dé reversa.` },
          { title: 'Puedes arreglarlo', body: `Tu empleador te dio la <b>autoridad para tomar medidas correctivas de inmediato</b>: parar el trabajo, sacar a la gente, pedir la caja, mover el material excavado. Ahora, no en la próxima junta.` }
        ],
        narration: `La definición de OSHA tiene dos mitades. Puedes ver los peligros existentes y previsibles. Y tienes autorización para arreglarlos de inmediato. Una sin la otra no es una persona competente.`,
        sb: { build: 'Rise: Accordion, 2 elementos. Etiqueta de cita 1926.650(b) en la retroalimentación del segundo elemento.' } },

      { type: 'callout', variant: 'field-check', title: 'Revisión en campo',
        body: `Piensa en la última zanja donde viste a alguien bajar. ¿Quién la revisó primero? ¿Qué revisó? ¿Quién pudo haberlo parado?`,
        input: true,
        narration: `Tómate un momento con esto. No la respuesta del libro. La última zanja donde de verdad viste a alguien bajar.` },

      { type: 'video', media: 'vid_m0',
        caption: `De la campaña federal de seguridad en zanjas (video en inglés).`,
        watchFor: `Fíjate en lo rápido que pasa, y en lo que faltaba antes de que alguien entrara.`,
        narration: `Mira este video corto. Fíjate en lo rápido que se viene abajo una pared, y en lo que no estaba ahí antes de que alguien entrara.`,
        sb: { visual: 'Video de YouTube incrustado con imagen de portada y pie de foto.', search: 'n/a (web video)', build: 'Rise: Multimedia > bloque Embed (YouTube). Alternativa en Storyline: Web Object.' } },

      { type: 'continue', label: 'Conoce la obra y la cuadrilla' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm0-l2', title: 'Cómo funciona este curso', minutes: 7, blocks: [
      { type: 'text', heading: 'Bienvenido al lado de la tierra en Riverside',
        body: [`El mismo proyecto que en el resto de nuestra capacitación: Riverside Medical Office. Esta vez estamos bajo el nivel del terreno.`,
               `La fosa del elevador. Las zapatas. Un lateral pluvial hasta la bóveda de detención. Una conexión sanitaria a 11 pies de profundidad bajo Riverside Avenue, con un permiso de un solo fin de semana que no se puede mover.`],
        narration: `Un solo proyecto recorre todo este curso: Riverside Medical Office. El acero va subiendo, pero nosotros trabajamos debajo. Una fosa de elevador de ocho pies. Zapatas y vigas de cimentación. Un lateral pluvial que cruza el lote norte. Y la grande: una conexión sanitaria a once pies de profundidad, bajo Riverside Avenue, con un cierre de carril de un solo fin de semana que la ciudad no va a mover.`,
        sb: { visual: 'Ilustración del plano del sitio: el lote de Riverside y la calle, con las cuatro excavaciones señaladas.', search: 'construction site plan utilities trench', build: 'Rise: bloque de texto + imagen.' } },

      { type: 'table', title: 'El trabajo de sitio de un vistazo',
        headers: ['', 'Riverside Medical Office'],
        rows: [
          ['Cimentación', 'Zapatas aisladas y vigas de cimentación; fosa del elevador 8 pies bajo la losa'],
          ['Lateral pluvial', 'Del lote norte a la bóveda de detención; arcilla dura, de 6 a 7 pies de profundidad'],
          ['Conexión sanitaria', 'Tubería principal de la ciudad a 11 pies bajo Riverside Ave; relleno viejo y arena, tráfico, agua subterránea a unos 9 pies'],
          ['Programa', '2 semanas de atraso; el permiso de cierre de carril es por un fin de semana'],
          ['Ritmo diario', 'Reunión de arranque a las 6:30 a. m.; primera inspección de la zanja antes de que alguien entre']
        ],
        note: `Riverside y todas las personas en el proyecto son personajes compuestos ficticios.`,
        narration: `Ten presentes algunos de estos datos. Once pies, en relleno viejo, junto al tráfico, con agua a nueve pies. Esa va a tener su propio fin de semana al final del curso.` },

      { type: 'charintro', characters: ['tasha', 'ray', 'wes', 'nina', 'dee', 'marco', 'safety'],
        narration: `Conoce a la cuadrilla. Yo, Tasha, la nueva persona competente. Ray, nuestro capataz, que nunca ha tenido un derrumbe y te lo va a decir. Wes, que lleva veintidós años operando excavadora y lee la tierra a través del cucharón. Nina, nuestra tubera, que pasa todo el día en el fondo de la zanja. Dee, aprendiz de segundo año, que se fija en todo lo que hacemos. Marco, nuestro superintendente, con la ciudad y el dueño los dos en su teléfono. Y Jordan, nuestro gerente de seguridad, que me firma la verificación en campo.`,
        sb: { visual: 'Siete tarjetas de personajes con avatares ilustrados, nombre, puesto y una frase.', search: 'construction worker portrait hard hat (Content Library photo characters)', build: 'Rise: cuadrícula Flashcard o Image & Text x7. Storyline: estados de personaje para cada uno.' } },

      { type: 'quote', speaker: 'nina', mood: 'calm',
        text: `Yo soy la que está en el fondo. Confío en quien revisó el hoyo esa mañana. Que valga la pena.`,
        narration: `Acuérdate de eso. Nina no lee las paredes desde allá abajo. Confía en que tú lo hiciste.` },

      { type: 'process', title: 'Cómo funciona cada módulo',
        steps: [
          { title: 'Decide primero', body: `La mayoría de las lecciones empiezan con una decisión que tienes que tomar. Vas a fallar algunas. Es a propósito: el error es donde empieza el aprendizaje.` },
          { title: 'Ve la regla detrás', body: `Después de decidir, ves el porqué. Las citas de la Subparte P aparecen como comprobantes, no como sermones.` },
          { title: 'Llévate algo para el lunes', body: `Cada módulo termina con algo que puedes usar en la obra: una lista de verificación, una tarjeta de campo, palabras para una conversación difícil.` },
          { title: 'Demuéstralo en una zanja real', body: `Tu gerente de seguridad te ve hacerlo de verdad antes de que te designen.` }
        ],
        narration: `Cada módulo funciona igual. Primero decides. Luego ves la regla detrás. Luego te llevas algo que puedes usar el lunes. Y al final, lo demuestras en una zanja real.`,
        sb: { build: 'Rise: bloque Process, 4 pasos, un ícono por paso.' } },

      { type: 'coursemap',
        narration: `Aquí está el mapa. Diez módulos y un examen final, unas seis horas en total. El curso guarda dónde te quedaste, así que puedes hacer un módulo a la hora de la comida y seguir con el siguiente mañana.`,
        sb: { visual: 'Cronograma del trabajo de sitio en Riverside: los módulos como fases de la excavación.', search: 'construction schedule timeline', build: 'Rise: bloque Timeline o Process generado a partir de la lista de módulos.' } },

      { type: 'accordion',
        items: [
          { title: 'Tiempo y marcador', body: `Unas 6 horas en 11 partes. Los módulos duran de 15 a 50 minutos. El curso recuerda dónde te quedaste.` },
          { title: '¿Ya lo sabes? Salta la lección', body: `Algunas lecciones empiezan con una prueba corta para saltar la lección. Contesta todas bien y esa lección queda terminada. Aquí la experiencia cuenta.` },
          { title: 'Repasos de conocimientos', body: `De 3 a 5 preguntas de práctica después de los Módulos 1 al 8. No cuentan para la calificación. La retroalimentación te dice el porqué y cita la regla.` },
          { title: 'Examen final', body: `40 preguntas, casi todas escenarios de Riverside. Necesitas 80% <b>y los 8 puntos críticos</b>, como protección a 5 pies, medio de salida a no más de 25 pies y parar el trabajo. 3 intentos.` },
          { title: 'Verificación en campo', body: `Tu gerente de seguridad te ve revisar las localizaciones, clasificar el suelo, escoger y verificar un sistema de protección, inspeccionar una zanja, repasar el plan de emergencia y dar una charla para parar el trabajo. Ocho puntos.` },
          { title: 'Lo que significa el certificado', body: `Dice que terminaste la parte de conocimientos. <b>No</b> te hace la persona competente. Eso lo hace tu empleador, después de la verificación en campo.` }
        ],
        narration: `Abre estas secciones cuando quieras los detalles. La que hay que leer dos veces es la última. El certificado no te hace la persona competente. Eso lo hace tu empleador, después de que tu gerente de seguridad te firme la verificación en campo.` },

      { type: 'callout', variant: 'warning', title: 'El certificado no es la designación',
        body: `Eres la persona competente cuando se cumplen dos cosas: puedes identificar peligros existentes y previsibles, y tu empleador te dio autoridad para arreglarlos de inmediato. Este curso construye lo primero. La verificación en campo y tu empleador te dan lo segundo.`,
        cite: '1926.650(b)',
        narration: `Lo digo una vez más porque mucha gente se equivoca. Pasar un curso no te hace competente. Ver los peligros, y tener la autoridad para arreglarlos, sí.` },

      { type: 'download', title: 'Firma de verificación en campo',
        desc: `Las ocho cosas que tu gerente de seguridad te va a ver hacer en una excavación real. Revísala ahora para que nada te tome por sorpresa.`,
        file: 'jobaids/field-verification-signoff.html', pdf: 'jobaids/pdf/field-verification-signoff.pdf',
        narration: `Aquí está la hoja de verificación. Ocho puntos. Léela ahora, para que sepas hacia dónde vas.` },

      { type: 'callout', variant: 'monday', title: 'Antes del lunes',
        body: `Hazle dos preguntas a tu gerente de seguridad: quién firma tu verificación en campo, y qué vas a tener autoridad para parar, de dónde vas a poder sacar a la gente y en qué vas a poder gastar dinero una vez que te designen. Escribe las respuestas.`,
        narration: `Antes del lunes, hazle dos preguntas a tu gerente de seguridad. ¿Quién firma tu verificación en campo? ¿Y qué, exactamente, vas a poder parar, de dónde vas a poder sacar a la gente y en qué vas a poder gastar dinero una vez que te designen? Si puedes, que te lo den por escrito. Lo vas a necesitar en el Módulo 2.` }
    ] }
  ]
});
