/* ==========================================================================
   COURSE — metadata, characters, story world and registration helpers.
   Every other content file calls COURSE.addModule / addMedia / addScene / setExam.
   ========================================================================== */
(function (root) {
  'use strict';
  var COURSE = {
    meta: {
      id: 'FPCP-ES-2026',
      lang: 'es',
      title: 'Persona Competente en Protección contra Caídas',
      subtitle: 'Lo que notas. Lo que toleras. Lo que dices cuando el programa aprieta.',
      org: 'Upchurch',
      version: '1.0 (Nov 2026)',
      minutes: 360,
      audience: 'Capataces y líderes de cuadrilla que serán designados como personas competentes en protección contra caídas',
      standards: ['29 CFR 1926.32(f)', '29 CFR 1926 Subparte M (1926.500–503)', 'ANSI/ASSP Z359.2 y normas de equipo Z359',
                  'ANSI/ASSP A10.32', 'Diseño del curso: ANSI/ASSP Z490.1'],
      passRule: '80% en total, 100% en las preguntas críticas, 3 intentos',
      // TRADUCCIÓN PENDIENTE DE REVISIÓN LEGAL DEL CLIENTE (certificate wording — client legal review required)
      certificate: 'Persona Competente en Protección contra Caídas: componente de conocimientos completado. Este certificado confirma únicamente que se completó la capacitación en línea. El titular no queda designado como persona competente hasta que se firme la verificación en campo del empleador y el empleador le otorgue la autoridad para tomar medidas correctivas inmediatas conforme a 29 CFR 1926.32(f).',
      disclaimer: 'Riverside Medical Office y todos los personajes de este curso son composiciones ficticias. No se nombra ningún incidente ni empresa reales.',
      filePrefix: 'FallProtection-CP-ES',      // deliverable file names (tools/paths.js)
      examFormats: 'Opción múltiple con escenarios · selecciona todas las que apliquen · señala en una escena · un número de distancia libre · ordena un plan de rescate',
      examMinutes: 25,
      fieldVerification: [
        ['Recorre un área de trabajo activa e identifica los peligros de caída existentes y previsibles', 'Módulo 3'],
        ['Escoge un sistema que cumple la norma para dos tareas reales y explica por qué', 'Módulo 4'],
        ['Inspecciona un arnés, una eslinga o SRL y un anclaje, y etiqueta correctamente un artículo', 'Módulos 5 y 6'],
        ['Calcula la distancia libre de caída para un punto de amarre real', 'Módulo 5'],
        ['Inspecciona un tramo de barandal y una cubierta de hueco contra la especificación', 'Módulos 4 y 6'],
        ['Repasa el plan de rescate de la obra y confirma que el equipo esté a la mano', 'Módulo 7'],
        ['Demuestra una conversación para parar el trabajo (se acepta un juego de roles con el gerente de seguridad)', 'Módulo 8'],
        ['Revisa que el registro de certificación de capacitación de un trabajador esté completo', 'Módulo 8']
      ]
    },

    project: {
      name: 'Riverside Medical Office',
      summary: 'Estructura de acero de 4 pisos, losa compuesta sobre deck metálico con concreto, techo TPO de poca pendiente.',
      facts: [
        ['Estructura', 'Acero estructural, deck metálico compuesto, losas coladas en sitio'],
        ['Altura', '4 pisos, 14 pies de piso a piso'],
        ['Techo', 'TPO de poca pendiente, 180 pies × 96 pies, pretil de 24 pulgadas solo en el lado este, dos tragaluces del atrio'],
        ['Aberturas', '1 cubo de elevador, 2 aberturas de escalera, pasos de instalaciones (MEP) en cada losa'],
        ['Programa', '2 semanas de atraso por un retraso en la entrega del acero'],
        ['Dueño', 'Sistema de salud regional; quiere la entrega antes de la temporada de gripe'],
        ['Ritmo', 'Reunión de arranque a las 6:30 a. m., los colados empiezan a las 7:00']
      ]
    },

    characters: {
      ray:   { id: 'ray',   name: 'Ray',   role: 'Capataz, 28 años en el oficio',
               carries: 'Se las sabe todas y se brinca pasos que cree "haberse ganado". La voz de la normalización del riesgo que al final cambia de opinión.',
               hat: 'white', look: 'barba canosa, lentes de sol en el ala del casco' },
      tasha: { id: 'tasha', name: 'Tasha', role: 'Líder de cuadrilla, recién designada persona competente',
               carries: 'Te representa a ti. Toma decisiones, recibe resistencia y a veces se equivoca.',
               hat: 'white', look: 'calcomanía naranja de PC en el casco, trenzas' },
      dee:   { id: 'dee',   name: 'Dee',   role: 'Aprendiz de segundo año',
               carries: 'Se fija en lo que hace la cuadrilla, no en lo que dicen las reglas. La persona que proteges.',
               hat: 'green', look: 'joven, protección auditiva al cuello' },
      marco: { id: 'marco', name: 'Marco', role: 'Superintendente',
               carries: 'No es el malo. Lo presionan el programa, el dueño y el dinero. Responde al argumento correcto.',
               hat: 'white', look: 'camisa de cuello, radio, lentes' },
      luis:  { id: 'luis',  name: 'Luis',  role: 'Sobrevivió a una caída hace 9 años',
               carries: 'Estaba amarrado y aun así pegó en la losa. Lo cuenta con sus propias palabras.',
               hat: 'none', look: 'gorra, bastón recargado cerca' },
      safety:{ id: 'safety', name: 'Jordan', role: 'Gerente de seguridad',
               carries: 'Firma tu verificación en campo.', hat: 'blue', look: 'tableta' },
      narrator: { id: 'narrator', name: 'Cuadrilla', role: 'Narrador', carries: '', hat: 'none', look: '' }
    },

    /* Module order is fixed; files register into these slots. */
    order: ['m0', 'm1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8', 'm9'],
    outline: [
      { id: 'm0', num: 0, title: 'Para empezar: por qué tú, por qué ahora', minutes: 15, build: 'Rise' },
      { id: 'm1', num: 1, title: 'La caída que no tenía que pasar', minutes: 30, build: 'Rise + Storyline' },
      { id: 'm2', num: 2, title: 'La persona competente: tu autoridad y tu deber', minutes: 30, build: 'Rise + Storyline' },
      { id: 'm3', num: 3, title: 'Leer la obra: dónde ocurren las caídas', minutes: 45, build: 'Storyline' },
      { id: 'm4', num: 4, title: 'Escoger el sistema correcto', minutes: 45, build: 'Storyline' },
      { id: 'm5', num: 5, title: 'Anclajes, conectores y distancia libre de caída', minutes: 45, build: 'Storyline' },
      { id: 'm6', num: 6, title: 'Inspección: no confíes en nada que no hayas revisado', minutes: 40, build: 'Storyline + Rise' },
      { id: 'm7', num: 7, title: 'Rescate: el plan antes de la caída', minutes: 30, build: 'Rise + Storyline' },
      { id: 'm8', num: 8, title: 'Liderar la cuadrilla: capacitación, presión y parar el trabajo', minutes: 35, build: 'Storyline' },
      { id: 'm9', num: 9, title: 'Prueba final práctica: un turno en Riverside', minutes: 20, build: 'Storyline' },
      { id: 'exam', num: 'Exam', title: 'Evaluación final', minutes: 25, build: 'LMS / cuestionario de Storyline' }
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
