/* ==========================================================================
   COURSE — Escaleras de mano y escaleras fijas (Spanish edition of Ladders & Stairways, 29 CFR 1926 Subpart X).
   Metadata, characters, story world and registration helpers.
   Every other content file calls COURSE.addModule / addMedia / addScene / setExam.
   ========================================================================== */
(function (root) {
  'use strict';
  var COURSE = {
    meta: {
      id: 'LADST-ES-2026',
      lang: 'es',
      title: 'Escaleras de mano y escaleras fijas',
      subtitle: 'Cada subida empieza abajo: el armado, las escaleras y la decisión que tomas antes de que alguien suba.',
      org: 'Upchurch',
      version: '1.0 (Nov 2026)',
      minutes: 75,
      audience: 'Todos los trabajadores de campo que usan escaleras de mano y escaleras fijas, y los capataces y personas competentes que los capacitan e inspeccionan',
      standards: ['29 CFR 1926 Subparte X (1926.1050–1926.1060)', '29 CFR 1926.32(f) (persona competente)',
                  'ANSI A14.1 / A14.2 / A14.5 (clasificaciones de carga de escaleras portátiles)', 'Diseño del curso: ANSI/ASSP Z490.1'],
      passRule: '80% en total, 100% en las preguntas críticas, 3 intentos',
      // TRADUCCIÓN PENDIENTE DE REVISIÓN LEGAL DEL CLIENTE (certificate wording — client legal review required)
      certificate: 'Escaleras de mano y escaleras fijas: componente de conocimientos completado. Este certificado confirma únicamente que se completó la capacitación en línea. La capacitación sobre escaleras conforme a 29 CFR 1926.1060 queda completa cuando una persona competente también haya observado en la obra al trabajador armar, inspeccionar y subir una escalera, y haya firmado la verificación en campo.',
      disclaimer: 'Riverside Medical Office y todos los personajes de este curso son composiciones ficticias. No se nombra ningún incidente ni empresa reales.',
      filePrefix: 'Ladders-Stairways-ES',
      examMinutes: 10,
      program: 'Programa de seguridad en campo',
      fieldKicker: 'Registro de capacitación',
      certPrefix: 'LADST-ES',
      certStandards: '29 CFR 1926 Subparte X (1926.1050–1926.1060) · ANSI A14',
      passNote: 'Lo que sigue: una persona competente te observa armar, inspeccionar y subir una escalera en la obra, y firma tu verificación en campo.',
      fieldTitle: 'Verificación en campo: escaleras de mano y escaleras fijas',
      fieldSub: 'Observada en una obra activa por una persona competente',
      fieldHero: 'img_m4_hero',
      fieldLead: 'El curso en línea es la mitad de conocimientos. Una persona competente (tu capataz o el gerente de seguridad) te observa hacer estas seis cosas en la obra y marca cada una como observada, aprobada o por repetir, con la fecha y una firma. El punto 6 es para los capataces que capacitan cuadrillas.',
      fieldForm: { title: 'Charla de escaleras y registro de capacitación (para imprimir)', desc: 'Dos páginas: el guion de la charla de 10 minutos y el registro de capacitación con el armado, la inspección y la subida observados, firmado por la persona competente.', file: 'jobaids/ladder-talk-training-record.html', pdf: 'jobaids/pdf/ladder-talk-training-record.pdf' },
      durationLabel: '75 min',
      homeFacts: [['75 min', 'a tu ritmo, 4 módulos + examen'], ['15–20 min', 'por módulo, con marcador'], ['80% + 100%', 'en total + preguntas críticas'], ['En campo', 'armar, inspeccionar, subir']],
      fieldNote: 'Pasar el examen es la mitad de conocimientos. Una persona competente te observa armar, inspeccionar y subir una escalera en la obra, y firma la mitad de campo.',
      fieldVerification: [
        ['Escoge la escalera correcta para una tarea real: tipo, largo, clasificación de carga y material (no conductora cerca de partes energizadas)', 'Módulo 1'],
        ['Recorre una escalera fija e identifica barandas de escalera, pasamanos y barandales de descanso que faltan, y escaleras de bandejas sin rellenar', 'Módulo 2'],
        ['Arma una escalera de extensión a 1:4, 3 pies por encima del descanso, asegurada, con la base y la parte de arriba despejadas', 'Módulo 3'],
        ['Sube y baja de frente a la escalera, con al menos una mano en ella todo el tiempo, sin cargar nada que le quite el equilibrio', 'Módulo 3'],
        ['Inspecciona una escalera portátil y la deja en servicio o le pone la etiqueta "No usar" y la retira, según corresponda', 'Módulo 4'],
        ['(Capataces) Da la charla de escaleras a un miembro de la cuadrilla y llena el registro de capacitación', 'Módulo 4']
      ]
    },

    project: {
      name: 'Riverside Medical Office',
      summary: 'Edificio de consultorios médicos de 4 pisos, de acero y concreto, ahora en la fase de acabados interiores.',
      facts: [
        ['Estructura', 'Acero estructural, deck metálico compuesto, losas coladas en sitio (estructura terminada)'],
        ['Fase', 'Acabados interiores: tablaroca en los niveles 1 a 3, instalaciones (MEP) en bruto en el nivel 4'],
        ['Altura', '4 pisos, 14 pies de piso a piso; acceso al techo por una escalera fija hasta una escotilla'],
        ['Escaleras', 'Escalera 1 permanente (terminada); escalera 2 de bandejas de acero, todavía sin el relleno de concreto'],
        ['Programa', '2 semanas de atraso; inspecciones para la entrega antes de la temporada de gripe'],
        ['Cuadrilla', 'Unas 40 personas adentro en un día pesado: tablaroqueros, electricistas, plomeros, instaladores de rociadores'],
        ['Ritmo', 'Reunión de arranque a las 6:30 a. m. en el vestíbulo del nivel 1']
      ]
    },

    characters: {
      tasha: { id: 'tasha', name: 'Tasha', role: 'Líder de cuadrilla y persona competente',
               carries: 'Te representa a ti. Narra, toma las decisiones, capacita a la cuadrilla y a veces se equivoca.',
               hat: 'white', look: 'calcomanía naranja de PC en el casco, trenzas' },
      ray:   { id: 'ray',   name: 'Ray',   role: 'Capataz, 28 años en el oficio',
               carries: 'Se sabe el trabajo de memoria y se brinca pasos que cree "haberse ganado". La voz de "siempre ha salido bien".',
               hat: 'white', look: 'barba canosa, lentes de sol en el ala del casco' },
      dee:   { id: 'dee',   name: 'Dee',   role: 'Aprendiz de segundo año',
               carries: 'Copia lo que hace la cuadrilla. Sube por la escalera cargando más de lo que debería.',
               hat: 'green', look: 'joven, protección auditiva al cuello' },
      marco: { id: 'marco', name: 'Marco', role: 'Superintendente',
               carries: 'La presión del programa y del dueño. Responde al argumento correcto.',
               hat: 'white', look: 'camisa de cuello, radio, lentes' },
      nate:  { id: 'nate',  name: 'Nate',  role: 'Capataz de tablaroca (subcontratista), cuadrilla de 12',
               carries: 'Rápido y buena onda, y su cuadrilla recarga las escaleras de tijera contra la pared cuando nadie los ve.',
               hat: 'yellow', look: 'casco amarillo, radio, camisa de trabajo de cuello' },
      rosa:  { id: 'rosa',  name: 'Rosa',  role: 'Electricista oficial, instalaciones en bruto',
               carries: 'Sabe exactamente por qué una escalera de aluminio nunca se acerca a un tablero energizado.',
               hat: 'orange', look: 'casco naranja, protección auditiva al cuello' },
      safety:{ id: 'safety', name: 'Jordan', role: 'Gerente de seguridad',
               carries: 'Firma la verificación en campo.', hat: 'blue', look: 'tableta' },
      narrator: { id: 'narrator', name: 'Cuadrilla', role: 'Narrador', carries: '', hat: 'none', look: '' }
    },

    /* Module order is fixed; files register into these slots. */
    order: ['m1', 'm2', 'm3', 'm4'],
    outline: [
      { id: 'm1', num: 1, title: 'Para subir: el acceso y la escalera correcta', minutes: 15, build: 'Rise + Storyline' },
      { id: 'm2', num: 2, title: 'Escaleras fijas: barandas, descansos y escaleras de bandejas', minutes: 15, build: 'Storyline + Rise' },
      { id: 'm3', num: 3, title: 'Ármala bien, súbela bien', minutes: 20, build: 'Storyline' },
      { id: 'm4', num: 4, title: 'Inspecciona, etiqueta y capacita a la cuadrilla', minutes: 15, build: 'Storyline + Rise' },
      { id: 'exam', num: 'Exam', title: 'Evaluación final', minutes: 10, build: 'LMS / cuestionario de Storyline' }
    ],

    modules: [],
    media: {},
    scenes: {},
    exam: null,

    addModule: function (m) {
      var i = this.modules.findIndex(function (x) { return x.id === m.id; });
      if (i >= 0) this.modules[i] = m; else this.modules.push(m);
      var order = this.order;
      this.modules.sort(function (a, b) { return order.indexOf(a.id) - order.indexOf(b.id); });
      return m;
    },
    addMedia: function (map) { Object.assign(this.media, map); },
    addScene: function (id, scene) { scene.id = id; this.scenes[id] = scene; },
    audio: {},
    addAudio: function (map) { Object.assign(this.audio, map); },
    setExam: function (exam) { this.exam = exam; },
    getModule: function (id) { return this.modules.find(function (m) { return m.id === id; }) || null; }
  };

  /* Course-specific avatars (art.js draws them from an existing base; no engine edits). */
  COURSE.characters.nate.look = { base: 'marco', skin: '#8D5A3B', hair: '#1E1A17', hat: '#FFC629', shirt: '#4A5B6C', vest: '#C6E23A', bg: '#F3E3B5' };
  COURSE.characters.rosa.look = { base: 'dee', skin: '#C68B5E', hair: '#4A2E1E', hat: '#F26B1D', shirt: '#2E4A73', vest: '#C6E23A', bg: '#D6E6F5' };

  root.COURSE = COURSE;
})(typeof window !== 'undefined' ? window : globalThis);
