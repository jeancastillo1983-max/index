/* ==========================================================================
   Module 0 — Start here: why you, why now (10 min · Rise)
   Objectives: why the rigging competent person decides how most lifts end;
   how designation works (this knowledge course + the safety manager's field
   verification + the employer's grant of authority, 1926.32(f)).
   Spanish edition (rigging-signal-person-es).
   ========================================================================== */
COURSE.addModule({
  id: 'm0', num: 0, title: 'Empieza aquí: por qué tú, por qué ahora', minutes: 10,
  build: 'Rise',
  tagline: 'Te nombraron a ti: el que lo ve primero y lo detiene más rápido.',
  hero: 'img_m0_hero',
  objectives: [
    'Explicar por qué la persona competente en aparejos es la última revisión antes de que se mueva el gancho.',
    'Describir cómo funciona la designación: este curso de conocimientos, la verificación en campo del gerente de seguridad y la autoridad que te da el empleador para tomar medidas correctivas de inmediato.'
  ],
  citations: ['1926.32(f)', '1926.251(a)(6)', '1926.1428(a)', '1926.1401'],
  kc: false,
  lessons: [

    /* ------------------------------------------------------------------ */
    { id: 'm0-l1', title: 'Por qué tú, en cada izaje', minutes: 5, blocks: [
      { type: 'hero', kicker: 'Módulo 0 · Empieza aquí', title: 'Por qué tú, por qué ahora',
        text: `Te nombraron persona competente en aparejos. Tú ves el peligro primero, y tienes permiso para arreglarlo. Diez minutos sobre lo que eso significa.`,
        media: 'img_m0_hero',
        narration: `Bienvenido otra vez a Riverside. Alguien miró a esta cuadrilla y decidió que tú eres quien revisa los aparejos y controla la zona del izaje. Hablemos de por qué eso importa, y de por qué te toca a ti.`,
        sb: { visual: 'Foto a sangre completa: grúa móvil izando acero en una estructura, la cuadrilla lejos de la carga, con todo su equipo de protección personal.', search: 'mobile crane steel beam lift construction', build: 'Rise: página de portada + bloque de banner con imagen superpuesta.' } },

      { type: 'quote', speaker: 'ray', mood: 'pushback',
        text: `He colgado más acero que diapositivas tiene este curso. Engánchalo, ponle el cabo guía y súbelo.`,
        narration: `Ese es Ray, nuestro capataz. Veintiocho años. En lo del acero no se equivoca.` },
      { type: 'quote', speaker: 'tasha', mood: 'calm',
        text: `Engánchalo, ponle el cabo guía y súbelo. Y alguien revisa el equipo, el peso y quién está debajo, todos los días. Ahora ese alguien soy yo.`,
        narration: `Soy Tasha, líder de cuadrilla, y me acaban de nombrar persona competente en aparejos en esta obra. Te voy a guiar. Ray tiene las manos. Este curso trata de las decisiones.` },

      { type: 'poll', id: 'm0-poll-stop',
        question: `Sé honesto. En el último mes, ¿cuántas maniobras viste salir que tú habrías detenido si la decisión fuera tuya?`,
        options: [
          { label: 'Ninguna', pct: 11 },
          { label: 'Una o dos', pct: 38 },
          { label: 'Unas cuantas casi cada semana', pct: 35 },
          { label: 'Más de las que puedo contar', pct: 16 }
        ],
        note: `Resultados de compañeros preparados para este curso. La mayoría de las personas competentes nuevas cae en el medio. Todas esas maniobras aguantaron. Esa vez.`,
        narration: `Escoge la verdadera, no la que se ve bien. Nadie ve tu respuesta más que tú.`,
        sb: { visual: 'Cuatro botones grandes para tocar; después de elegir aparece una gráfica de barras animada.', search: 'construction foreman thinking crane', build: 'Storyline: elegir una opción de forma libre, sin calificación. La capa de resultados muestra barras fijas 11/38/35/16. Se guarda la variable Poll_M0 para el repaso final del M8.' } },

      { type: 'text', heading: 'Qué sale mal en un izaje',
        body: [`Las cargas casi nunca se caen porque la grúa sea débil. Se caen porque el peso fue un cálculo al tanteo, el ángulo estaba muy plano, la eslinga estaba cortada, dos personas dieron señales o alguien se paró debajo.`,
               `Todo eso se puede detectar en el suelo, antes de que se mueva el gancho. Ese es tu trabajo ahora.`],
        narration: `Cuando una maniobra sale mal, casi nunca es la grúa. Es un peso adivinado, un ángulo muy plano, una eslinga cortada o alguien debajo. Todo eso se puede detectar en el suelo.` },

      { type: 'text', heading: 'Por qué importa la persona competente en un izaje',
        body: [`Cada día antes de usarlas, una <b>persona competente designada por el empleador</b> inspecciona cada eslinga y sus sujeciones, y retira de servicio de inmediato las que estén dañadas. <cite>1926.251(a)(6)</cite>`,
               `Además ves los peligros que vienen, no solo los que tienes enfrente, y tienes autoridad para corregirlos rápido. <cite>1926.32(f)</cite>`],
        narration: `Dos cosas te hacen diferente. Tú haces la inspección diaria de las eslingas. Y ves lo que viene, con la autoridad para corregirlo primero.` },

      { type: 'callout', variant: 'field-check', title: 'Revisión en campo',
        body: `Piensa en la última maniobra en tu obra. ¿Quién inspeccionó las eslingas esa mañana? ¿Quién sabía el peso? ¿Quién la habría detenido, y sabía que podía hacerlo?`,
        input: true,
        narration: `Tómate un segundo. No la respuesta del libro. La última maniobra que de verdad viste.` },

      { type: 'video', media: 'vid_m0',
        caption: `Un video corto sobre los peligros de grúas y aparejos, de una fuente de seguridad confiable (video en inglés).`,
        watchFor: `Cuenta cuántos problemas pudo haber detectado una persona competente en el suelo antes del izaje.`,
        narration: `Mira este video y lleva la cuenta. ¿Cuántos de estos problemas pudo haber detectado alguien en el suelo antes de que se moviera el gancho?`,
        sb: { visual: 'Video de YouTube incrustado con imagen de portada y pie de foto.', search: 'n/a (web video)', build: 'Rise: Multimedia > bloque Embed (YouTube). Storyline: objeto web.' } },

      { type: 'continue', label: 'Conoce a la cuadrilla' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm0-l2', title: 'La cuadrilla, la obra y el camino a la designación', minutes: 5, blocks: [
      { type: 'mcq', id: 'm0-q-designated',
        question: `Pregunta rápida. Pasas el examen final de este curso el viernes. ¿Cuándo eres la persona competente en aparejos en Riverside?`,
        options: [
          { text: `El viernes en la tarde. El certificado lo hace oficial.`, correct: false, fb: `Todavía no. El certificado cubre solo la parte de conocimientos.` },
          { text: `Cuando Jordan firme tu verificación en campo en izajes reales y la empresa te dé autoridad para tomar medidas correctivas de inmediato.`, correct: true, fb: `Correcto. Conocimientos, luego la prueba en un izaje real, luego la autoridad.` },
          { text: `En cuanto Bev, la operadora, diga que sabes lo que haces.`, correct: false, fb: `La confianza de Bev importa en el izaje, pero la designación la decide el empleador.` }
        ],
        explain: `Una persona competente puede identificar peligros existentes y previsibles, y tiene autoridad para tomar medidas correctivas de inmediato. Este curso construye la primera parte. Tu empleador te da la segunda, después de la verificación en campo.`,
        cite: '1926.32(f)',
        narration: `Antes de explicarte cómo funciona la designación, adivina.`,
        sb: { build: 'Storyline: elegir una opción, capa de retroalimentación por opción, sin calificación. Rise: bloque Knowledge Check.' } },

      { type: 'text', heading: 'Riverside, temporada de izajes',
        body: [`La estructura de acero está por terminar. Luego vienen el acero del techo, una unidad de techo de 6,800 libras, paneles de muro cortina en cada piso y atados de varilla cada mañana.`,
               `Una grúa móvil de 90 toneladas en el lote este. Una línea de 13.8 kV a lo largo de River Road. Dos semanas de atraso.`],
        narration: `Riverside está en temporada de izajes. Acero del techo, una unidad de techo, muro cortina, varilla. Una grúa, una línea eléctrica en River Road y dos semanas de atraso.` },

      { type: 'charintro', characters: ['tasha', 'ray', 'dee', 'marco', 'safety', 'bev', 'andre', 'nico'],
        narration: `Conoce a la cuadrilla. Ray, capataz. Dee, nuestra aprendiz en los cabos guía. Marco, superintendente. Jordan, gerente de seguridad, que firma mi verificación en campo. Bev en el asiento de la grúa. Andre, nuestro señalero calificado. Y Nico, conectando acero allá arriba.`,
        sb: { visual: 'Ocho tarjetas de personajes con avatares ilustrados, nombre, puesto y una línea.', search: 'construction worker portrait hard hat', build: 'Rise: cuadrícula de tarjetas (Flashcard) o Image & Text ×8. Storyline: estados de los personajes.' } },

      { type: 'quote', speaker: 'bev', mood: 'calm',
        text: `Yo no veo lo que tú ves allá abajo. Revísalo antes de que me llegue, y dame una sola voz clara.`,
        narration: `Bev cuenta con que en el suelo detecten lo que ella no ve desde el asiento. Ahora esa eres tú.` },

      { type: 'process', title: 'Cómo llegas a ser la persona competente en aparejos',
        steps: [
          { title: '1. Apréndelo aquí', body: `Pesos, ángulos, aprobación de aparejos, inspección diaria, señales, la zona del izaje y cómo dirigir a la cuadrilla. Este curso es la mitad de conocimientos.` },
          { title: '2. Verificación en campo', body: `Jordan te observa hacer ocho cosas en izajes reales, como la inspección diaria y una parada, y marca cada una como observada, aprobada o por repetir, con fecha y firma.` },
          { title: '3. Autoridad de tu empleador', body: `La empresa te autoriza a tomar medidas correctivas de inmediato: etiquetar fuera de servicio el equipo, cambiar el plan, detener la maniobra. <cite>1926.32(f)</cite>` },
          { title: 'Lo que no te hace', body: `No te hace señalero: eso requiere las pruebas de un evaluador calificado. <cite>1926.1428(a)</cite> No te hace aparejador calificado de forma automática: eso lo juzga el empleador por separado. <cite>1926.1401</cite>` }
        ],
        narration: `Tres pasos. Lo aprendes aquí. Jordan lo verifica en izajes reales. La empresa te da la autoridad. Y nada de eso te hace señalero ni aparejador calificado.`,
        sb: { build: 'Rise: bloque Process, 4 pasos, un ícono por paso.' } },

      { type: 'coursemap',
        narration: `Aquí está el mapa. Ocho módulos y un examen final, unas cuatro horas y media. El curso guarda dónde te quedaste, así que puedes hacer un módulo a la hora de la comida.`,
        sb: { visual: 'Línea de tiempo de la temporada de izajes en Riverside: los módulos como fases de la obra.', search: 'construction schedule timeline', build: 'Rise: bloque Timeline/Process generado a partir de la lista de módulos.' } },

      { type: 'accordion',
        items: [
          { title: 'Tiempo y marcador', body: `Unas 4.5 horas en 10 partes. Los módulos duran de 10 a 35 minutos. El curso recuerda dónde te quedaste.` },
          { title: 'Repasos de conocimientos', body: `Preguntas de práctica al final de los Módulos 1 a 7. No cuentan para la calificación. La retroalimentación te dice por qué y te muestra la regla.` },
          { title: 'Examen final', body: `35 preguntas sobre Riverside. Necesitas 80% en total <b>y las 7 preguntas críticas</b>, como detener una maniobra insegura y la distancia a las líneas eléctricas. 3 intentos.` },
          { title: 'Verificación en campo', body: `Ocho puntos en izajes reales, firmados por tu gerente de seguridad. La hoja de aprobación para imprimir está en el módulo final.` },
          { title: 'Lo que significa el certificado', body: `Dice que terminaste la parte de conocimientos. <b>No</b> te designa. Te designan la verificación en campo firmada y la autoridad que te da tu empleador.` }
        ],
        narration: `Ábrelos cuando quieras los detalles. Lee el último dos veces.` },

      { type: 'callout', variant: 'warning', title: 'El certificado no es la designación',
        body: `Eres la persona competente cuando se cumplen dos cosas: puedes identificar peligros existentes y previsibles, y tu empleador te autorizó a corregirlos de inmediato. Este curso construye lo primero. La verificación en campo y tu empleador te dan lo segundo.`,
        cite: '1926.32(f)',
        narration: `Pasar un curso no te hace competente. Ver los peligros, y tener la autoridad para corregirlos, sí.` },

      { type: 'reflect', id: 'm0-reflect-pick',
        prompt: `¿Qué maniobra en tu obra ahora mismo te gustaría hacer diferente cuando seas la persona competente?`,
        placeholder: `p. ej., los atados de varilla que pasamos por encima del pasillo cada mañana…`,
        narration: `Una pregunta rápida antes de empezar. Es privada. Nadie la ve más que tú.` },

      { type: 'callout', variant: 'monday', title: 'Antes del lunes',
        body: `Hazle tres preguntas a tu gerente de seguridad: quién firma tu verificación en campo, qué vas a tener autoridad para detener o etiquetar fuera de servicio, y quién en la cuadrilla es aparejador calificado y para qué tareas. Anota las respuestas.`,
        narration: `Antes del lunes, hazle tres preguntas a tu gerente de seguridad. ¿Quién firma mi verificación en campo? ¿Qué puedo detener o etiquetar fuera de servicio? ¿Y quién es aparejador calificado y para qué?` }
    ] }
  ]
});
