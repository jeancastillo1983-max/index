/* ==========================================================================
   COURSE — Persona Competente en Escaleras de Mano y Escaleras Fijas (Spanish edition of Ladders & Stairways Competent Person, 29 CFR 1926 Subpart X).
   Metadata, characters, story world and registration helpers.
   Every other content file calls COURSE.addModule / addMedia / addScene / setExam.
   ========================================================================== */
(function (root) {
  'use strict';
  var COURSE = {
    meta: {
      id: 'LADCP-ES-2026',
      lang: 'es',
      title: 'Persona Competente en Escaleras de Mano y Escaleras Fijas',
      subtitle: 'Tú apruebas el armado, lo regresas o paras el trabajo. La cuadrilla sube cuando tú das el visto bueno.',
      org: 'Upchurch',
      version: '2.0 (Nov 2026)',
      minutes: 75,
      audience: 'Capataces, líderes de cuadrilla y personas competentes que planean el acceso, inspeccionan escaleras de mano y escaleras fijas, capacitan a la cuadrilla y paran el trabajo inseguro',
      standards: ['29 CFR 1926.32(f) (persona competente)', '29 CFR 1926 Subparte X (1926.1050–1926.1060)',
                  'ANSI A14.1 / A14.2 / A14.5 (clasificaciones de carga de escaleras portátiles)', 'Diseño del curso: ANSI/ASSP Z490.1'],
      passRule: '80% en total, 100% en las preguntas críticas, 3 intentos',
      // TRADUCCIÓN PENDIENTE DE REVISIÓN LEGAL DEL CLIENTE (certificate wording — client legal review required)
      certificate: 'Persona Competente en Escaleras de Mano y Escaleras Fijas: componente de conocimientos completado. Este certificado confirma únicamente que se completó la capacitación en línea. El titular no queda designado como persona competente en escaleras de mano y escaleras fijas hasta que se firme la verificación en campo del empleador y el empleador le otorgue la autoridad para tomar medidas correctivas inmediatas conforme a 29 CFR 1926.32(f).',
      disclaimer: 'Riverside Medical Office y todos los personajes de este curso son composiciones ficticias. No se nombra ningún incidente ni empresa reales.',
      filePrefix: 'Ladders-Stairways-ES',
      examMinutes: 10,
      program: 'Programa de personas competentes',
      certPrefix: 'LADCP-ES',
      certStandards: '29 CFR 1926.32(f) · Subparte X (1926.1050–1060) · ANSI A14',
      passNote: 'Lo que sigue: el gerente de seguridad te observa hacer las tareas de persona competente en una obra activa. Quedas designado o designada solo después de que se firme esa verificación en campo.',
      fieldTitle: 'Firma de la verificación en campo',
      fieldSub: 'La llena el gerente de seguridad en una obra activa, antes de la designación',
      fieldHero: 'img_m4_hero',
      fieldLead: 'El curso en línea es la mitad de conocimientos. El gerente de seguridad te observa hacer estas siete tareas de persona competente en una obra real y marca cada una como observada, aprobada o por repetir, con la fecha y una firma. Quedas designado o designada solo después de que se firme y tu empleador te dé la autoridad para tomar medidas correctivas inmediatas.',
      fieldForm: { title: 'Firma de la verificación en campo (para imprimir)', desc: 'Una página. Siete tareas de persona competente, cada una marcada como observada, aprobada o por repetir, con fecha y firmas.', file: 'jobaids/field-verification-signoff.html', pdf: 'jobaids/pdf/field-verification-signoff.pdf' },
      durationLabel: '75 min',
      homeFacts: [['75 min', 'a tu ritmo, 4 módulos + examen'], ['15–20 min', 'por módulo, con marcador'], ['80% + 100%', 'en total + preguntas críticas'], ['Firma en campo', 'antes de la designación']],
      fieldNote: 'Pasar el examen es la mitad de conocimientos. El gerente de seguridad firma la mitad de campo antes de tu designación.',
      fieldVerification: [
        ['Planea el acceso de un área de trabajo real: escalera fija o de mano en cada desnivel de 19 pulgadas, un punto de acceso despejado y suficiente acceso para el tamaño de la cuadrilla y el tránsito', 'Módulo 1'],
        ['Audita una escalera fija en uso o en construcción y corrige lo que no cumple (barandas, pasamanos, descansos, bandejas, escalones despejados)', 'Módulo 2'],
        ['Verifica el armado de una escalera de extensión (tipo y clasificación de carga, 1:4, 3 pies por encima o agarradera, asegurada, apoyo, área despejada) y lo aprueba o lo corrige', 'Módulo 3'],
        ['Inspecciona una escalera portátil, le pone la etiqueta "No usar" a una, la retira y la anota en el registro', 'Módulo 4'],
        ['Corrige en el momento un uso inseguro de escalera de mano o escalera fija, incluso de la cuadrilla de un subcontratista (se acepta un juego de roles con el gerente de seguridad)', 'Módulos 3 y 4'],
        ['Da la capacitación de 10 minutos sobre escaleras de mano y escaleras fijas a un miembro de la cuadrilla, cubriendo 1926.1060(a)(1)(i)–(v)', 'Módulo 4'],
        ['Llena el registro de capacitación de ese miembro de la cuadrilla, listo para archivar', 'Módulo 4']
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
      { id: 'm1', num: 1, title: 'Tu autoridad y el plan de acceso', minutes: 15, build: 'Rise + Storyline' },
      { id: 'm2', num: 2, title: 'Auditar escaleras fijas', minutes: 15, build: 'Storyline + Rise' },
      { id: 'm3', num: 3, title: 'Aprueba el armado o regrésalo', minutes: 20, build: 'Storyline' },
      { id: 'm4', num: 4, title: 'Inspecciona, etiqueta, capacita y para el trabajo', minutes: 15, build: 'Storyline + Rise' },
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
