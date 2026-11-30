/* ==========================================================================
   COURSE — Plataformas Elevadoras Móviles de Personal (MEWP), edición en español (Upchurch)
   Metadata, characters, story world and registration helpers.
   Every other content file calls COURSE.addModule / addMedia / addScene / setExam.
   ========================================================================== */
(function (root) {
  'use strict';
  var COURSE = {
    meta: {
      id: 'MEWP-ES-2026',
      lang: 'es',
      title: 'Plataformas Elevadoras Móviles de Personal (MEWP)',
      subtitle: 'Revísala. Planéala. Amárrate a la plataforma. Ten claro cómo vas a bajar.',
      org: 'Upchurch',
      version: '1.0 (nov. 2026)',
      minutes: 300,
      audience: 'Operadores y ocupantes de plataformas de tijera y elevadores de pluma, y los capataces que los supervisan',
      standards: ['29 CFR 1926.453 (plataformas elevadoras)', '29 CFR 1926.451–.452(w) y 1926.454 (plataformas de tijera como andamios móviles)',
                  '29 CFR 1926.21(b)(2) (capacitación)', '29 CFR 1926.416(a) y guía de OSHA para plataformas elevadoras (10 pies de líneas de hasta 50 kV)',
                  'ANSI/SAIA A92.20 (diseño)', 'ANSI/SAIA A92.22 (uso seguro)', 'ANSI/SAIA A92.24 (capacitación)',
                  'Diseño del curso: ANSI/ASSP Z490.1'],
      passRule: '80% en total, 100% en las preguntas críticas, 3 intentos',
      // PENDIENTE: revisión legal del cliente (certificate wording and hands-on evaluation requirement — client legal review required)
      certificate: 'Plataformas Elevadoras Móviles de Personal (MEWP): componente de conocimientos completado para operadores y ocupantes. Este certificado confirma únicamente que se completó la parte teórica. El titular no está autorizado para operar una MEWP hasta que un evaluador calificado firme la evaluación práctica del empleador y el titular haya recibido la familiarización en cada marca y modelo que vaya a usar (ANSI/SAIA A92.24; 29 CFR 1926.453(b)(2)(ii)).',
      disclaimer: 'Riverside Medical Office y todos los personajes de este curso son composiciones ficticias. No se nombra ningún incidente ni empresa reales. Este curso en línea es la parte teórica de la capacitación en MEWP: no reemplaza la capacitación práctica, la evaluación práctica ni la familiarización en cada máquina.',
      filePrefix: 'MEWP-ES',
      program: 'Programa de operadores de equipo',
      certPrefix: 'MEWP-ES',
      certStandards: '29 CFR 1926.453 · 1926.451/.452(w)/.454 · 1926.21(b)(2) · ANSI/SAIA A92.20/.22/.24',
      passNote: 'Siguiente paso: capacitación práctica, la evaluación práctica con un evaluador calificado y la familiarización en cada marca y modelo antes de operar.',
      fieldKicker: 'Antes de operar',
      fieldNav: 'Evaluación práctica',
      fieldTitle: 'Evaluación práctica',
      fieldSub: 'En la máquina, con la plataforma que vas a operar. Firmada por un evaluador calificado.',
      fieldHero: 'img_boom_lift',
      fieldLead: 'El examen cubre la teoría. Antes de operar, un evaluador calificado te observa hacer estas ocho tareas en la MEWP que vas a usar, y recibes la familiarización en cada marca y modelo (ANSI/SAIA A92.24).',
      fieldForm: { title: 'Formulario de evaluación práctica del operador', desc: 'Tareas evaluadas, firma del evaluador y registro de familiarización para cada marca y modelo.',
                   file: 'jobaids/operator-practical-evaluation.html', pdf: 'jobaids/pdf/operator-practical-evaluation.pdf' },
      durationLabel: '5 horas',
      homeFacts: [['5 horas', 'a tu ritmo, 11 partes'], ['15–35 min', 'por módulo, con marcador'], ['80% + 100%', 'en total + preguntas críticas'], ['Evaluación práctica', 'antes de operar']],
      fieldNote: 'Pasar el examen es la mitad teórica. En nuestras obras operas una MEWP solo después de la capacitación práctica, una evaluación práctica firmada por un evaluador calificado y la familiarización en cada marca y modelo.',
      examMinutes: 20,
      fieldVerification: [
        ['Hace una inspección previa al uso completa y la prueba de funciones (controles de tierra y de plataforma) en la MEWP asignada', 'Módulo 3'],
        ['Ubica el manual, las calcomanías, el descenso de emergencia y los controles de tierra; explica la tabla de capacidad de carga (familiarización)', 'Módulos 2 y 3'],
        ['Completa una evaluación de riesgos del lugar de trabajo para una tarea real: terreno, pendiente, obstáculos arriba, líneas eléctricas, viento, tráfico', 'Módulos 4 y 7'],
        ['Se pone y ajusta el arnés y conecta el cordón de restricción al punto de anclaje de la plataforma (elevador de pluma)', 'Módulo 5'],
        ['Maneja y posiciona la MEWP en un recorrido: traslado replegada, traslado elevada (si está clasificada para eso), acercamiento a una estructura arriba', 'Módulo 6'],
        ['Se mantiene a por lo menos 10 pies de las líneas energizadas y explica cuándo se requiere un arreglo con personal calificado en líneas', 'Módulo 7'],
        ['Demuestra el descenso de emergencia desde los controles de tierra y explica el plan de rescate de la obra', 'Módulo 8'],
        ['Explica las obligaciones del ocupante y da instrucciones a un ocupante antes de subir (supervisores: asignan y verifican)', 'Módulo 9']
      ]
    },

    project: {
      name: 'Riverside Medical Office',
      summary: 'Estructura de acero de 4 pisos, losa compuesta sobre deck metálico con concreto, muro cortina que debe quedar puesto antes del invierno.',
      facts: [
        ['Estructura', 'Acero estructural, deck metálico compuesto, losas coladas en sitio, 14 pies de piso a piso'],
        ['Ahora', 'Instalación del muro cortina en las caras este y norte desde elevadores de pluma'],
        ['Atrio', 'Atrio de tres pisos: instalaciones (MEP) arriba desde plataformas de tijera, bajo ductos, la tubería principal de rociadores y las viguetas'],
        ['Techo', 'Dos tragaluces del atrio que se colocan desde un elevador de pluma que alcanza por encima del pretil'],
        ['Terreno', 'El estacionamiento norte tiene pendiente hacia River Road (unos 4°); relleno blando detrás de la guarnición nueva después de la lluvia'],
        ['Servicios', 'Línea de distribución energizada de 13.2 kV a lo largo de River Road, a unos 30 pies de la cara norte'],
        ['Programa', 'El dueño quiere el edificio cerrado antes de la primera helada; el vidrio es la ruta crítica'],
        ['Rutina', 'Reunión de arranque a las 6:30 a. m., las plataformas arrancan a las 7:00']
      ]
    },

    characters: {
      tasha: { id: 'tasha', name: 'Tasha', role: 'Líder de cuadrilla y supervisora de MEWP de la obra',
               carries: 'Te representa a ti. Maneja las plataformas, autoriza a los ocupantes, recibe resistencia y a veces se equivoca.',
               hat: 'white', look: 'orange CP sticker on hat, braids' },
      ray:   { id: 'ray',   name: 'Ray',   role: 'Capataz, 28 años en el oficio',
               carries: 'Ha manejado todas las plataformas del mercado. Se amarra al acero "porque es más fuerte que ese anillito".',
               hat: 'white', look: 'gray beard, sunglasses on hat brim' },
      dee:   { id: 'dee',   name: 'Dee',   role: 'Aprendiz de segundo año',
               carries: 'Nueva en plataformas de tijera. Hace lo que hace la cuadrilla. La persona que proteges.',
               hat: 'green', look: 'young, ear protection around neck' },
      marco: { id: 'marco', name: 'Marco', role: 'Superintendente',
               carries: 'El vidrio es la ruta crítica y la helada se acerca. Responde al argumento correcto.',
               hat: 'white', look: 'collared shirt, radio, glasses' },
      safety:{ id: 'safety', name: 'Jordan', role: 'Gerente de seguridad',
               carries: 'Firma las evaluaciones prácticas. Es responsable del plan de rescate.', hat: 'blue', look: 'tablet' },
      nina:  { id: 'nina', name: 'Nina', role: 'Capataz de vidrio (subcontratista del muro cortina)',
               carries: 'Maneja dos elevadores de pluma en el muro cortina. Rápida, orgullosa de su cuadrilla, cuenta cada panel.',
               hat: 'white', look: { base: 'dee', skin: '#C68B5E', hair: '#1E1612', hat: '#F4F6F7', shirt: '#2E6F73', vest: '#C6E23A', bg: '#CDE7E4' } },
      vic:   { id: 'vic', name: 'Vic', role: 'Capataz eléctrico',
               carries: 'Sabe lo que puede hacer una línea de 13.2 kV y lo dice. Es responsable de las plataformas de tijera del atrio.',
               hat: 'white', look: { base: 'marco', skin: '#7A4E33', hair: '#1A1410', hat: '#FFC629', shirt: '#3D5878', vest: '#C6E23A', bg: '#F3E3B8' } },
      owen:  { id: 'owen', name: 'Owen', role: 'Técnico de la flota de renta (mecánico calificado)',
               carries: 'Entrega las plataformas, hace las inspecciones anuales y guía a los operadores nuevos en la familiarización.',
               hat: 'white', look: { base: 'luis', skin: '#E2B48C', hair: '#8A5A33', hat: '#F26B1D', shirt: '#5C6E80', vest: '#C6E23A', bg: '#E4D9F0' } },
      narrator: { id: 'narrator', name: 'Cuadrilla', role: 'Narrador', carries: '', hat: 'none', look: '' }
    },

    /* Module order is fixed; files register into these slots. */
    order: ['m0', 'm1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8', 'm9'],
    outline: [
      { id: 'm0', num: 0, title: 'Empieza aquí: el peligro no es la plataforma, es el día', minutes: 15, build: 'Rise' },
      { id: 'm1', num: 1, title: 'Cómo lastiman las MEWP', minutes: 25, build: 'Rise + Storyline' },
      { id: 'm2', num: 2, title: 'Conoce tu máquina: grupos, tipos y las reglas', minutes: 30, build: 'Rise + Storyline' },
      { id: 'm3', num: 3, title: 'Inspección previa al uso y familiarización', minutes: 35, build: 'Storyline' },
      { id: 'm4', num: 4, title: 'Planea el trabajo: la evaluación de riesgos del lugar de trabajo', minutes: 35, build: 'Storyline' },
      { id: 'm5', num: 5, title: 'En la plataforma: protección contra caídas y capacidad', minutes: 30, build: 'Storyline' },
      { id: 'm6', num: 6, title: 'Manejo y posicionamiento: volcadura, aplastamiento y atrapamiento', minutes: 35, build: 'Storyline' },
      { id: 'm7', num: 7, title: 'Líneas eléctricas: la regla de 10 pies y más allá', minutes: 25, build: 'Rise + Storyline' },
      { id: 'm8', num: 8, title: 'Rescate: cómo bajarlos', minutes: 25, build: 'Rise + Storyline' },
      { id: 'm9', num: 9, title: 'Dirigir el trabajo: un turno en Riverside', minutes: 25, build: 'Storyline' },
      { id: 'exam', num: 'Exam', title: 'Evaluación final', minutes: 20, build: 'LMS / Storyline quiz' }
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
