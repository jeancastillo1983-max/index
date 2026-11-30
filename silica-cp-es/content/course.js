/* ==========================================================================
   COURSE — Persona Competente en Sílice (Spanish edition of Silica Competent Person): metadata, characters, story world and registration helpers.
   Every other content file calls COURSE.addModule / addMedia / addScene / setExam.
   Spec: docs/silica-cp/BUILD-SPEC.md
   ========================================================================== */
(function (root) {
  'use strict';
  var COURSE = {
    meta: {
      id: 'SILCP-ES-2026',
      lang: 'es',
      title: 'Persona Competente en Sílice',
      subtitle: 'El polvo que no ves es el que hace el daño. Tú diriges el plan que lo detiene.',
      org: 'Upchurch',
      version: '1.0 (Nov 2026)',
      minutes: 75,
      audience: 'Capataces y líderes de cuadrilla designados como la persona competente que aplica el plan escrito de control de exposición a la sílice',
      standards: ['29 CFR 1926.1153 (Sílice cristalina respirable, construcción)', '29 CFR 1926.1153 Table 1 (métodos de control de exposición especificados)',
                  '29 CFR 1910.134 (Protección respiratoria)', '29 CFR 1910.1200 (Comunicación de peligros)', '29 CFR 1910.1020 (Acceso a los registros de exposición y médicos)',
                  'Diseño del curso: ANSI/ASSP Z490.1'],
      passRule: '80% en total, 100% en las preguntas críticas, 3 intentos',
      // TRADUCCIÓN PENDIENTE DE REVISIÓN LEGAL DEL CLIENTE (certificate wording — client legal review required)
      certificate: 'Persona Competente en Sílice: componente de conocimientos completado. Este certificado confirma únicamente que se completó la capacitación en línea. El titular no queda designado como persona competente conforme a 29 CFR 1926.1153(g)(4) hasta que se firme la verificación en campo del empleador y el empleador le otorgue la autoridad para tomar medidas correctivas inmediatas para eliminar o reducir al mínimo los peligros de la sílice cristalina respirable.',
      disclaimer: 'Riverside Medical Office y todos los personajes de este curso son composiciones ficticias. No se nombra ningún incidente ni empresa reales. Este curso cubre solo los requisitos federales de OSHA; los planes estatales pueden ser diferentes.',
      filePrefix: 'Silica-CP-ES',      // deliverable file names (tools/paths.js)
      certPrefix: 'SILICA',
      certStandards: '29 CFR 1926.1153 · 1926.1153(g)(4)',
      passNote: 'Siguiente paso: tu gerente de seguridad hace contigo la verificación en campo en la obra (tareas de la Tabla 1, el plan escrito, la limpieza, el acceso y una charla con la cuadrilla).',
      examMinutes: 10,
      fieldVerification: [
        ['Recorre una tarea activa con sílice y la relaciona con su renglón de la Tabla 1: controles puestos y funcionando, y el respirador correcto para la duración del turno', 'Módulo 2'],
        ['Revisa una herramienta con agua (que el flujo llegue al disco o a la broca) y una aspiradora colectora de polvo (flujo de aire, filtro del 99 %, mecanismo de limpieza del filtro) contra la Tabla 1', 'Módulo 2'],
        ['Repasa el plan escrito de control de exposición de la obra y señala una falla o un cambio que requiere actualizarlo', 'Módulo 3'],
        ['Corrige en el momento una práctica de limpieza (barrer en seco o aire comprimido) con una alternativa que cumple la norma', 'Módulo 3'],
        ['Establece o verifica un área de acceso restringido y saca a una persona ajena del polvo de otro oficio', 'Módulo 3'],
        ['Demuestra una conversación con un subcontratista o un miembro de la cuadrilla que se niega a usar los controles (se acepta un juego de roles con el gerente de seguridad)', 'Módulo 4'],
        ['Le explica a un trabajador que debe usar respirador 30 días o más al año cómo funciona la vigilancia médica y dónde están la capacitación y los registros', 'Módulo 4']
      ]
    },

    project: {
      name: 'Riverside Medical Office',
      summary: 'Estructura de acero de 4 pisos con losas de concreto sobre deck metálico. Ya avanzan las instalaciones (MEP) y los acabados interiores; en la clínica de al lado están rejuntando el ladrillo.',
      facts: [
        ['Estructura', 'Acero estructural, deck metálico compuesto, losas de concreto coladas en sitio'],
        ['Altura', '4 pisos, 14 pies de piso a piso; el edificio ya está cerrado'],
        ['Esta fase', 'Perforación con sacanúcleos para penetraciones de instalaciones (MEP), corte con sierra de juntas de control en la losa, esmerilado de partes altas de la losa para el subcontratista de pisos'],
        ['Al lado', 'La clínica de ladrillo que ya tiene el sistema de salud, abierta a pacientes, donde están rejuntando las juntas de mortero'],
        ['Programa', '2 semanas de atraso; el subcontratista de pisos necesita la losa esmerilada y seca antes de poner el adhesivo'],
        ['Dueño', 'Sistema de salud regional; quiere la entrega antes de la temporada de gripe, y nada de polvo en la clínica abierta'],
        ['Ritmo', 'Reunión de arranque a las 6:30 a. m.; el corte y la perforación empiezan a las 7:00']
      ]
    },

    characters: {
      tasha: { id: 'tasha', name: 'Tasha', role: 'Líder de cuadrilla, persona competente designada para sílice',
               carries: 'Te representa a ti. Lleva el plan escrito día a día. Toma decisiones, recibe resistencia y a veces se equivoca.',
               hat: 'white', look: 'calcomanía naranja de PC en el casco, trenzas' },
      ray:   { id: 'ray',   name: 'Ray',   role: 'Capataz, 28 años en el oficio',
               carries: 'Lleva décadas cortando concreto en seco y "nunca ha tenido problemas". Tose más de lo que admite. Al final cambia de opinión.',
               hat: 'white', look: 'barba canosa, lentes de sol en el ala del casco' },
      dee:   { id: 'dee',   name: 'Dee',   role: 'Aprendiz de segundo año',
               carries: 'Barre lo que dejan todos. Copia lo que hace la cuadrilla. Es quien más probablemente respira el polvo del que nadie se hace cargo.',
               hat: 'green', look: 'joven, protección auditiva al cuello' },
      marco: { id: 'marco', name: 'Marco', role: 'Superintendente',
               carries: 'No es el malo. Lo presionan el programa, el dueño y el dinero. Responde al argumento correcto: la clínica abierta del dueño, una orden de parar el trabajo, el retrabajo.',
               hat: 'white', look: 'camisa de cuello, radio, lentes' },
      safety:{ id: 'safety', name: 'Jordan', role: 'Gerente de seguridad',
               carries: 'Es responsable del plan escrito de control de exposición y del programa de respiradores. Firma tu verificación en campo.', hat: 'blue', look: 'tableta' },
      sal:   { id: 'sal', name: 'Sal', role: 'Cortador de concreto, subcontratista de corte y perforación (20 años en el oficio)',
               carries: 'Opera el taladro sacanúcleos y la sierra de empuje. Orgulloso de su sistema de agua. Rápido, cuidadoso y directo sobre lo que sí funciona.',
               hat: 'orange', look: { base: 'dee', skin: '#B9835A', hair: '#2B211B', hat: '#F26B1D', shirt: '#3E4C59', vest: '#C6E23A', bg: '#F5DCC4' } },
      wes:   { id: 'wes', name: 'Wes', role: 'Capataz, subcontratista de pisos',
               carries: 'Quiere la losa esmerilada hoy y la quiere seca. Cree que los controles con agua le van a arruinar las lecturas de humedad y el programa.',
               hat: 'yellow', look: { base: 'marco', skin: '#E2B48F', hair: '#6B4A2E', hat: '#FFC629', shirt: '#7A4E2D', vest: '#F7893B', bg: '#E6E0CF' } },
      narrator: { id: 'narrator', name: 'Cuadrilla', role: 'Narrador', carries: '', hat: 'none', look: '' }
    },

    /* Module order is fixed; files register into these slots. */
    order: ['m1', 'm2', 'm3', 'm4'],
    outline: [
      { id: 'm1', num: 1, title: 'El polvo que no ves', minutes: 15, build: 'Rise + Storyline' },
      { id: 'm2', num: 2, title: 'Tabla 1: cada tarea con sus controles', minutes: 20, build: 'Storyline' },
      { id: 'm3', num: 3, title: 'El plan escrito y el recorrido diario', minutes: 15, build: 'Storyline + Rise' },
      { id: 'm4', num: 4, title: 'Dirigir a la cuadrilla: subcontratistas, respiradores, vigilancia médica y capacitación', minutes: 15, build: 'Storyline' },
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
    audio: {},          // clipKey → [src, seconds]  (generated: content/audio.js)
    addAudio: function (map) { Object.assign(this.audio, map); },
    setExam: function (exam) { this.exam = exam; },
    getModule: function (id) { return this.modules.find(function (m) { return m.id === id; }) || null; }
  };
  root.COURSE = COURSE;
})(typeof window !== 'undefined' ? window : globalThis);
