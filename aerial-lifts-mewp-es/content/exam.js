/* ==========================================================================
   Examen final — Plataformas Elevadoras Móviles de Personal (MEWP): seguridad del operador y del ocupante
   35 espacios × 3 preguntas intercambiables (105 preguntas). docs/aerial-lifts-mewp/BUILD-SPEC.md §5.
   Plan: M1 3 · M2 4 · M3 5 · M4 5 · M5 5 · M6 5 · M7 4 · M8 4 = 35
   Espacios críticos (7): x08 inspección previa / sacar de servicio · x13 terreno y pendiente ·
   x18 amarrado a la plataforma · x19 capacidad nominal · x23 atrapamiento / aplastamiento arriba ·
   x28 distancia de líneas eléctricas · x32 plan de rescate.
   Atajo de opciones: un "+" al inicio marca la opción correcta (se quita al cargar).
   Datos de las máquinas (ficticios, en todo el curso): pluma telescópica de 60 pies 500 libras sin restricción /
   1,000 libras restringida; tijera eléctrica de 32 pies 700 libras en total, cubierta de extensión 250 libras.
   Líneas eléctricas: por lo menos 10 pies hasta 50 kV; arriba de 50 kV agrega 0.4 pulgadas por kV arriba de 50
   (1926.600(a)(6), regla relacionada). El balanceador también reconoce "Grupo"/"Tipo" para conservar
   las mismas posiciones de respuesta que la edición en inglés.
   ========================================================================== */
(function (C) {
  'use strict';

  function opts(list) {
    return list.map(function (t) { var ok = t.charAt(0) === '+'; return { text: ok ? t.slice(1) : t, correct: ok }; });
  }
  /* Deterministically spread the correct answer across positions (stable for the storyboard). */
  function balance(id, options) {
    var h = 0;
    for (var i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 9973;
    var target = h % options.length;
    var cur = options.findIndex(function (o) { return o.correct; });
    if (cur < 0 || cur === target) return options;
    if (options.every(function (o) { return /^(\d|Group|Type|Grupo|Tipo)/.test(o.text); })) return options;
    var out = options.slice();
    var t = out[target]; out[target] = out[cur]; out[cur] = t;
    return out;
  }
  function mc(id, module, stem, list, explain, cite) {
    return { id: id, type: 'mc', module: module, stem: stem, options: balance(id, opts(list)), explain: explain, cite: cite };
  }
  function multi(id, module, stem, list, explain, cite) {
    return { id: id, type: 'multi', module: module, stem: stem, options: opts(list), explain: explain, cite: cite };
  }
  function num(id, module, stem, answer, tolerance, unit, explain, cite) {
    return { id: id, type: 'numeric', module: module, stem: stem, answer: answer, tolerance: tolerance, unit: unit, explain: explain, cite: cite };
  }
  function seq(id, module, stem, items, explain, cite) {
    return { id: id, type: 'sequence', module: module, stem: stem, items: items, explain: explain, cite: cite };
  }
  function hot(id, module, scene, stem, correct, explain, cite) {
    return { id: id, type: 'hotspot', module: module, scene: scene, stem: stem, correct: correct, explain: explain, cite: cite };
  }

  var slots = [

    /* =====================================================================
       MÓDULO 1 — Cómo lastiman las plataformas elevadoras (3 espacios)
       ===================================================================== */
    { id: 'x01', area: 'm1', critical: false, scenario: true, tag: 'cuatro peligros', pool: [
      mc('x01a', 'm1',
        'El elevador de pluma de Nina está instalado en el lote norte. La llanta delantera izquierda está sobre relleno nuevo detrás de la banqueta nueva, y la pluma se extiende sobre la pendiente. ¿Qué forma de lastimarse es más probable con este montaje?',
        ['Electrocución', '+Volcadura', 'Aplastamiento contra una estructura de arriba', 'Una caída por la puerta de la plataforma'],
        'Terreno blando bajo una rueda más un alcance largo sobre una pendiente es receta para una volcadura. Corrígelo antes de subir: sal del relleno o pon la máquina sobre terreno firme o tapetes, nivelada dentro de la pendiente que permite el fabricante.',
        '1926.453(b)(2)(vii); ANSI/SAIA A92.22'),
      mc('x01b', 'm1',
        'Vic está subiendo una plataforma de tijera en el atrio mientras mira hacia abajo, a su tubería conduit. La tubería principal de rociadores está a 18 pulgadas sobre su cabeza. ¿A qué peligro va directo?',
        ['Volcadura por subir sobre un piso disparejo', 'Electrocución por el conduit energizado que está instalando', '+Aplastamiento entre la plataforma y la tubería de arriba', 'Salir expulsado de la plataforma cuando se detiene'],
        'Subir hacia una estructura de arriba mientras miras a otro lado es como la gente queda atrapada contra ella. Mira arriba antes de subir, detente con buena distancia y avanza los últimos centímetros despacio.',
        'ANSI/SAIA A92.22; 1926.21(b)(2)'),
      mc('x01c', 'm1',
        'Ray gira la pluma de 60 pies hacia la fachada norte para colocar un parteluz. El brazo auxiliar (jib) pasa a unos 6 pies de la línea de 13.2 kV de River Road. ¿Qué peligro está más cerca de matarlo ahora mismo?',
        ['Volcadura por la pendiente', 'Una caída desde la canastilla', 'Aplastamiento contra la marquesina', '+Electrocución por la línea']
        , 'Seis pies de una línea de 13.2 kV está dentro del mínimo de 10 pies. Detente, aleja la pluma y vuelve a planear el montaje para que ninguna parte de la máquina pueda llegar a menos de 10 pies.',
        '1926.416(a)(1); OSHA Aerial Lifts fact sheet')
    ] },

    { id: 'x02', area: 'm1', critical: false, scenario: true, tag: 'efecto catapulta', pool: [
      mc('x02a', 'm1',
        'Dee va en la canastilla de un elevador de pluma con la pluma extendida. El operador pasa el chasis sobre la banqueta nueva y la canastilla da un latigazo. ¿Qué evita que Dee salga disparada?',
        ['Agarrarse del riel superior con las dos manos todo el tiempo', '+Su arnés y su cordón amarrados al anclaje de la plataforma', 'Quedarse agachada, con las rodillas dobladas y los pies abiertos', 'Mantener la puerta cerrada y la cadena enganchada'],
        'Un latigazo en la punta de una pluma larga (efecto catapulta) puede lanzar a un ocupante por encima del barandal. Agarrarse ayuda, pero solo el arnés y el cordón amarrados al anclaje de la plataforma la mantienen adentro. Además: no pases sobre banquetas con la pluma extendida.',
        '1926.453(b)(2)(v); 1926.502(d)'),
      mc('x02b', 'm1',
        '¿Qué causa normalmente el "efecto catapulta" que expulsa a la gente de la canastilla de un elevador de pluma?',
        ['Una ráfaga de viento que pega de lado a una plataforma de tijera en su altura máxima', '+Un golpe en el chasis, como una rueda que cae en un hoyo, que la pluma multiplica', 'Subir la plataforma demasiado despacio, y la hidráulica da un jalón al llegar arriba', 'Una batería que se muere en lo alto y deja caer la plataforma al suelo'],
        'Un golpecito en el chasis se vuelve un latigazo grande en la punta de una pluma larga. Maneja despacio en terreno parejo, evita hoyos y banquetas, y quédate amarrado al anclaje de la plataforma.',
        'ANSI/SAIA A92.22; 1926.453(b)(2)(v)'),
      mc('x02c', 'm1',
        'Marco pregunta por qué los vidrieros tienen que amarrarse si la canastilla tiene barandal. ¿Cuál respuesta es la correcta?',
        ['No tienen que: el barandal es la protección contra caídas en toda MEWP, de pluma o de tijera', '+Una pluma puede dar un latigazo y lanzarlos sobre el barandal, por eso usan arnés amarrado a la plataforma', 'Solo cuando la plataforma está a más de 25 pies, donde una caída puede ser mortal', 'Solo cuando la calcomanía de esa pluma dice que hay que amarrarse, porque cada marca es diferente'],
        'Los elevadores de pluma se mueven y dan latigazos. El barandal no evita que te expulsen. OSHA federal exige un cordón amarrado a la pluma o a la canastilla en las plataformas elevadoras; para detener una caída, eso significa arnés de cuerpo completo.',
        '1926.453(b)(2)(v); 1926.502(d)')
    ] },

    { id: 'x03', area: 'm1', critical: false, scenario: false, tag: 'cómo muere la gente', pool: [
      mc('x03a', 'm1',
        'NIOSH contó 87 trabajadores muertos usando plataformas de pluma y de tijera de 2011 a 2014. ¿Qué causó la mayor parte de esas muertes?',
        ['Electrocución', 'Volcaduras', '+Caídas', 'Ser golpeado por vehículos'],
        'Caídas: 48 de las 87 muertes. Por eso amarrarse en las plumas y tener el barandal completo en las tijeras no se negocia.',
        'NIOSH, Aerial lifts (BLS data, 2011–2014)'),
      multi('x03b', 'm1',
        'OSHA nombra las causas principales de muertes y lesiones en plataformas elevadoras. Selecciona todas las que menciona OSHA.',
        ['+Caídas', '+Electrocuciones', '+Colapsos y volcaduras', 'Exposición al ruido', 'Quemaduras con aceite hidráulico'],
        'Caídas, electrocuciones y colapsos o volcaduras. Cada una tiene un control que puedes aplicar antes de subir: amarrarte y barandales, distancia de las líneas, revisar el terreno y la pendiente.',
        'OSHA Aerial Lifts fact sheet; OSHA Hazard Alert 3842'),
      mc('x03c', 'm1',
        'La alerta de peligro de OSHA sobre plataformas de tijera dice que la mayoría de las lesiones y muertes vinieron de empleadores que no atendieron tres cosas. ¿Cuáles tres?',
        ['Ruido, polvo y estrés por calor en la plataforma', '+Protección contra caídas, estabilización y posicionamiento', 'Registros de capacitación, papeleo y letreros a la vista', 'Carga de baterías, desgaste de llantas y fugas hidráulicas'],
        'Protección contra caídas (barandales), estabilización (terreno firme y nivelado, buen clima, no manejar elevado salvo que esté diseñada para eso) y posicionamiento (lejos de líneas eléctricas y de puntos de aplastamiento arriba).',
        'OSHA Hazard Alert 3842')
    ] },

    /* =====================================================================
       MÓDULO 2 — Conoce tu máquina: grupos, tipos y las reglas (4 espacios)
       ===================================================================== */
    { id: 'x04', area: 'm2', critical: false, scenario: true, tag: 'grupo/tipo', pool: [
      mc('x04a', 'm2',
        'Owen entrega un elevador de pluma telescópica autopropulsado de 60 pies. La plataforma puede salir más allá de las ruedas, y el operador lo maneja desde la canastilla mientras está elevada. ¿Cuál es su grupo y tipo ANSI?',
        ['Grupo A, Tipo 1', 'Grupo A, Tipo 3', 'Grupo B, Tipo 1', '+Grupo B, Tipo 3'],
        'Grupo B: la plataforma puede salir de las líneas de volteo. Tipo 3: se traslada elevada, controlada desde la plataforma. Una pluma autopropulsada normalmente es 3B.',
        'ANSI/SAIA A92.20'),
      mc('x04b', 'm2',
        'Las plataformas de tijera del atrio suben derecho, y Vic las maneja desde la plataforma con la cubierta elevada. ¿Cuál es su grupo y tipo ANSI?',
        ['Grupo A, Tipo 1', '+Grupo A, Tipo 3', 'Grupo B, Tipo 2', 'Grupo B, Tipo 3'],
        'Grupo A: la plataforma se queda dentro de las líneas de volteo. Tipo 3: se traslada elevada, controlada desde la plataforma. Una tijera autopropulsada típica es 3A.',
        'ANSI/SAIA A92.20'),
      mc('x04c', 'm2',
        'Un elevador de mástil vertical que se empuja a mano solo se puede mover cuando está totalmente abajo. ¿Cuál es su grupo y tipo ANSI?',
        ['+Grupo A, Tipo 1', 'Grupo A, Tipo 2', 'Grupo B, Tipo 1', 'Grupo B, Tipo 3'],
        'Grupo A (la plataforma se queda dentro de las líneas de volteo) y Tipo 1 (se traslada solo en posición recogida). Nunca lo empujes con alguien arriba y elevado.',
        'ANSI/SAIA A92.20')
    ] },

    { id: 'x05', area: 'm2', critical: false, scenario: true, tag: 'qué regla aplica', pool: [
      mc('x05a', 'm2',
        'Según las reglas federales de OSHA para construcción, ¿qué reglas cubren las plataformas de tijera del atrio?',
        ['1926.453, las reglas de plataformas elevadoras para todas las MEWP', '+Las reglas de andamios: 1926.451, 1926.452(w) y 1926.454', 'Subparte CC, grúas, porque una tijera levanta gente como una grúa', 'Solo el manual del fabricante; OSHA no tiene regla'],
        'OSHA trata las plataformas de tijera como andamios móviles, no como plataformas elevadoras. El barandal es la protección contra caídas, y aplican las reglas de capacitación de andamios. Los elevadores de pluma los cubre la 1926.453.',
        '1926.451(g); 1926.452(w); 1926.454'),
      mc('x05b', 'm2',
        'La cuadrilla de Nina usa elevadores de brazo articulado y de pluma telescópica en el muro cortina. ¿Qué sección de OSHA tiene las reglas específicas para estas máquinas?',
        ['1926.451, andamios', '+1926.453, plataformas elevadoras', '1926.1400, grúas', '1926.1053, escaleras'],
        'Los elevadores de pluma (plataformas de pluma extensible y de brazo articulado) son plataformas elevadoras bajo la 1926.453. Las de tijera son las que se manejan como andamios móviles.',
        '1926.453(a)(1)'),
      mc('x05c', 'm2',
        'Dee pregunta si tiene que amarrarse en la plataforma de tijera. El barandal está completo y la puerta cierra. ¿Qué exige OSHA federal?',
        ['+El barandal completo es la protección requerida; amárrate también si el fabricante o Upchurch lo exige', 'También debe usar un cinturón corporal con un cordón corto enganchado al riel superior todo el tiempo', 'Debe amarrarse a las vigas del techo de arriba, porque son más fuertes que el barandal', 'Nada: las plataformas de tijera no tienen regla de protección contra caídas porque se mueven despacio'],
        'Las tijeras son andamios: el barandal es la protección contra caídas a más de 10 pies. La ley federal no exige arnés si el barandal está completo, pero sigue la regla del fabricante o del empleador si la hay, y nunca te amarres al edificio.',
        '1926.451(g)(1); OSHA Hazard Alert 3842')
    ] },

    { id: 'x06', area: 'm2', critical: false, scenario: true, tag: 'modificaciones', pool: [
      mc('x06a', 'm2',
        'Nina quiere atornillar un soporte para vidrio al barandal de la plataforma de la pluma para cargar piezas más grandes. ¿Cuándo se permite?',
        ['Cuando lo instala un soldador certificado y firma las soldaduras', 'Cuando la plataforma más el soporte queda debajo de su carga nominal', '+Solo con certificación por escrito del fabricante o de una entidad equivalente', 'Nunca: no se permite ningún cambio a una MEWP, ni con aprobación'],
        'Una modificación en campo necesita certificación por escrito de que la plataforma sigue cumpliendo la norma y es por lo menos igual de segura que antes. Certifica el fabricante o una entidad equivalente, como un NRTL. Usa el accesorio aprobado por el fabricante si existe.',
        '1926.453(a)(2)'),
      mc('x06b', 'm2',
        'Ray le hizo hoyos al piso de la plataforma para que escurra la lluvia. ¿Cuál es la decisión correcta?',
        ['Está bien, si los hoyos son chicos y lejos del anclaje', '+Etiquétala fuera de servicio y llama a Owen; una modificación necesita aprobación escrita del fabricante', 'Está bien en tijeras, pero no en plumas, que son plataformas elevadoras', 'Tapa los hoyos con cinta, anótalo en la inspección y sigue trabajando'],
        'Las modificaciones cambian cómo se diseñó y probó la máquina. Sácala de servicio hasta que el fabricante o una entidad equivalente lo apruebe por escrito, o se cambie la plataforma.',
        '1926.453(a)(2)'),
      mc('x06c', 'm2',
        'La canastilla aislada del subcontratista eléctrico tiene el forro interior estrellado, y alguien quiere parcharlo con fibra de vidrio. ¿Qué dice la 1926.453?',
        ['Parchéalo: cualquier reparación con fibra de vidrio recupera el aislamiento', '+No alteres la parte aislada de ninguna forma que pueda reducir su aislamiento', 'Las reglas de aislamiento solo importan cerca de líneas de más de 50 kV', 'Está bien, mientras la cuadrilla no haga trabajo eléctrico'],
        'No alteres la parte aislada. Saca la unidad de servicio y mándala a un taller calificado para repararla y hacerle la prueba dieléctrica.',
        '1926.453(b)(2)(xi)')
    ] },

    { id: 'x07', area: 'm2', critical: false, scenario: true, tag: 'autorizado / ruta de capacitación', pool: [
      mc('x07a', 'm2',
        'Un vidriero nuevo terminó este curso en línea hoy en la mañana. ¿Puede operar el elevador de pluma de Nina esta tarde?',
        ['Sí: el certificado del curso lo autoriza a operar', '+Todavía no: necesita capacitación práctica, una evaluación práctica y familiarización', 'Sí, si Nina lo vigila desde el suelo toda la tarde', 'Sí, si solo la maneja recogida y se queda abajo de 20 pies'],
        'Solo operan personas autorizadas. Este curso es la parte teórica. La autorización también requiere capacitación práctica, una evaluación práctica por un evaluador calificado y familiarización en cada marca y modelo.',
        '1926.453(b)(2)(ii); ANSI/SAIA A92.24'),
      mc('x07b', 'm2',
        'Dee es operadora capacitada de plataformas de tijera. Owen deja una tijera de otra marca. ¿Qué necesita antes de operarla?',
        ['Un curso de operador completo nuevo y un examen escrito nuevo', '+Familiarización en ese modelo: manuales, controles, descenso de emergencia, límites', 'Nada: su capacitación de operadora ya cubre todas las tijeras del mercado', 'Una carta firmada por Vic aceptando el riesgo de esa máquina'],
        'La familiarización va antes de operar cualquier marca o modelo que no hayas usado: dónde están los manuales, qué hace cada control, el descenso de emergencia, los dispositivos de seguridad y los límites de esa máquina.',
        'ANSI/SAIA A92.24; ANSI/SAIA A92.22'),
      mc('x07c', 'm2',
        '¿Quién necesita capacitación en MEWP según las normas ANSI A92?',
        ['Solo los operadores; los ocupantes y supervisores solo necesitan una plática', 'Los operadores y el gerente de seguridad que firma las evaluaciones', '+Los operadores, los ocupantes (instruidos) y los supervisores que los dirigen', 'Todos en la obra, incluso los que nunca se acercan a una plataforma'],
        'Los operadores reciben teoría, práctica y evaluación; a los ocupantes se les instruye sobre uso seguro, protección contra caídas y controles de emergencia; los supervisores que dirigen operadores de MEWP también se capacitan.',
        'ANSI/SAIA A92.24; 1926.21(b)(2)')
    ] },

    /* =====================================================================
       MÓDULO 3 — Inspección previa al uso y familiarización (5 espacios, 1 crítico)
       ===================================================================== */
    { id: 'x08', area: 'm3', critical: true, scenario: true, tag: 'inspección previa / sacar de servicio', pool: [
      mc('x08a', 'm3',
        '6:55 a. m. En la vuelta de inspección a la pluma de 45 pies, Tasha encuentra aceite hidráulico goteando de una manguera en la tornamesa. Ray dice que "ha estado sudando así toda la semana". ¿Qué hace ella?',
        ['La limpia, la usa hoy y le deja la nota a Owen cuando pase a la hora de la comida', 'La usa bajito y despacio con un vigía hasta que Owen la revise', '+La etiqueta fuera de servicio, se lleva la llave y llama a Owen antes de que alguien la use', 'Deja que Ray decida, porque él la usa más y conoce la máquina'],
        'Un defecto encontrado en la inspección previa al uso significa que la máquina no se usa hasta que una persona calificada la repare. Etiquétala, llévate la llave, repórtalo. Una fuga puede ser una manguera que está fallando bajo carga.',
        '1926.453(b)(2)(i); ANSI/SAIA A92.22'),
      mc('x08b', 'm3',
        'La prueba de los controles de tierra de la tijera sale bien, pero el paro de emergencia de la plataforma no detiene la máquina. Marco necesita el ducto colgado para las 10. ¿Qué decides?',
        ['Úsala: los controles de tierra todavía sirven de respaldo', 'Úsala, con un vigía parado en los controles de tierra toda la mañana', '+Etiquétala fuera de servicio hasta que la reparen y consigue otra plataforma', 'Úsala, pero mantén la plataforma abajo de 10 pies hoy'],
        'Los controles se prueban cada día antes de usar la máquina y deben estar en condiciones seguras. Un paro de emergencia que falla saca la máquina de servicio. Una plataforma de repuesto es la solución para el programa, no un atajo.',
        '1926.453(b)(2)(i); OSHA Hazard Alert 3842'),
      mc('x08c', 'm3',
        '¿Cuándo se debe hacer la inspección previa al uso y la prueba de funciones?',
        ['Una vez por semana, por el técnico de la renta el día de la entrega', 'Cada 3 meses o 150 horas de uso, lo que pase primero', '+Antes de usarla en cada turno, incluyendo la prueba de controles de tierra y de plataforma', 'Solo después de mover la máquina a otra área de la obra'],
        'Antes de cada turno, antes de usarla. Las inspecciones frecuentes (3 meses / 150 horas) y anuales las hace un mecánico calificado, y no reemplazan la revisión diaria.',
        '1926.453(b)(2)(i); ANSI/SAIA A92.22')
    ] },

    { id: 'x09', area: 'm3', critical: false, scenario: true, tag: 'escena boom-inspect', pool: [
      hot('x09a', 'm3', 'boom-inspect',
        'Vuelta de inspección previa a la pluma de 45 pies. Selecciona cada defecto que debe sacar esta máquina de servicio.',
        ['boom-tire-damage', 'boom-hyd-leak', 'boom-pin-retainer'],
        'La llanta despedazada, la fuga hidráulica y el retenedor de perno que falta. Cada uno puede fallar bajo carga. La calcomanía de inspección anual vigente y el tapón de combustible están bien.',
        '1926.453(b)(2)(i); ANSI/SAIA A92.22'),
      hot('x09b', 'm3', 'boom-inspect',
        'Vuelta de inspección previa a la pluma de 45 pies, lado de la plataforma. Selecciona cada defecto en la plataforma.',
        ['boom-gate-tied', 'boom-anchor-damaged', 'boom-estop-broken', 'boom-decal-missing'],
        'Puerta amarrada abierta, anclaje para el cordón doblado, paro de emergencia roto y falta la calcomanía de capacidad. Repara o etiqueta fuera de servicio antes de que alguien suba: no te puedes amarrar a un anclaje doblado ni respetar una capacidad que no puedes leer.',
        '1926.453(b)(2)(v); 1926.453(b)(2)(vi)'),
      hot('x09c', 'm3', 'boom-inspect',
        'Antes de usar esta pluma, Tasha revisa los papeles y las calcomanías. Selecciona cada problema.',
        ['boom-manual-missing', 'boom-decal-missing'],
        'La caja del manual está vacía y falta la calcomanía de capacidad. El manual tiene que estar en la máquina, y el operador tiene que conocer la carga nominal. La calcomanía anual está vigente.',
        '1926.453(b)(2)(vi); ANSI/SAIA A92.22')
    ] },

    { id: 'x10', area: 'm3', critical: false, scenario: true, tag: 'escena scissor-inspect', pool: [
      hot('x10a', 'm3', 'scissor-inspect',
        'Inspección previa de la tijera del atrio. Selecciona cada defecto en el barandal y la puerta.',
        ['sc-rail-pin-missing', 'sc-gate-broken'],
        'El perno del barandal que falta y la puerta que no cierra. En una tijera, el barandal es la protección contra caídas: si el barandal tiene un problema, la plataforma no sube.',
        '1926.451(g)(4); OSHA Hazard Alert 3842'),
      hot('x10b', 'm3', 'scissor-inspect',
        'Inspección previa de la tijera del atrio. Selecciona cada defecto en el chasis y la estructura.',
        ['sc-pothole-guard', 'sc-arm-crack', 'sc-charger-cord'],
        'Protector contra baches doblado, soldadura del brazo de tijera estrellada y cable del cargador deshilachado. El brazo de seguridad está guardado bien y el manual está presente.',
        'ANSI/SAIA A92.22; 1926.453(b)(2)(i)'),
      hot('x10c', 'm3', 'scissor-inspect',
        'Inspección previa de la tijera del atrio. Selecciona cada defecto en la plataforma.',
        ['sc-controls-loose', 'sc-deck-pin', 'sc-rail-pin-missing'],
        'La caja de control colgando de su cable, falta el perno de la cubierta de extensión y falta el perno del barandal. Una caja de control suelta se puede golpear y mover la máquina, y una cubierta sin perno se puede deslizar.',
        'ANSI/SAIA A92.22; 1926.451(g)(4)')
    ] },

    { id: 'x11', area: 'm3', critical: false, scenario: true, tag: 'prueba de funciones / orden', pool: [
      seq('x11a', 'm3',
        'Pon en orden la inspección previa al uso de Tasha en la pluma de 45 pies.',
        ['Revisar el manual, las calcomanías y el registro de inspección anual',
         'Dar la vuelta: llantas, fugas, estructura, pernos, plataforma, puerta y anclaje',
         'Probar los controles de tierra, incluyendo el paro de emergencia y el descenso de emergencia',
         'Probar los controles de la plataforma, incluyendo el paro de emergencia y las alarmas',
         'Anotar los resultados y etiquetar fuera de servicio lo que haya fallado'],
        'Papeles, vuelta, controles de tierra, controles de plataforma, registro. Probar primero los controles de tierra demuestra que puedes bajar a alguien antes de que alguien suba.',
        '1926.453(b)(2)(i); ANSI/SAIA A92.22'),
      mc('x11b', 'm3',
        '¿Por qué Tasha prueba los controles de tierra (inferiores) en cada inspección previa?',
        ['Son los únicos controles que la norma de OSHA para plataformas elevadoras pide que pruebe el operador', '+Los controles inferiores anulan los superiores: bajan la plataforma en una emergencia', 'Los controles de la plataforma los prueba el mecánico, no el operador', 'Usarlos cada mañana mantiene cargadas la batería y la bomba'],
        'Los controles inferiores anulan los superiores. Si no funcionan, no tienes forma de bajar a alguien cuando el operador no puede manejar la máquina.',
        '1926.453(b)(2)(ix); 1926.453(b)(2)(i)'),
      mc('x11c', 'm3',
        'Ray dice que los controles "estaban bien ayer" y se salta la prueba de funciones. ¿Qué dice la regla?',
        ['Probarlos una vez por semana basta si nada ha cambiado', '+Los controles se deben probar cada día antes de usar la máquina', 'Solo los operadores nuevos tienen que probar los controles cada día', 'Probarlos es trabajo de la compañía de renta, no del operador'],
        'Los controles se prueban cada día antes de usar la máquina, todos los días. Ayer no es hoy.',
        '1926.453(b)(2)(i)')
    ] },

    { id: 'x12', area: 'm3', critical: false, scenario: true, tag: 'frecuente / anual / familiarización', pool: [
      mc('x12a', 'm3',
        'Owen revisa el horómetro de una tijera que lleva 10 semanas en la obra: 162 horas desde su última inspección frecuente. ¿Qué toca?',
        ['Nada hasta que se cumplan los 3 meses', '+Una inspección frecuente ya, porque las 150 horas llegaron primero', 'Solo la inspección anual, que toca a los 13 meses', 'Solo una inspección previa al uso bien hecha hoy'],
        'La inspección frecuente toca a los 3 meses o 150 horas, lo que pase primero, y la hace un mecánico calificado.',
        'ANSI/SAIA A92.22'),
      mc('x12b', 'm3',
        '¿Cada cuándo toca la inspección anual de una MEWP?',
        ['Cada 24 meses, en el patio de la renta', 'Cada 12 meses exactos, al día', '+A más tardar 13 meses después de la anterior', 'Solo después de una reparación mayor a la pluma o al chasis'],
        'A más tardar 13 meses después de la última anual, por una persona calificada. Revisa la calcomanía y los registros en la inspección previa.',
        'ANSI/SAIA A92.22'),
      multi('x12c', 'm3',
        'Owen está familiarizando a Dee con una tijera nueva. Selecciona todo lo que cubre la familiarización.',
        ['+Dónde se guardan los manuales y que estén en la máquina', '+Qué hace cada control de la plataforma y de tierra', '+Los controles de emergencia y el descenso de emergencia', '+Los dispositivos de seguridad y los límites de ese modelo', 'Volver a escribir el plan de rescate de la obra'],
        'La familiarización cubre los manuales, los controles e indicadores, los controles y procedimientos de emergencia, los límites de operación y los dispositivos de seguridad de esa marca y modelo.',
        'ANSI/SAIA A92.24')
    ] },

    /* =====================================================================
       MÓDULO 4 — Planea el trabajo: evaluación de riesgos del lugar de trabajo (5 espacios, 1 crítico)
       ===================================================================== */
    { id: 'x13', area: 'm4', critical: true, scenario: true, tag: 'terreno / pendiente', pool: [
      mc('x13a', 'm4',
        'Después de dos días de lluvia, Nina quiere poner la pluma de 60 pies sobre el relleno detrás de la banqueta nueva del lado norte. Una bota se hunde una pulgada en la tierra. ¿Qué decides?',
        ['Instálala ahí, pero mantén la pluma corta y baja todo el día', '+No: muévete a terreno firme o usa tapetes certificados, y revisa el límite de pendiente', 'Instálala ahí, mientras la alarma de inclinación no suene con la pluma extendida', 'Sácales aire a las llantas para repartir el peso de las ruedas'],
        'El terreno blando cede bajo el peso de las ruedas, sobre todo cuando la pluma gira hacia afuera. Primero apoyo firme y nivelado: cambia de lugar o usa tapetes certificados, y quédate dentro de la pendiente permitida.',
        '1926.453(b)(2)(vii); ANSI/SAIA A92.22'),
      mc('x13b', 'm4',
        'El lote norte tiene una pendiente de unos 4° hacia River Road. La calcomanía de la pluma permite 5° para manejar recogida, pero pide el chasis nivelado para elevar. Nina quiere elevarla donde está. ¿Qué haces?',
        ['Elévala: 4° está debajo de los 5° de la calcomanía', '+No la eleves: la pendiente para manejar no es la pendiente para elevar', 'Elévala despacio, con la alarma de inclinación silenciada para que no corte', 'Pon calzas en las ruedas de abajo y luego elévala ahí'],
        'Los límites de pendiente para trasladarse y para trabajar en altura son distintos. Si el manual pide nivel para elevar, busca o prepara un lugar firme y nivelado antes de subir.',
        '1926.453(b)(2)(vii); ANSI/SAIA A92.20'),
      mc('x13c', 'm4',
        'Ray estaciona la pluma en una pendiente y piensa trabajar desde ahí. ¿Qué exige la 1926.453 antes de que suba?',
        ['Nada más, mientras el freno de estacionamiento aguante en la pendiente', '+Frenos puestos, y calzas en las ruedas si se pueden poner con seguridad', 'Voltear las ruedas delanteras hacia la fachada del edificio', 'Un vigía del lado de abajo, nada más'],
        'Frenos puestos, y calzas en las ruedas en una pendiente cuando se puedan poner con seguridad. Los estabilizadores, si se usan, van sobre bases o una superficie sólida.',
        '1926.453(b)(2)(vii)')
    ] },

    { id: 'x14', area: 'm4', critical: false, scenario: true, tag: 'escena northlot', pool: [
      hot('x14a', 'm4', 'northlot',
        'Lote norte, montaje del muro cortina. Selecciona cada peligro que podría voltear la máquina.',
        ['nl-slope', 'nl-soft-ground', 'nl-overload', 'nl-wind'],
        'Desnivelada en la pendiente, una rueda sobre relleno blando, la plataforma sobrecargada y viento fuerte sobre una pieza de vidrio. Cualquiera puede voltear una pluma; juntos se suman.',
        '1926.453(b)(2)(vi); 1926.453(b)(2)(vii); ANSI/SAIA A92.22'),
      hot('x14b', 'm4', 'northlot',
        'Lote norte, montaje del muro cortina. Selecciona cada peligro relacionado con cómo se protege o se posiciona a la gente en altura.',
        ['nl-tie-beam', 'nl-overhead-crush', 'nl-power-line'],
        'Amarrado al acero del edificio, subiendo bajo el acero de la marquesina y la pluma cerca de la línea de 13.2 kV. El trabajador enganchado al anclaje de la plataforma en la otra canastilla está bien.',
        '1926.453(b)(2)(iii); 1926.416(a)(1); ANSI/SAIA A92.22'),
      hot('x14c', 'm4', 'northlot',
        'Lote norte. Selecciona cada peligro que tu evaluación de riesgos del lugar de trabajo debió detectar antes de que alguien subiera.',
        ['nl-power-line', 'nl-soft-ground', 'nl-traffic', 'nl-wind'],
        'La línea eléctrica, el relleno blando, la ruta de camiones bajo la pluma y el viento. La plataforma con barricadas está bien instalada.',
        'ANSI/SAIA A92.22; 1926.416(a)(3)')
    ] },

    { id: 'x15', area: 'm4', critical: false, scenario: true, tag: 'viento', pool: [
      mc('x15a', 'm4',
        'El anemómetro de la obra marca ráfagas de hasta 31 mph. La pluma de Nina está clasificada para 28 mph y ella está por subir una pieza de vidrio. ¿Qué haces?',
        ['Adelante: el viento promedio está debajo de 28 mph, las ráfagas no cuentan', 'Adelante, pero mantén el vidrio acostado y bajo sobre el piso de la plataforma', '+Quédate abajo hasta que el viento, con ráfagas, esté dentro del límite', 'Sube sin el vidrio y colócalo cuando pasen las ráfagas'],
        'Sigue la velocidad de viento que da el fabricante, y las ráfagas cuentan. Las cargas grandes y planas como el vidrio agregan carga de viento que el límite tal vez no cubre.',
        'ANSI/SAIA A92.22; OSHA Hazard Alert 3842'),
      mc('x15b', 'm4',
        'Vic quiere usar una de las tijeras del atrio afuera, en la fachada norte. Su calcomanía dice "INDOOR USE ONLY" (solo para uso en interiores). ¿Qué significa?',
        ['Está bien afuera si no hay viento', '+Está clasificada para cero viento; no sale afuera', 'Puede salir, pero con una sola persona arriba', 'Puede salir si se queda abajo de 10 pies'],
        'Una MEWP solo para interiores tiene clasificación de cero viento. Usa una máquina para exteriores y respeta sus límites de viento y de ocupantes.',
        'ANSI/SAIA A92.20'),
      mc('x15c', 'm4',
        'La calcomanía de una tijera para exteriores dice 2 personas adentro, 1 persona afuera. ¿Por qué?',
        ['Un error de impresión; el número de interiores aplica en todos lados', '+El viento afuera sobre la gente y el equipo reduce el margen de estabilidad', 'Afuera, la segunda persona tiene que estar en el suelo como vigía', 'Las baterías se descargan más rápido afuera con el frío y el viento'],
        'El viento empuja a todos y a todo lo que está en la plataforma. Sigue la calcomanía para el lugar donde trabajas, adentro o afuera.',
        'ANSI/SAIA A92.20; OSHA Hazard Alert 3842')
    ] },

    { id: 'x16', area: 'm4', critical: false, scenario: true, tag: 'contenido de la evaluación de riesgos', pool: [
      multi('x16a', 'm4',
        'Tasha está llenando la evaluación de riesgos del lugar de trabajo para el trabajo de Nina en el muro cortina. Selecciona todo lo que debe cubrir.',
        ['+Condiciones del terreno y pendiente', '+Estructuras de arriba y líneas eléctricas', '+Viento y clima', '+Tráfico y gente abajo', '+Cómo rescatamos a alguien de la plataforma', 'El sindicato local de los vidrieros'],
        'Terreno, pendiente, peligros de arriba, líneas eléctricas, viento, tráfico y el plan de rescate. La idea es escoger la máquina y el montaje correctos antes de que alguien suba.',
        'ANSI/SAIA A92.22; 1926.416(a)(3)'),
      mc('x16b', 'm4',
        '¿Cuándo se hace la evaluación de riesgos del lugar de trabajo?',
        ['Después del primer incidente o casi accidente con esa plataforma, cuando está fresco', '+Antes de usarla en la tarea, y otra vez cuando cambian las condiciones', 'Una vez por proyecto, al llegar a la obra, y se archiva', 'Solo para elevadores de pluma que trabajan a más de 40 pies'],
        'Antes de usarla, y vuelve a revisarla cuando las cosas cambian: lluvia, una tarea nueva, otro lugar, trabajo nuevo arriba.',
        'ANSI/SAIA A92.22'),
      mc('x16c', 'm4',
        'Marco pregunta para qué sirve de verdad la evaluación de riesgos. ¿Mejor respuesta?',
        ['Papeleo que el dueño necesita para el expediente del seguro', '+Para escoger primero la máquina, el montaje, los controles y el plan de rescate', 'Para decidir qué cuadrilla se queda con la plataforma y las horas extra', 'Para reemplazar la inspección previa al uso del operador'],
        'La evaluación de riesgos guía el plan de uso seguro: selección de máquina, posición, controles y rescate. La inspección previa revisa la máquina; la evaluación de riesgos revisa el trabajo.',
        'ANSI/SAIA A92.22')
    ] },

    { id: 'x17', area: 'm4', critical: false, scenario: true, tag: 'tráfico / zona de exclusión', pool: [
      mc('x17a', 'm4',
        'La ruta de entregas al andén de carga pasa justo debajo de la pluma de Nina. ¿Qué debe incluir el plan?',
        ['Un letrero en la entrada que diga "Mira arriba: plataforma trabajando"', '+Barricadas y una zona de exclusión, más un bandero para los camiones', 'Nada: los choferes pueden ver una plataforma de ese tamaño desde la entrada', 'Trabajar solo a la hora de la comida, cuando paran las entregas'],
        'Aísla el área de trabajo. El control de tráfico y las barricadas evitan que los vehículos golpeen la máquina y mantienen a la gente fuera de debajo de la plataforma.',
        'OSHA Hazard Alert 3842; ANSI/SAIA A92.22'),
      mc('x17b', 'm4',
        '¿Por qué hay que mantener a la gente fuera de debajo de la plataforma de una pluma trabajando?',
        ['Para que no distraigan al operador mientras coloca', '+Pueden caer herramientas de la plataforma y ahí gira la pluma', 'Porque OSHA prohíbe caminar a menos de 50 pies de una plataforma trabajando', 'Para que la alarma de movimiento no descargue la batería'],
        'Objetos que caen y la pluma que gira. Pon barricadas abajo y amarra las herramientas donde puedas.',
        '1926.21(b)(2); ANSI/SAIA A92.22'),
      mc('x17c', 'm4',
        'Un montacargas necesita pasar junto a la tijera en el pasillo del atrio. ¿Cuál es el montaje seguro?',
        ['El montacargas toca el claxon y pasa despacio', '+Conos alrededor de la plataforma y un vigía que pare el tráfico', 'El operador de la tijera le hace señas al montacargas para que pase', 'El montacargas pasa por el otro lado de la columna, fuera del giro'],
        'Aísla la plataforma con conos o barricadas y controla el tráfico. Una tijera golpeada se puede voltear.',
        'OSHA Hazard Alert 3842')
    ] },

    /* =====================================================================
       MÓDULO 5 — En la plataforma: protección contra caídas y capacidad (5 espacios, 2 críticos)
       ===================================================================== */
    { id: 'x18', area: 'm5', critical: true, scenario: true, tag: 'amarrado a la plataforma', pool: [
      mc('x18a', 'm5',
        'En el muro cortina, Ray engancha su cordón al acero del edificio "porque es más fuerte que ese anillito". ¿Qué decides?',
        ['Está bien: la viga es mucho más fuerte que lo que pide la regla de 5,000 libras', 'Está bien, mientras mantenga la canastilla cerca de la viga', '+Engánchate al anclaje de la plataforma; está prohibido amarrarse al edificio', 'Usa un cordón de dos ramales: uno a la viga y otro a la plataforma'],
        'Si la pluma se mueve o baja mientras está amarrado al edificio, lo saca de la canastilla o lo deja colgado del acero. Amárrate solo al anclaje que pone el fabricante en la plataforma.',
        '1926.453(b)(2)(iii); 1926.453(b)(2)(v)'),
      mc('x18b', 'm5',
        '¿Dónde engancha su cordón un ocupante de un elevador de pluma?',
        ['Al riel superior del barandal, justo en el poste de la esquina', 'A la columna o placa embebida más cercana del edificio', '+Al anclaje del fabricante en la plataforma', 'Al anillo D de la espalda del otro ocupante'],
        'A la pluma o a la canastilla, en el punto de anclaje del fabricante. Nunca a un barandal, al edificio ni a otro equipo.',
        '1926.453(b)(2)(v); 1926.453(b)(2)(iii)'),
      mc('x18c', 'm5',
        'El vidriero de Nina necesita alcanzar un parteluz a 3 pies más allá del barandal. Quiere engancharse a la placa embebida del parteluz y asomarse. ¿Qué haces?',
        ['Déjalo: la placa está certificada y él sigue enganchado', 'Déjalo, si mantiene por lo menos un pie en el piso de la plataforma', '+Detenlo y reposiciona la plataforma para que quede a su alcance', 'Dale un cordón más largo enganchado a la plataforma'],
        'Nada de amarrarse al edificio y nada de asomarse. Mueve la máquina, mantén los dos pies en el piso y quédate enganchado a la plataforma.',
        '1926.453(b)(2)(iii); 1926.453(b)(2)(iv)')
    ] },

    { id: 'x19', area: 'm5', critical: true, scenario: true, tag: 'capacidad de la plataforma', pool: [
      num('x19a', 'm5',
        'La pluma de 60 pies tiene capacidad de 500 libras sin restricción. Nina (165 libras) y Ray (215 libras) están en la canastilla con 45 libras de herramienta y 30 libras de sellador y calzas. ¿Cuántas libras más pueden agregar y quedarse en o debajo de la capacidad sin restricción?',
        45, 0, 'libras',
        '165 + 215 + 45 + 30 = 455 libras. 500 − 455 = 45 libras. Todo cuenta: gente, herramienta y material. Nunca pases el límite de carga del fabricante.',
        '1926.453(b)(2)(vi)'),
      mc('x19b', 'm5',
        'La tijera de 32 pies tiene capacidad de 700 libras. Vic (230 libras) y Dee (150 libras) cargan 180 libras de tubo y 60 libras de herramienta, y luego quieren subir una caja de conexiones de 120 libras. ¿Qué decides?',
        ['Súbanla: la capacidad ya trae un factor de seguridad', '+No: el total es 740 libras, hagan dos viajes', 'Súbanla, pero que Dee se pare en la cubierta de extensión', 'Súbanla, mientras la alarma de sobrecarga no suene'],
        '740 libras es más de 700. Nunca pases la carga nominal. Hagan dos viajes, y no usen la alarma de sobrecarga como báscula.',
        '1926.453(b)(2)(vi); 1926.454(a)(4)'),
      mc('x19c', 'm5',
        'La pluma tiene capacidad de 500 libras sin restricción y 1,000 libras restringida. La cuadrilla de Nina carga 820 libras (dos personas, una pieza de vidrio y el levantador de ventosa). ¿Qué significa eso?',
        ['Todavía pueden trabajar en cualquier punto del alcance completo', '+Solo pueden trabajar dentro del rango restringido', 'Tienen que subir a una tercera persona para equilibrar la carga', 'La capacidad restringida solo aplica a trabajo en interiores'],
        'Con más de 500 libras, la pluma está en su rango restringido: alcance limitado según la tabla del fabricante. Si el montaje necesita el alcance completo, reduce la carga.',
        '1926.453(b)(2)(vi); ANSI/SAIA A92.20')
    ] },

    { id: 'x20', area: 'm5', critical: false, scenario: true, tag: 'arnés vs. cinturón corporal', pool: [
      mc('x20a', 'm5',
        'Un inspector que viene de visita llega con un cinturón corporal y un cordón de 6 pies y quiere subir a la pluma. ¿Qué necesita?',
        ['Nada más: un cinturón está bien con cualquier cordón amortiguador', '+Un arnés de cuerpo completo: los cinturones corporales no se permiten para detener caídas', 'Un segundo cordón para quedar doblemente amarrado a la canastilla', 'Nada: los visitantes que solo van de pasajeros están exentos de la regla'],
        'Un cordón de 6 pies puede detener una caída, así que es detención de caídas, y los cinturones corporales están prohibidos para detener caídas desde 1998. Regla del curso y de Upchurch: arnés de cuerpo completo, cordón al anclaje de la plataforma.',
        '1926.502(d); 1926.453(b)(2)(v)'),
      mc('x20b', 'm5',
        '¿Cuándo se acepta todavía un cinturón corporal en una plataforma elevadora según OSHA?',
        ['Siempre que el cordón mida 2 pies o menos', '+Solo como restricción, donde te impide llegar al borde', 'Solo en plataformas de tijera, nunca en elevadores de pluma', 'Nunca, para nada, en ningún tipo de plataforma, desde enero de 1998'],
        'Un cinturón corporal se permite solo como restricción, donde el cordón evita que caigas del todo. Cualquier cosa que pueda detener una caída necesita arnés de cuerpo completo.',
        '1926.453(b)(2)(v); 1926.502(e)'),
      mc('x20c', 'm5',
        'Dee pregunta por qué el elevador de pluma necesita arnés y la tijera no. ¿Mejor respuesta?',
        ['Las plumas son más altas, y la regla del arnés empieza a los 25 pies', '+Las plumas pueden expulsar gente; las tijeras son andamios con barandal', 'Las tijeras nunca se mueven con gente arriba', 'El arnés es opcional en las dos; lo decide la cuadrilla'],
        'Las plumas son plataformas elevadoras: siempre amarrado a la pluma o a la canastilla. Las tijeras son andamios: el barandal completo es la protección contra caídas, salvo que el fabricante o el empleador pidan más.',
        '1926.453(b)(2)(v); 1926.451(g)(1)')
    ] },

    { id: 'x21', area: 'm5', critical: false, scenario: true, tag: 'pies en el piso', pool: [
      mc('x21a', 'm5',
        'A Vic le faltan 2 pies para llegar al colgador de los rociadores. Quiere pararse en el riel intermedio. ¿Qué debe hacer?',
        ['Pararse en el riel intermedio, mientras se agarre del riel superior', 'Poner una cubeta volteada en el piso y pararse en ella', '+Bajar, reposicionar y subir para que el trabajo quede a su alcance', 'Pedirle a Dee que lo agarre del cinturón mientras se estira'],
        'Párate firme en el piso. Nada de subirte o sentarte en el barandal, y nada de tablones, escaleras o cubetas para ganar altura.',
        '1926.453(b)(2)(iv); OSHA Hazard Alert 3842'),
      mc('x21b', 'm5',
        'Alguien pone una escalera de tijera de 4 pies en el piso de la tijera para alcanzar el ducto. ¿Por qué está mal?',
        ['No está mal, si la escalera es de fibra de vidrio', '+Lo pone por encima del barandal, así que el barandal ya no sirve', 'Solo es problema con la plataforma a más de 20 pies', 'Las patas de la escalera pueden dañar el piso de la plataforma'],
        'El barandal solo protege a alguien parado en la plataforma. Una escalera o una cubeta te ponen por encima. Usa una plataforma más alta.',
        '1926.453(b)(2)(iv); 1926.451(g)(4)'),
      mc('x21c', 'm5',
        'Ray se sienta en el riel superior de la canastilla para alcanzar un antepecho. ¿Qué dice la 1926.453?',
        ['Está bien, mientras siga amarrado a la plataforma', '+Párate en el piso de la canastilla; nunca te sientes ni te subas al borde', 'Está bien, mientras la pluma esté retraída', 'Solo es problema cuando hace viento'],
        'Párate en el piso. Sentarse o subirse al borde está prohibido, amarrado o no. Mejor reposiciona la máquina.',
        '1926.453(b)(2)(iv)')
    ] },

    { id: 'x22', area: 'm5', critical: false, scenario: true, tag: 'barandal de la tijera', pool: [
      mc('x22a', 'm5',
        '¿A qué altura exige la regla de andamios protección contra caídas en la plataforma de una tijera?',
        ['4 pies o más', '6 pies o más', '+Más de 10 pies', '25 pies o más'],
        'A más de 10 pies sobre un nivel inferior. Las tijeras vienen con barandal: mantenlo completo y la puerta cerrada a cualquier altura.',
        '1926.451(g)(1)'),
      mc('x22b', 'm5',
        'Dee deja la puerta de la tijera abierta con una cubeta para pasar tubo. ¿Cuál es la solución?',
        ['Está bien, mientras ella se quede lejos del lado de la puerta abierta', '+Cierra la puerta con el seguro; carga el material a nivel del suelo', 'Engancha un cordón de repuesto de lado a lado como barandal', 'Está bien, mientras la plataforma se quede abajo de 20 pies'],
        'Una puerta abierta es un lado abierto. La protección es barandal en todos los lados abiertos. Carga en el suelo y luego cierra la puerta.',
        '1926.451(g)(4); OSHA Hazard Alert 3842'),
      mc('x22c', 'm5',
        'La cubierta de extensión de una tijera tiene capacidad de 250 libras. Dee (150 libras) se para en ella con una bolsa de herramienta de 40 libras y una caja de conexiones de 70 libras. ¿Está bien?',
        ['Sí: toda la plataforma tiene capacidad de 700 libras', '+No: son 260 libras, más que el límite de 250 libras de la cubierta', 'Sí, mientras Vic se quede atrás en la cubierta principal', 'Sí, mientras la cubierta esté totalmente extendida'],
        'La cubierta de extensión tiene su propio límite. 260 libras es más de 250. Pasa la caja a la cubierta principal o hagan dos viajes.',
        '1926.453(b)(2)(vi); 1926.454(a)(4)')
    ] },

    /* =====================================================================
       MÓDULO 6 — Manejo y posicionamiento (5 espacios, 1 crítico)
       ===================================================================== */
    { id: 'x23', area: 'm6', critical: true, scenario: true, tag: 'atrapamiento / aplastamiento arriba', pool: [
      mc('x23a', 'm6',
        'Dee maneja la tijera elevada debajo del ducto del atrio con las manos en los controles. El barandal está 2 pies abajo del ducto y acercándose. ¿Qué debió hacer?',
        ['Manejar más rápido para pasar el ducto antes de que se cerrara el espacio', 'Subir más la plataforma para librar la parte de abajo del ducto', '+Detenerse antes, revisar el espacio libre y bajar antes de pasar por debajo', 'Agacharse debajo del riel superior y seguir manejando por debajo'],
        'Mira arriba antes de subir o de pasar por debajo. Detente antes de las estructuras de arriba, revisa el espacio libre y acércate despacio. La protección secundaria ayuda, pero es el respaldo, no el plan.',
        'ANSI/SAIA A92.22; OSHA Hazard Alert 3842'),
      mc('x23b', 'm6',
        'La tijera tiene una barra de protección secundaria que detiene las funciones cuando se presiona. ¿Cuál es la forma correcta de pensar en ella?',
        ['Significa que el operador ya no tiene que vigilar arriba', '+Es un respaldo: igual planeas cómo acercarte y miras arriba', 'Amárrala con cinta: causa paros molestos cerca de los ductos', 'Solo importa afuera, debajo de marquesinas y acero'],
        'La protección secundaria reduce la posibilidad de quedar aplastado contra una estructura de arriba. Nunca la anules, y nunca dependas de ella en lugar de acercarte con cuidado.',
        'ANSI/SAIA A92.22'),
      mc('x23c', 'm6',
        'Nina está subiendo la canastilla de la pluma bajo el acero de la marquesina de la entrada. Está de frente al muro, inclinada sobre los controles. ¿Cuál es el peligro más inmediato?',
        ['Volcadura por el alcance largo hacia el muro', '+Quedar aplastada entre los controles y el acero de la marquesina', 'Electrocución por las luces de la marquesina', 'Una batería muerta que la deje atorada en lo alto'],
        'Inclinarse sobre los controles mientras subes bajo acero es el montaje clásico de atrapamiento: el operador queda prensado contra los controles, y eso puede mantener la máquina en movimiento. Mira arriba, párate derecho, acércate despacio.',
        'ANSI/SAIA A92.22; 1926.21(b)(2)')
    ] },

    { id: 'x24', area: 'm6', critical: false, scenario: true, tag: 'escena atrium', pool: [
      hot('x24a', 'm6', 'atrium',
        'Instalaciones MEP en el atrio. Selecciona cada peligro que pone a un trabajador por encima o fuera del barandal.',
        ['at-climb-rails', 'at-ladder-on-platform', 'at-gate-open'],
        'Parado en el riel intermedio, una escalera de tijera en el piso de la plataforma y la puerta abierta con algo atravesado. La plataforma con la puerta cerrada y los ocupantes dentro del barandal está bien.',
        '1926.453(b)(2)(iv); 1926.451(g)(4)'),
      hot('x24b', 'm6', 'atrium',
        'Instalaciones MEP en el atrio. Selecciona cada peligro relacionado con el movimiento o traslado de una tijera.',
        ['at-floor-opening', 'at-drive-debris', 'at-overhead-duct'],
        'Manejar hacia un hueco en el piso sin cubierta, manejar elevada sobre cables y escombro, y subir contra el ducto. La plataforma con vigía y conos está bien instalada.',
        '1926.452(w)(6); ANSI/SAIA A92.22'),
      hot('x24c', 'm6', 'atrium',
        'Instalaciones MEP en el atrio. Selecciona cada peligro de aplastamiento o prensado.',
        ['at-overhead-duct', 'at-ground-pinch'],
        'El ocupante cerca del ducto mientras sube y el trabajador en el suelo metiendo la mano entre los brazos de la tijera. Mantén a todos lejos de los brazos de la tijera cuando la plataforma se mueve.',
        'ANSI/SAIA A92.22')
    ] },

    { id: 'x25', area: 'm6', critical: false, scenario: true, tag: 'traslado elevado', pool: [
      mc('x25a', 'm6',
        'Ray quiere manejar la pluma de 45 pies a lo largo de la fachada norte con Nina en la canastilla y la pluma arriba. ¿Cuándo se permite?',
        ['Nunca: ninguna plataforma elevadora se puede trasladar con alguien elevado', 'Siempre, mientras maneje a la velocidad más baja', '+Solo si la máquina está diseñada específicamente para trasladarse elevada', 'Solo con un vigía caminando junto al chasis'],
        'Una plataforma elevadora no se mueve con trabajadores elevados salvo que esté diseñada específicamente para eso. Las plumas autopropulsadas Tipo 3 lo están; sigue los límites del manual para terreno, pendiente y velocidad.',
        '1926.453(b)(2)(viii)'),
      mc('x25b', 'm6',
        'Según la regla de andamios móviles, ¿cómo debe estar el piso antes de que los trabajadores vayan arriba de una tijera que se está moviendo?',
        ['Dentro de 10° de nivel y barrido', '+Dentro de 3° de nivel, sin hoyos, huecos ni obstáculos', 'Cualquier superficie que las llantas puedan subir a baja velocidad', 'Pavimento o concreto, con la pendiente que permita la máquina'],
        'Dentro de 3 grados de nivel y sin hoyos, huecos ni obstáculos. Despeja la ruta antes de manejar elevado.',
        '1926.452(w)(6)(i)'),
      mc('x25c', 'm6',
        'Antes de mover un elevador de pluma para trasladarlo entre áreas de trabajo, ¿qué exige la 1926.453?',
        ['Una nueva evaluación de riesgos del lugar de trabajo para la siguiente área', '+Revisar que la pluma esté en su soporte y los estabilizadores recogidos', 'Primero una inspección frecuente completa por un mecánico calificado', 'Desconectar los controles de la plataforma para el traslado'],
        'Pluma en su soporte, estabilizadores recogidos, y luego trasladar. Traslado elevado solo en máquinas diseñadas para eso.',
        '1926.453(b)(2)(xii)')
    ] },

    { id: 'x26', area: 'm6', critical: false, scenario: true, tag: 'ruta de traslado', pool: [
      mc('x26a', 'm6',
        'La ruta de traslado por el atrio cruza un escalón en la losa y un hueco en el piso sin cubierta cerca de la escalera. ¿Qué hace Vic?',
        ['Maneja elevada y le saca la vuelta con cuidado a los dos', '+La baja, hace que cubran el hueco y usa un vigía', 'Pasa rápido sobre ellos para que las ruedas brinquen el hueco', 'La sube más para que primero se abran los protectores contra baches'],
        'Los desniveles y los huecos voltean las tijeras. Baja la plataforma antes de moverte cerca de ellos, protege el hueco y consigue un vigía.',
        '1926.452(w)(6)(i); OSHA Hazard Alert 3842'),
      mc('x26b', 'm6',
        'Los protectores contra baches de la tijera están doblados y no se abren. ¿Por qué importa eso al manejar elevada?',
        ['No importa: son defensas que cuidan la pintura del chasis', '+Evitan que se voltee si una rueda cae; etiquétala fuera de servicio', 'Solo importan afuera, en grava y pavimento roto', 'Protegen la charola de la batería de banquetas y rampas'],
        'La protección contra baches es un dispositivo de estabilidad. Un dispositivo que falla es un defecto: etiquétala fuera de servicio.',
        'ANSI/SAIA A92.20; ANSI/SAIA A92.22'),
      mc('x26c', 'm6',
        'Nina tiene que cruzar el lote norte con la pluma recogida, y hay una banqueta nueva y una parte blanda. ¿Cuál es la forma segura?',
        ['Cruzar derecho a toda velocidad para terminar rápido', '+Planear una ruta que les saque la vuelta, manejar despacio y recogida, con vigía', 'Subir un poco la pluma para ver por encima de la banqueta', 'Sacarles aire a las llantas para cruzar la parte blanda sin hundirse'],
        'Planea la ruta de traslado como parte de la evaluación de riesgos. Recogida, despacio, sacándole la vuelta a los obstáculos, con vigía.',
        'ANSI/SAIA A92.22; 1926.453(b)(2)(xii)')
    ] },

    { id: 'x27', area: 'm6', critical: false, scenario: true, tag: 'acercamiento a estructuras de arriba', pool: [
      seq('x27a', 'm6',
        'Pon en orden el acercamiento al ducto del atrio.',
        ['Detente antes y mira arriba: identifica el ducto, la tubería principal y las vigas',
         'Asegúrate de que todos en la plataforma estén dentro del barandal, derechos y fuera del camino de los controles',
         'Sube o maneja despacio, una función a la vez',
         'Detente dejando espacio libre entre cabezas, manos y la estructura de arriba',
         'Haz el trabajo con los pies en el piso; reposiciona si no alcanzas'],
        'Mira, avisa, despacio, detente, trabaja. Funciones sencillas y lentas cerca de estructuras de arriba te dan tiempo para reaccionar.',
        'ANSI/SAIA A92.22'),
      seq('x27b', 'm6',
        'Pon en orden los pasos para mover una tijera por el atrio.',
        ['Camina la ruta: huecos, pendientes, escombro, cables, lo que hay arriba',
         'Corrige o pon barricadas a lo que encuentres y pon un vigía',
         'Baja la plataforma lo más que permita el trabajo',
         'Avisa a todos en la plataforma que la máquina se va a mover',
         'Maneja despacio, vigilando la ruta y lo que hay arriba'],
        'Camínala, corrígela, baja, avisa, maneja. Todas las personas en la plataforma deben saber antes de que la máquina se mueva.',
        '1926.452(w)(10); 1926.452(w)(6)'),
      mc('x27c', 'm6',
        'Al operar cerca de estructuras de arriba, ¿por qué usar una función a la vez?',
        ['Ahorra batería y aceite hidráulico en turnos largos', '+Las funciones combinadas son más difíciles de predecir y de parar cerca del acero', 'Los controles no permiten físicamente dos funciones a la vez', 'Solo se exige en plumas, nunca en plataformas de tijera'],
        'Funciones sencillas y lentas cerca de estructuras mantienen el movimiento predecible y te dan espacio para parar.',
        'ANSI/SAIA A92.22')
    ] },

    /* =====================================================================
       MÓDULO 7 — Líneas eléctricas (4 espacios, 1 crítico)
       ===================================================================== */
    { id: 'x28', area: 'm7', critical: true, scenario: true, tag: 'distancia de líneas eléctricas', pool: [
      mc('x28a', 'm7',
        'La línea de River Road es de 13.2 kV y está energizada. ¿Cuál es la distancia mínima que cualquier parte del elevador de pluma de Nina, la carga o la cuadrilla debe mantener de ella?',
        ['3 pies', '6 pies', '+10 pies', '20 pies'],
        'Por lo menos 10 pies para líneas de hasta 50 kV. Planea el montaje para que la máquina no pueda acercarse tanto, y trata la línea como energizada salvo que la compañía de luz confirme lo contrario.',
        '1926.416(a)(1); OSHA Aerial Lifts fact sheet'),
      mc('x28b', 'm7',
        'Marco dice que la compañía de luz no puede desenergizar la línea de River Road hasta el jueves. El único montaje de Nina deja la punta de la pluma a 8 pies de la línea. ¿Qué decides?',
        ['Adelante, con un vigía dedicado a vigilar la línea todo el tiempo', 'Adelante, mientras la pluma sea aislada', '+No: mantén 10 pies, o espera a que la compañía de luz la desenergice', 'Adelante, si la cuadrilla usa guantes y botas de hule'],
        'Menos de 10 pies no se permite para trabajadores no calificados. Las opciones son distancia, o desenergizar y aterrizar, o que la compañía de luz ponga protección. Un vigía te ayuda a mantener la distancia; no la reemplaza.',
        '1926.416(a)(1); OSHA Aerial Lifts fact sheet'),
      mc('x28c', 'm7',
        'Ray dice: "Tengo 11 pies de la canastilla a la línea, estamos bien". ¿Qué se le olvidó?',
        ['Nada: 11 pies es más que los 10 pies requeridos', '+Se mide desde cualquier parte de la máquina o de la carga, y las líneas se mecen', 'La línea probablemente está muerta tan lejos de una subestación', 'La regla de distancia solo importa en líneas de más de 50 kV'],
        'Mide desde la parte más cercana: pluma, jib, pieza de vidrio, herramientas. Considera el balanceo, la comba de la línea y el movimiento de la pluma. Diez pies es el mínimo, no la meta.',
        '1926.416(a)(1); OSHA Aerial Lifts fact sheet')
    ] },

    { id: 'x29', area: 'm7', critical: false, scenario: true, tag: 'más de 50 kV', pool: [
      num('x29a', 'm7',
        'Una línea de transmisión de 115 kV cruza el fondo del lote. Usando la regla de equipo relacionada (10 pies más 0.4 pulgadas por cada kV arriba de 50 kV), ¿cuál es la distancia mínima en pulgadas?',
        146, 1, 'pulgadas',
        '115 − 50 = 65 kV de más. 65 × 0.4 pulgadas = 26 pulgadas. 120 pulgadas (10 pies) + 26 pulgadas = 146 pulgadas, unos 12 pies 2 pulgadas. Pide el voltaje por escrito a la compañía de luz.',
        '1926.600(a)(6); 1926.416(a)(1)'),
      num('x29b', 'm7',
        'Una línea de 69 kV pasa cerca de un futuro estacionamiento de varios niveles. Usando 10 pies más 0.4 pulgadas por kV arriba de 50 kV, ¿cuál es la distancia mínima en pulgadas? (Redondea a la pulgada más cercana.)',
        128, 1, 'pulgadas',
        '69 − 50 = 19 kV de más. 19 × 0.4 = 7.6 pulgadas. 120 + 7.6 = 127.6, unas 128 pulgadas (10 pies 8 pulgadas).',
        '1926.600(a)(6); 1926.416(a)(1)'),
      num('x29c', 'm7',
        'Una línea de 138 kV está cerca del campus del hospital. Usando 10 pies más 0.4 pulgadas por kV arriba de 50 kV, ¿cuál es la distancia mínima en pulgadas? (Redondea a la pulgada más cercana.)',
        155, 1, 'pulgadas',
        '138 − 50 = 88 kV de más. 88 × 0.4 = 35.2 pulgadas. 120 + 35.2 = 155.2, unas 155 pulgadas (12 pies 11 pulgadas).',
        '1926.600(a)(6); 1926.416(a)(1)')
    ] },

    { id: 'x30', area: 'm7', critical: false, scenario: true, tag: 'qué hacer si hay contacto', pool: [
      mc('x30a', 'm7',
        'El jib toca la línea. La máquina está energizada y Nina está en la canastilla. ¿Qué debe hacer primero?',
        ['Bajar por la pluma lo más rápido que pueda con seguridad', 'Saltar de la canastilla al suelo y correr', '+Quedarse en la canastilla y alejar la pluma si los controles funcionan', 'Llamar a alguien en el suelo para que la ayude a salir'],
        'Quédate donde estás y mantén a los demás lejos. Si los controles funcionan, aléjate de la línea. Si te sales, te vuelves el camino a tierra.',
        '1926.416(a)(1); OSHA Aerial Lifts fact sheet'),
      mc('x30b', 'm7',
        'La pluma está en contacto con la línea. Dee corre hacia los controles de tierra para ayudar. ¿Qué debe hacer la cuadrilla?',
        ['Dejar que baje la pluma rápido desde los controles de tierra para liberar a Nina', '+Detenerla, mantener a todos lejos, llamar a la compañía de luz y al 911', 'Que primero se ponga botas y guantes de hule', 'Darle una vara de madera seca para empujar la pluma'],
        'El suelo alrededor de una máquina energizada puede estar vivo. Nadie toca la máquina ni se acerca hasta que la compañía de luz diga que la línea está muerta.',
        '1926.416(a)(1)'),
      mc('x30c', 'm7',
        'Si un incendio obliga al operador a dejar una máquina energizada, ¿cómo debe bajarse?',
        ['Bajarse normal, agarrado del barandal, un pie a la vez', '+Saltar lejos, caer con los pies juntos y luego alejarse arrastrando los pies', 'Deslizarse por la pluma, quedándose en la sección aislada', 'Correr rápido con pasos largos ya en el suelo'],
        'Salta lejos, cae con los pies juntos, aléjate arrastrando los pies. Solo si quedarte es más peligroso que salir.',
        'OSHA Aerial Lifts fact sheet; 1926.21(b)(2)')
    ] },

    { id: 'x31', area: 'm7', critical: false, scenario: true, tag: 'antes de trabajar cerca de líneas', pool: [
      mc('x31a', 'm7',
        'Antes de empezar el trabajo en la fachada norte, ¿qué le exige la 1926.416(a)(3) al empleador?',
        ['Nada, hasta que una pluma de verdad se acerque a una línea', '+Ubicar los circuitos energizados, poner letreros y avisar a la cuadrilla', 'Pedir a la compañía de luz que aísle todas las líneas cerca de la obra antes de trabajar', 'Rentar una pluma aislada para cualquier trabajo cerca de las líneas'],
        'Ubica las líneas, márcalas, avisa a la cuadrilla. Es una obligación antes de la tarea, no una reacción.',
        '1926.416(a)(3)'),
      mc('x31b', 'm7',
        'Vic dice que la línea de River Road "probablemente es cable de teléfono". ¿Cómo la debe tratar la cuadrilla?',
        ['Como cable de teléfono, porque Vic es electricista con licencia', '+Como energizada hasta que la compañía de luz confirme lo contrario', 'Como muerta, porque no zumba ni echa chispas', 'Como segura de tocar si tiene forro'],
        'Trata toda línea aérea como energizada hasta que la compañía de luz confirme lo contrario. El forro de las líneas es protección contra el clima, no un aislamiento que puedas tocar.',
        'OSHA Aerial Lifts fact sheet; 1926.416(a)(1)'),
      mc('x31c', 'm7',
        '¿Cuál de estas cosas protege a una cuadrilla no eléctrica que trabaja cerca de una línea energizada?',
        ['Usar una escalera de madera en la plataforma cerca de la línea', 'Usar botas con suela de hule y guantes de cuero', '+Mantener la distancia, o que las líneas estén desenergizadas y aterrizadas', 'Poner una canastilla aislada en la plataforma que la cuadrilla tenga a la mano'],
        'Distancia, o desenergizar y aterrizar, o protección de la compañía de luz. Esas son las opciones bajo la 1926.416(a)(1).',
        '1926.416(a)(1)')
    ] },

    /* =====================================================================
       MÓDULO 8 — Rescate (4 espacios, 1 crítico)
       ===================================================================== */
    { id: 'x32', area: 'm8', critical: true, scenario: true, tag: 'plan de rescate', pool: [
      mc('x32a', 'm8',
        'La cuadrilla de Nina está por subir en el muro cortina. Nadie en el suelo sabe dónde está el descenso de emergencia. ¿Qué falta?',
        ['Nada: el 911 y la escalera de los bomberos los pueden bajar', '+Un plan de rescate con una persona capacitada en los controles de tierra', 'Un segundo arnés y cordón guardados en la plataforma', 'Una pluma más alta para que puedan salir por el techo'],
        'Antes de que alguien suba: un plan de rescate por escrito, una persona capacitada en el suelo que conozca los controles de tierra y el descenso de emergencia de esa máquina, y un respaldo. El 911 no es un plan.',
        'ANSI/SAIA A92.22; 1926.453(b)(2)(ix)'),
      multi('x32b', 'm8',
        'Jordan está revisando el plan de rescate de MEWP de la obra. Selecciona todo lo que debe incluir.',
        ['+Quién en el suelo está capacitado en los controles de tierra y el descenso de emergencia de cada máquina', '+Cómo bajar rápido a un trabajador suspendido', '+El equipo disponible y cómo pedir ayuda', '+Un método de respaldo si la máquina misma falló', 'Solo el número de celular del superintendente'],
        'Quién, cómo, con qué y el respaldo. Capacita a la persona de tierra en cada máquina, y practíquenlo.',
        'ANSI/SAIA A92.22; 1926.502(d)(20)'),
      mc('x32c', 'm8',
        '¿Cuándo debe estar listo el plan de rescate?',
        ['Después de la primera emergencia, para que refleje lo que pasó', '+Antes de que alguien suba, como parte de la evaluación de riesgos', 'Solo para plataformas que trabajan a más de 40 pies del suelo', 'Solo si la compañía de renta o el dueño lo piden'],
        'Antes de usarla. Sabe cómo vas a bajar antes de subir.',
        'ANSI/SAIA A92.22')
    ] },

    { id: 'x33', area: 'm8', critical: false, scenario: true, tag: 'controles de tierra / descenso de emergencia', pool: [
      mc('x33a', 'm8',
        'Ray está a unos 40 pies en el muro cortina. Dice que se siente mareado y no puede manejar los controles. ¿Qué hace Tasha primero?',
        ['Subir por la pluma para llegar a él y manejar los controles', 'Llamar al 911 y esperar la escalera de los bomberos', '+Decirle a Ray que ella toma el control y bajarlo desde los controles de tierra', 'Mandar otra plataforma junto a él para que alguien lo pase'],
        'Los controles inferiores anulan los superiores; para eso son. Bájalo, pide ayuda y mantén despejado el camino.',
        '1926.453(b)(2)(ix)'),
      mc('x33b', 'm8',
        '¿Cuándo puede alguien operar los controles inferiores mientras hay un trabajador en la canastilla?',
        ['Cuando la persona en el suelo crea que hace falta', '+Con permiso del ocupante de la plataforma, o en una emergencia', 'Solo cuando la plataforma está abajo de 10 pies y a la vista', 'Nunca: los controles de tierra son para el mecánico'],
        'Los controles inferiores no se usan sin permiso del trabajador que está en la plataforma, salvo en una emergencia.',
        '1926.453(b)(2)(ix)'),
      mc('x33c', 'm8',
        'La pluma se quedó sin energía en lo alto. Los controles de tierra no hacen nada. ¿Cuál es el siguiente paso del plan?',
        ['Esperar a que la batería se recupere y volver a probar los controles', '+Usar el sistema manual de descenso de emergencia y activar el respaldo', 'Pasarle corriente a la máquina con la batería de una camioneta', 'Que el ocupante baje por la pluma hasta el suelo'],
        'La mayoría de las MEWP tienen un sistema auxiliar o manual de descenso justo para esto. Sabe dónde está en cada máquina; la familiarización lo cubre.',
        'ANSI/SAIA A92.24; ANSI/SAIA A92.22')
    ] },

    { id: 'x34', area: 'm8', critical: false, scenario: true, tag: 'trabajador suspendido', pool: [
      seq('x34a', 'm8',
        'Un vidriero salió expulsado de la canastilla y está colgando de su cordón debajo de la plataforma. Pon la respuesta en orden.',
        ['Pedir ayuda y arrancar el plan de rescate',
         'Hablarle y mantenerlo tranquilo; que use las cintas de alivio o mueva las piernas si puede',
         'Bajar la plataforma con cuidado desde los controles de tierra, vigilando su posición',
         'Llevarlo al suelo, apoyarlo y que lo revise un médico',
         'Etiquetar fuera de servicio el equipo y la máquina, y reportar el incidente'],
        'Alarma, calma, bajar, atender, reportar. La suspensión se puede volver peligrosa en minutos, así que el plan tiene que ser rápido.',
        '1926.502(d)(20); ANSI/SAIA A92.22'),
      mc('x34b', 'm8',
        '¿Por qué es tan importante la rapidez cuando alguien está suspendido en un arnés?',
        ['Le va a dar pánico y puede desengancharse solo', '+Colgar quieto en un arnés puede volverse mortal en minutos', 'El cordón se sigue estirando y puede llegar al suelo', 'Las multas de OSHA suben después de 30 minutos colgado'],
        'La intolerancia a la suspensión puede aparecer en minutos. Planea un rescate rápido y baja al trabajador pronto.',
        '1926.502(d)(20)'),
      mc('x34c', 'm8',
        'Después de detener una caída, el amortiguador del cordón se abrió. ¿Qué pasa con él?',
        ['Se vuelve a empacar el amortiguador y se sigue usando', '+Se retira de servicio; un amortiguador abierto no se vuelve a usar', 'Se pasa a usar solo en tijeras, donde las caídas son cortas', 'Se sigue usando hasta la siguiente inspección anual'],
        'Los componentes que detuvieron una caída se retiran de servicio. Un amortiguador abierto ya no sirve.',
        '1926.502(d)(19)')
    ] },

    { id: 'x35', area: 'm8', critical: false, scenario: true, tag: 'papeles en el rescate', pool: [
      mc('x35a', 'm8',
        '¿Quién debe estar en la posición de los controles de tierra cuando la cuadrilla de Nina trabaja en altura?',
        ['El que esté más cerca de la plataforma cuando algo salga mal', '+Alguien capacitado en los controles de tierra de esa máquina, cerca', 'Solo el gerente de seguridad, que es el dueño del plan de rescate', 'Nadie: el operador siempre se puede bajar solo'],
        'El plan de rescate nombra a una persona de tierra capacitada para cada máquina. Gente sin capacitación en los controles de tierra puede empeorar las cosas.',
        'ANSI/SAIA A92.22; ANSI/SAIA A92.24'),
      mc('x35b', 'm8',
        'El ocupante (no el operador) está en la canastilla cuando el operador se desmaya. ¿Qué debe saber hacer el ocupante?',
        ['Nada: los ocupantes solo van de pasajeros y siguen al operador', '+Usar los controles de la plataforma para bajarla, como se le explicó', 'Bajar por la pluma para pedir ayuda en el suelo', 'Pasarse al techo o a la losa más cercana'],
        'A los ocupantes se les instruye sobre los controles y procedimientos de emergencia de la máquina en la que van. Por eso la plática se da antes de subir.',
        'ANSI/SAIA A92.24'),
      mc('x35c', 'm8',
        'Jordan quiere poner a prueba el plan de rescate. ¿Qué es lo mejor?',
        ['Archivarlo con los documentos de la obra y esperar', '+Hacer un simulacro cronometrado con los controles de tierra y el descenso manual', 'Pedirle a la compañía de renta que lo pruebe al entregar cada máquina', 'Leerlo en voz alta una vez en la reunión de arranque'],
        'Practícalo. Un simulacro muestra si la persona capacitada, el equipo y los tiempos son reales.',
        'ANSI/SAIA A92.22')
    ] }
  ];

  C.setExam({
    title: 'Evaluación final',
    minutes: 20,
    rules: { pass: 0.8, attempts: 3, criticalRequired: true, count: 35 },
    blueprint: { count: 35, critical: 7, pool: 3, areas: { m1: 3, m2: 4, m3: 5, m4: 5, m5: 5, m6: 5, m7: 4, m8: 4 } },
    intro: [
      '35 preguntas tomadas al azar de los grupos de preguntas, casi todas escenarios de Riverside. Tómate tu tiempo; no hay reloj.',
      'Para aprobar necesitas 80% (28 de 35) y todas las preguntas críticas correctas. Las preguntas críticas cubren la inspección previa al uso, el terreno y la pendiente, amarrarse a la plataforma, la capacidad de la plataforma, el aplastamiento contra estructuras de arriba, la distancia de las líneas eléctricas y el plan de rescate.',
      'Tienes 3 intentos. Si no apruebas, el curso vuelve a abrir los módulos de lo que fallaste. Repásalos antes de tu siguiente intento.'
    ],
    certificate: C.meta ? C.meta.certificate : '',
    slots: slots
  });
})(COURSE);
