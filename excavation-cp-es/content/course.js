/* ==========================================================================
   COURSE — Persona Competente en Excavaciones y Zanjas (Spanish edition of excavation-cp).
   Metadata, characters, story world and registration helpers.
   Every other content file calls COURSE.addModule / addMedia / addScene / setExam.
   ========================================================================== */
(function (root) {
  'use strict';
  var COURSE = {
    meta: {
      id: 'EXCP-ES-2026',
      lang: 'es',
      title: 'Persona Competente en Excavaciones y Zanjas',
      subtitle: 'Lee la tierra. Protege la zanja. Saca a todos antes de que se mueva la pared.',
      org: 'Upchurch',
      version: '1.0 (Nov 2026)',
      minutes: 360,
      audience: 'Capataces y líderes de cuadrilla que serán designados como personas competentes en excavaciones',
      standards: ['29 CFR 1926.32(f)', '29 CFR 1926 Subparte P (1926.650–652) y Apéndices A–F',
                  'Datos tabulados del fabricante para escudos y apuntalamiento', 'Diseño del curso: ANSI/ASSP Z490.1'],
      passRule: '80% en total, 100% en las preguntas críticas, 3 intentos',
      // TRADUCCIÓN PENDIENTE DE REVISIÓN LEGAL DEL CLIENTE (certificate wording — client legal review required)
      certificate: 'Persona Competente en Excavaciones y Zanjas: componente de conocimientos completado. Este certificado confirma únicamente que se completó la capacitación en línea. El titular no queda designado como persona competente hasta que se firme la verificación en campo del empleador y el empleador le otorgue la autoridad para tomar medidas correctivas inmediatas conforme a 29 CFR 1926.32(f) y 29 CFR 1926.650(b).',
      disclaimer: 'Riverside Medical Office y todos los personajes de este curso son composiciones ficticias. No se nombra ningún incidente ni empresa reales.',
      filePrefix: 'Excavation-CP-ES',
      examMinutes: 25,
      certPrefix: 'EXCP',
      certStandards: '29 CFR 1926.650(b) · Subparte P (1926.650–652) · Apéndices A–F',
      fieldHero: 'img_m6_hero',
      fieldVerification: [
        ['Confirma que la localización y las marcas de servicios públicos estén vigentes, y descubre una línea a mano con cuidado o con excavación por vacío antes de excavar con máquina cerca', 'Módulo 3'],
        ['Recorre una excavación abierta e identifica los peligros existentes y previsibles, incluidos el material excavado, el equipo, el agua y la atmósfera', 'Módulo 4'],
        ['Clasifica el suelo en una excavación real con al menos una prueba visual y una manual, y anota el resultado', 'Módulo 5'],
        ['Escoge un sistema de protección para una zanja real y muestra de dónde salen los datos del talud, el apuntalamiento o el escudo', 'Módulo 6'],
        ['Revisa una caja de zanja contra sus datos tabulados: profundidad máxima, tipo de suelo, colocación y espacio contra las paredes', 'Módulo 6'],
        ['Hace la inspección diaria de la excavación antes de empezar y después de una lluvia, y dice cuándo deben salir los trabajadores', 'Módulo 7'],
        ['Repasa el plan de emergencia por derrumbe de la obra y confirma los contactos y el equipo de rescate', 'Módulo 8'],
        ['Demuestra una conversación para parar el trabajo (se acepta un juego de roles con el gerente de seguridad)', 'Módulo 8']
      ]
    },

    project: {
      name: 'Riverside Medical Office',
      summary: 'Edificio médico de 4 pisos de acero estructural y concreto; el trabajo de sitio y de servicios públicos a su alrededor.',
      facts: [
        ['Edificio', 'Estructura de acero de 4 pisos, losa compuesta sobre deck metálico, losas coladas en sitio'],
        ['Cimentación', 'Zapatas aisladas y trabes de liga; foso del elevador 8 pies bajo la losa'],
        ['Servicios del sitio', 'Lateral pluvial a la bóveda de detención; lateral sanitario al colector de la ciudad bajo Riverside Avenue'],
        ['Conexión en la calle', 'Colector sanitario a 11 pies de profundidad en Riverside Ave; permiso de cierre de carril por un solo fin de semana'],
        ['Suelos', 'Arcilla firme en la mitad norte; relleno viejo y arena cerca de la calle; agua freática a unos 9 pies'],
        ['Programa', '2 semanas de atraso; la ventana del permiso de la ciudad para la conexión no se puede mover'],
        ['Rutina', 'Reunión de arranque a las 6:30 a. m.; primera inspección de la zanja antes de que alguien entre']
      ]
    },

    characters: {
      ray:   { id: 'ray',   name: 'Ray',   role: 'Capataz, 28 años en el oficio',
               carries: 'Ha excavado más zanja que nadie en la obra. "Nunca hemos tenido un derrumbe." Al final cambia de opinión.',
               hat: 'white', look: 'barba canosa, lentes oscuros en el ala del casco' },
      tasha: { id: 'tasha', name: 'Tasha', role: 'Líder de cuadrilla, recién designada persona competente en excavaciones',
               carries: 'Está en tu lugar. Toma decisiones, recibe presión y a veces se equivoca.',
               hat: 'white', look: 'calcomanía naranja de PC en el casco, trenzas' },
      dee:   { id: 'dee',   name: 'Dee',   role: 'Aprendiz de segundo año',
               carries: 'Se fija en lo que hace la cuadrilla, no en lo que dicen las reglas. La persona que proteges.',
               hat: 'green', look: 'joven, protección auditiva al cuello' },
      marco: { id: 'marco', name: 'Marco', role: 'Superintendente',
               carries: 'No es el villano. Programa, la ventana del permiso de la ciudad y dinero. Responde al argumento correcto.',
               hat: 'white', look: 'camisa con cuello, radio, lentes' },
      wes:   { id: 'wes',   name: 'Wes',   role: 'Operador de excavadora, 22 años en máquinas',
               carries: 'Lee la tierra con el cucharón. Rápido, orgulloso, tira el material excavado donde el giro es más corto.',
               hat: 'yellow', desc: 'bigote, camisa de franela bajo el chaleco',
               look: { base: 'luis', skin: '#C68E66', hair: '#4A3A2E', hat: '#FFC629', shirt: '#6B4E3A', vest: '#C6E23A', bg: '#F3E3B5' } },
      nina:  { id: 'nina',  name: 'Nina',  role: 'Tubera, líder de la cuadrilla de servicios',
               carries: 'Pasa el día en el fondo de la zanja. Confía en la caja, a veces demasiado.',
               hat: 'orange', desc: 'protección auditiva al cuello',
               look: { base: 'dee', skin: '#E2B08C', hair: '#7A3E1E', hat: '#F26B1D', shirt: '#2F6DB5', vest: '#C6E23A', bg: '#CFE6EC' } },
      safety:{ id: 'safety', name: 'Jordan', role: 'Gerente de seguridad',
               carries: 'Firma tu verificación en campo.', hat: 'blue', look: 'tableta' },
      narrator: { id: 'narrator', name: 'Cuadrilla', role: 'Narrador', carries: '', hat: 'none', look: '' }
    },

    /* Module order is fixed; files register into these slots. */
    order: ['m0', 'm1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8', 'm9'],
    outline: [
      { id: 'm0', num: 0, title: 'Empieza aquí: por qué tú, por qué la tierra', minutes: 15, build: 'Rise' },
      { id: 'm1', num: 1, title: 'La pared que no avisó', minutes: 30, build: 'Rise + Storyline' },
      { id: 'm2', num: 2, title: 'La persona competente en la zanja: autoridad y deber', minutes: 30, build: 'Rise + Storyline' },
      { id: 'm3', num: 3, title: 'Antes del cucharón: servicios públicos, tráfico y la calle', minutes: 35, build: 'Rise + Storyline' },
      { id: 'm4', num: 4, title: 'Cómo leer la zanja abierta', minutes: 40, build: 'Storyline' },
      { id: 'm5', num: 5, title: 'El suelo: lo que te dice la tierra', minutes: 45, build: 'Storyline' },
      { id: 'm6', num: 6, title: 'Sistemas de protección: talud, apuntalamiento o escudo', minutes: 50, build: 'Storyline' },
      { id: 'm7', num: 7, title: 'Inspección diaria y condiciones que cambian', minutes: 35, build: 'Storyline + Rise' },
      { id: 'm8', num: 8, title: 'Rescate en derrumbes, presión y parar el trabajo', minutes: 35, build: 'Storyline' },
      { id: 'm9', num: 9, title: 'Proyecto final: fin de semana de conexión en Riverside Avenue', minutes: 20, build: 'Storyline' },
      { id: 'exam', num: 'Exam', title: 'Evaluación final', minutes: 25, build: 'LMS / Storyline quiz' }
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
    audio: {},          // clipKey → [src, seconds]  (generated: content/audio.js)
    addAudio: function (map) { Object.assign(this.audio, map); },
    setExam: function (exam) { this.exam = exam; },
    getModule: function (id) { return this.modules.find(function (m) { return m.id === id; }) || null; }
  };
  root.COURSE = COURSE;
})(typeof window !== 'undefined' ? window : globalThis);
