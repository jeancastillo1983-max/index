/* ==========================================================================
   COURSE — Persona Competente en Aparejos e Izaje (Spanish edition of Rigging Competent Person): metadata, characters, story world and registration helpers.
   Every other content file calls COURSE.addModule / addMedia / addScene / setExam.
   Course-local interaction types (sling calculator, hitch selector, hand signals) live in content/blocks.js.
   ========================================================================== */
(function (root) {
  'use strict';
  var COURSE = {
    meta: {
      id: 'RCP-ES-2026',
      lang: 'es',
      title: 'Persona Competente en Aparejos e Izaje',
      subtitle: 'Aparejos, señales y la zona de izaje: lo que inspeccionas, lo que permites y cuándo paras la maniobra.',
      org: 'Upchurch',
      version: '1.0 (Nov 2026)',
      minutes: 270,
      audience: 'Capataces y líderes de cuadrilla que serán designados como personas competentes en aparejos e izajes con grúa en los proyectos de Upchurch',
      standards: ['29 CFR 1926.32(f) persona competente', '29 CFR 1926.251 Equipo de aparejo para el manejo de materiales',
                  '29 CFR 1926 Subparte CC (1926.1400–1442): 1926.1401, .1404, .1407–.1411, .1417–.1422, .1424, .1425, .1428, .1431',
                  'ASME B30.9 Slings', 'ASME B30.26 Rigging Hardware', 'ASME B30.10 Hooks', 'Diseño del curso: ANSI/ASSP Z490.1'],
      passRule: '80% en total, 100% en las preguntas críticas, 3 intentos',
      // TRADUCCIÓN PENDIENTE DE REVISIÓN LEGAL DEL CLIENTE (certificate wording — client legal review required)
      certificate: 'Persona Competente en Aparejos e Izaje: componente de conocimientos completado. Este certificado confirma únicamente que se completó la capacitación en línea. El titular no queda designado como persona competente hasta que se firme la verificación en campo del empleador y el empleador le otorgue la autoridad para tomar medidas correctivas inmediatas conforme a 29 CFR 1926.32(f). No califica al titular como señalero (29 CFR 1926.1428) ni como aparejador calificado (29 CFR 1926.1401).',
      disclaimer: 'Riverside Medical Office y todos los personajes de este curso son composiciones ficticias. No se nombra ningún incidente ni empresa reales.',
      filePrefix: 'Rigging-SignalPerson-ES',
      examMinutes: 20,
      program: 'Programa de persona competente',
      durationLabel: '4.5 horas',
      homeFacts: [['4.5 horas', 'a tu ritmo, 10 partes'], ['10–35 min', 'por módulo, con marcador'], ['80% + 100%', 'en total + preguntas críticas'], ['Firma en campo', 'antes de la designación']],
      fieldNote: 'Aprobar el examen es la mitad de conocimientos. Tu gerente de seguridad firma la mitad de campo en un izaje real antes de que te designen.',
      certPrefix: 'RCP',
      certStandards: '29 CFR 1926.32(f) · 1926.251 · Subparte CC · ASME B30.9 / B30.10 / B30.26',
      examFormats: 'Opción múltiple con escenarios · selecciona todas las que apliquen · encuéntralo en una escena de izaje · un cálculo de tensión de eslinga · pon los pasos en orden',
      passNote: 'Recuerda: no quedas designado como persona competente en aparejos hasta que tu gerente de seguridad firme la verificación en campo.',
      fieldTitle: 'Firma de la verificación en campo',
      fieldSub: 'La completa tu gerente de seguridad en un izaje real',
      fieldHow: 'Aprobar el examen es la mitad de conocimientos. Tu gerente de seguridad firma la mitad de campo en un izaje real antes de que te designen.',
      fieldLead: 'El curso en línea es la mitad de conocimientos. Tu gerente de seguridad te observa hacer estas ocho cosas en izajes reales y marca cada una como observada, aprobada o por repetir, con la fecha y su firma. Quedas designado solo después de que esto se firme y tu empleador te otorgue la autoridad para tomar medidas correctivas inmediatas (29 CFR 1926.32(f)).',
      fieldHero: 'img_m8_hero',
      fieldForm: { title: 'Firma de la verificación en campo (para imprimir)', desc: 'Una página. Ocho puntos observados en izajes reales, cada uno marcado como observado, aprobado o por repetir, con fecha y firma.', file: 'jobaids/field-verification-signoff.html', pdf: 'jobaids/pdf/field-verification-signoff.pdf' },
      fieldVerification: [
        ['Hace la inspección de aparejos antes del turno (eslingas, grilletes, ganchos) y retira de servicio y etiqueta un artículo dañado o sin etiqueta de identificación', 'Módulo 4'],
        ['Verifica el peso y el centro de gravedad de una carga real, incluido el aparejo, antes de izarla', 'Módulo 2'],
        ['Revisa el plan de aparejo de la cuadrilla para dos izajes reales: eslinga, enganche, herrajes y tensión de la eslinga al ángulo real', 'Módulos 2 y 3'],
        ['Recorre la zona de izaje: barricadas del radio de giro, distancia a las líneas eléctricas (20 pies / Tabla A) y medidas contra la invasión de la distancia mínima, zona de caída de la carga y ruta de la carga', 'Módulo 6'],
        ['Confirma que la documentación de calificación del señalero esté en la obra y que el método de señales esté definido y probado antes del izaje', 'Módulo 5'],
        ['Dirige una reunión antes del izaje: peso, aparejo, señales, quién puede parar, regla de pérdida de comunicación', 'Módulo 7'],
        ['Detiene un izaje o corrige una condición insegura y explica por qué (se acepta un juego de roles con el gerente de seguridad)', 'Módulos 1 y 7'],
        ['Revisa los registros de la cuadrilla: quién es aparejador calificado y para qué tareas, documentación de los señaleros, capacitación', 'Módulo 7']
      ]
    },

    project: {
      name: 'Riverside Medical Office',
      summary: 'Estructura de acero de 4 pisos, losa compuesta sobre deck metálico con concreto, techo TPO de poca pendiente. Trabajo con grúa todos los días.',
      facts: [
        ['Estructura', 'Acero estructural, deck metálico compuesto, losas coladas en sitio'],
        ['Altura', '4 pisos, 14 pies de piso a piso'],
        ['Grúas', 'Grúa móvil hidráulica de 90 toneladas en el lote este; manipulador telescópico para izajes pequeños'],
        ['Izajes de esta fase', 'Acero del techo y soportes (dunnage) de la pantalla, una unidad de techo (RTU) de 6,800 libras, paneles unitizados de muro cortina, atados de varilla'],
        ['Líneas aéreas', 'Línea de distribución de 13.8 kV a lo largo de River Road, lado norte de la obra'],
        ['Programa', '2 semanas de atraso por un retraso en la entrega del acero'],
        ['Ritmo', 'Reunión de arranque a las 6:30 a. m.; reunión antes del izaje con la grúa a las 6:45']
      ]
    },

    characters: {
      ray:   { id: 'ray',   name: 'Ray',   role: 'Capataz, 28 años en el oficio',
               carries: 'Ha aparejado más izajes que nadie en la obra. "Pásala por encima de ellos, nomás es un segundo." Al final cambia de opinión.',
               hat: 'white', look: 'barba canosa, lentes de sol en el ala del casco' },
      tasha: { id: 'tasha', name: 'Tasha', role: 'Líder de cuadrilla, recién designada persona competente en aparejos',
               carries: 'Te representa a ti y narra el curso. Inspecciona, aprueba, para maniobras, a veces se equivoca y recibe resistencia.',
               hat: 'white', look: 'calcomanía naranja en el casco, trenzas' },
      dee:   { id: 'dee',   name: 'Dee',   role: 'Aprendiz de segundo año',
               carries: 'Maneja cabos guía y está aprendiendo a aparejar. Se fija en lo que hace la cuadrilla, no en lo que dicen las reglas.',
               hat: 'green', look: 'joven, protección auditiva al cuello' },
      marco: { id: 'marco', name: 'Marco', role: 'Superintendente',
               carries: 'Lo presionan el programa, el dueño y el dinero. Responde al argumento correcto.',
               hat: 'white', look: 'camisa de cuello, radio, lentes' },
      safety:{ id: 'safety', name: 'Jordan', role: 'Gerente de seguridad',
               carries: 'Firma tu verificación en campo. Respalda la parada cuando importa.', hat: 'blue', look: 'tableta' },
      bev:   { id: 'bev',   name: 'Bev',   role: 'Operadora de grúa, 24 años en la cabina',
               carries: 'Tranquila, precisa, y tiene la última palabra sobre si el gancho se mueve. Para con la señal de parar de cualquier persona.',
               hat: 'white',
               look: { base: 'marco', skin: '#E3B38E', hair: '#B9B3AA', hat: '#F4F6F7', shirt: '#3D4E5E', vest: '#F7893B', bg: '#F3E1C7' } },
      andre: { id: 'andre', name: 'Andre', role: 'Señalero calificado',
               carries: 'Una sola voz hacia el operador de la grúa. Se sabe las señales de memoria y no se cohíbe para ordenar parar todo.',
               hat: 'orange',
               look: { base: 'narrator', skin: '#6B4430', hair: '#1E1510', hat: '#F26B1D', shirt: '#24313D', vest: '#C6E23A', bg: '#FFE3B8' } },
      nico:  { id: 'nico',  name: 'Nico',  role: 'Herrero conector',
               carries: 'Asienta el acero en lo alto de la estructura. Necesita la carga controlada, no "más o menos".',
               hat: 'navy',
               look: { base: 'dee', skin: '#A86F4C', hair: '#2B1D14', hat: '#2E4A73', shirt: '#6B4A2E', vest: '#C6E23A', bg: '#D6E4F0' } },
      narrator: { id: 'narrator', name: 'Cuadrilla', role: 'Narrador', carries: '', hat: 'none', look: '' }
    },

    /* Module order is fixed; files register into these slots. */
    order: ['m0', 'm1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8'],
    outline: [
      { id: 'm0', num: 0, title: 'Para empezar: por qué tú, por qué ahora', minutes: 10, build: 'Rise' },
      { id: 'm1', num: 1, title: 'La persona competente en un izaje: tu autoridad y tu deber', minutes: 25, build: 'Rise + Storyline' },
      { id: 'm2', num: 2, title: 'Revisa la carga: peso, centro de gravedad, ángulos de eslinga', minutes: 35, build: 'Storyline' },
      { id: 'm3', num: 3, title: 'Aprueba el aparejo: eslingas, enganches y herrajes', minutes: 30, build: 'Storyline + Rise' },
      { id: 'm4', num: 4, title: 'Tu inspección diaria: en servicio o fuera de servicio', minutes: 35, build: 'Storyline' },
      { id: 'm5', num: 5, title: 'Señales y comunicación en tu izaje', minutes: 25, build: 'Storyline' },
      { id: 'm6', num: 6, title: 'Controla la zona de izaje', minutes: 35, build: 'Storyline' },
      { id: 'm7', num: 7, title: 'Dirigir a la cuadrilla: planes, presión y detener el trabajo', minutes: 35, build: 'Rise + Storyline' },
      { id: 'm8', num: 8, title: 'Prueba final práctica: un día de izajes como persona competente', minutes: 20, build: 'Storyline' },
      { id: 'exam', num: 'Exam', title: 'Evaluación final', minutes: 20, build: 'LMS / Storyline quiz' }
    ],

    modules: [],
    media: {},
    scenes: {},
    exam: null,
    blockTypes: {},     // course-local block types (content/blocks.js)

    addModule: function (m) {
      var i = this.modules.findIndex(function (x) { return x.id === m.id; });
      if (i >= 0) this.modules[i] = m; else this.modules.push(m);
      var order = this.order;
      this.modules.sort(function (a, b) { return order.indexOf(a.id) - order.indexOf(b.id); });
      return m;
    },
    addMedia: function (map) { Object.assign(this.media, map); },
    addScene: function (id, scene) { scene.id = id; this.scenes[id] = scene; },
    audio: {},          // clipKey → [src, seconds]  (generated: content/audio.js)
    addAudio: function (map) { Object.assign(this.audio, map); },
    setExam: function (exam) { this.exam = exam; },
    getModule: function (id) { return this.modules.find(function (m) { return m.id === id; }) || null; }
  };
  root.COURSE = COURSE;
})(typeof window !== 'undefined' ? window : globalThis);
