/* ==========================================================================
   Final exam — Escaleras de mano y escaleras fijas (Spanish edition of Ladders & Stairways). 15 slots × 3 interchangeable questions (45 items).
   Blueprint (docs/ladders-stairways/BUILD-SPEC.md §4): M1 3 · M2 4 · M3 5 · M4 3 = 15.
   Critical slots (3): x05 stair rail / handrail at 4+ risers or > 30 in ·
   x09 extension ladder to a landing (3 ft above or secured + grab device, at 1:4) ·
   x14 defective ladder: tag "Do Not Use" and withdraw.
   Scenario/judgment slots: 14 (flagged scenario: true).
   Option shorthand: a leading "+" marks a correct option (stripped at load).
   Numeric base distances = working length ÷ 4 (1926.1053(b)(5)(i)).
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
    if (options.every(function (o) { return /^(\d|Type|Tipo)/.test(o.text); })) return options;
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
       MODULE 1 — Access and the right ladder (3 slots)
       ===================================================================== */
    { id: 'x01', area: 'm1', critical: false, scenario: true, tag: 'regla de las 19 pulgadas', pool: [
      mc('x01a', 'm1',
        'El andén de carga de Riverside está 24 pulgadas arriba de la entrada de camiones. La cuadrilla sube y baja todo el día cargando material. No hay rampa ni montacargas. ¿Qué se necesita ahí?',
        ['Nada: 24 pulgadas está debajo del límite de 6 pies para protección contra caídas',
         '+Una escalera fija o una escalera de mano, porque el desnivel es de 19 pulgadas o más',
         'Un barandal a lo largo del borde del andén, y nada más',
         'Un letrero que diga que se fijen dónde pisan'],
        'Un punto de acceso para el personal con un desnivel de 19 pulgadas o más necesita una escalera fija o una escalera de mano, a menos que haya una rampa, pasarela, terraplén o montacargas de personal. Los 6 pies son el límite para protección contra caídas, no la regla de acceso.',
        '1926.1051(a)'),
      mc('x01b', 'm1',
        'La cuadrilla de Nate pasa por encima de una guarnición de concreto de 16 pulgadas para entrar al cuarto eléctrico del nivel 1. ¿La Subparte X exige una escalera fija o de mano en esa guarnición?',
        ['Sí: cualquier cambio de nivel necesita una escalera',
         'Sí: cualquier cambio de nivel de más de 12 pulgadas la necesita',
         '+No: la regla empieza en un desnivel de 19 pulgadas o más',
         'Solo si la usan más de 25 personas'],
        'Se necesita una escalera fija o de mano donde el desnivel es de 19 pulgadas o más. Una guarnición de 16 pulgadas queda debajo de eso. Mantenla despejada y visible para que nadie se tropiece.',
        '1926.1051(a)'),
      mc('x01c', 'm1',
        'El entrepiso mecánico del nivel 2 está a 8 pies de altura. Marco pregunta si de veras hace falta una escalera ahí, porque los instaladores de rociadores "nomás se suben por el rack de ductos". ¿Qué le dices?',
        ['El rack de ductos está bien si los instaladores usan guantes',
         'Solo se necesita escalera arriba de 10 pies',
         '+Se necesita una escalera fija o de mano: 8 pies está muy por encima del desnivel de 19 pulgadas, y un rack de ductos no es una escalera',
         'Solo la persona competente puede usar el entrepiso'],
        'Todo punto de acceso para el personal con un desnivel de 19 pulgadas o más necesita una escalera fija o de mano (o una rampa, pasarela, terraplén o montacargas de personal). Treparse por un rack no es un método de acceso.',
        '1926.1051(a)')
    ] },

    { id: 'x02', area: 'm1', critical: false, scenario: true, tag: 'puntos de acceso', pool: [
      mc('x02a', 'm1',
        'A las 7:05 a. m., 14 tablaroqueros y 6 electricistas necesitan subir y bajar al entrepiso del nivel 2 al mismo tiempo, cargando material en los dos sentidos. Hay una sola escalera de extensión sencilla. Nate dice: "Que se turnen". ¿Qué se necesita?',
        ['Nada más: son menos de 25 personas',
         '+Una escalera de doble travesaño (doble carril) o dos o más escaleras separadas, porque la escalera tiene tráfico en dos sentidos al mismo tiempo',
         'Una segunda escalera sencilla solo cuando la cuadrilla llegue a 25',
         'Alguien que vigile en la base de la escalera sencilla'],
        'Hay dos condiciones y basta con una: 25 o más trabajadores que usan escaleras como único acceso, o una escalera con tráfico en dos sentidos al mismo tiempo. Veinte personas subiendo y bajando a la vez es tráfico en dos sentidos.',
        '1926.1051(a)(2)'),
      mc('x02b', 'm1',
        'Una escalera hecha en la obra es la única forma de entrar y salir de una fosa donde 28 trabajadores están armando cimbra. El tráfico va casi siempre en un solo sentido, al empezar y al terminar el turno. ¿Qué exige la norma?',
        ['+Una escalera de doble travesaño o dos o más escaleras separadas, porque dependen de ella 25 o más trabajadores',
         'Basta con una escalera de un solo travesaño si el tráfico va en un sentido',
         'En una fosa no se necesita escalera',
         'Una escalera fija, porque no se permiten escaleras de mano para más de 10 trabajadores'],
        'Cuando las escaleras son el único medio de entrada o salida para 25 o más trabajadores, pon una escalera de doble travesaño o dos o más escaleras separadas.',
        '1926.1051(a)(2)'),
      mc('x02c', 'm1',
        'La escalera 1 es el único punto de acceso al nivel 3. Los plomeros dejaron una tarima de tubería en el descanso del nivel 3 que tapa la mitad del paso. ¿Qué haces?',
        ['Dejarla: la mitad del paso sigue libre',
         'Poner un letrero para que la gente pase con cuidado',
         '+Despejarlo ahora. Si de verdad el trabajo tiene que estorbar el paso, poner y usar un segundo punto de acceso',
         'Cerrar la escalera 1 hasta que terminen los plomeros'],
        'Un punto de acceso único entre niveles se tiene que mantener despejado. Si el trabajo o el equipo estorban el paso libre, hay que poner y usar un segundo punto de acceso.',
        '1926.1051(a)(3)')
    ] },

    { id: 'x03', area: 'm1', critical: false, scenario: true, tag: 'escoger la escalera', pool: [
      mc('x03a', 'm1',
        'Rosa necesita una escalera de tijera para jalar cable arriba de un tablero abierto y energizado en el nivel 4. En la caja de herramientas hay una escalera de tijera de aluminio y una de fibra de vidrio, las dos Tipo IA. ¿Cuál, y por qué?',
        ['La de aluminio: pesa menos y se arma más fácil',
         'Cualquiera, mientras use guantes de hule',
         '+La de fibra de vidrio: donde ella o la escalera puedan tocar partes energizadas expuestas, la escalera necesita largueros no conductores',
         'Ninguna: no se puede usar ninguna escalera a menos de 10 pies de un tablero'],
        'Las escaleras necesitan largueros no conductores si el trabajador o la escalera pueden tocar equipo eléctrico energizado expuesto. Los guantes no hacen segura una escalera de metal.',
        '1926.1053(b)(12)'),
      mc('x03b', 'm1',
        'Dee pesa 190 libras. Con botas, cinturón de herramientas y equipo de protección son 215 libras, y va a llevar en la escalera una caja de conexiones de 30 libras. ¿Cuál es la clasificación de carga mínima que la cubre?',
        ['Tipo III (200 libras)',
         'Tipo II (225 libras)',
         '+Tipo I (250 libras)',
         'Cualquier tipo, mientras tenga cuidado'],
        'La clasificación de carga cubre a la persona más su ropa, equipo de protección, herramientas y materiales: 215 + 30 = 245 libras. El Tipo II (225) y el Tipo III (200) se quedan cortos; el Tipo I (250 libras) es el mínimo. Mejor todavía: sube la caja con una cuerda de mano.',
        '1926.1053(b)(3); ANSI A14 duty ratings'),
      mc('x03c', 'm1',
        'Un trabajador nuevo llega con una escalera de tijera de casa con la etiqueta "Type III, 200 lb". Él pesa 230 libras sin herramientas. ¿Qué haces?',
        ['Dejar que la use solo para trabajo ligero',
         '+No dejarla entrar a la obra: la carga pasa su capacidad. Darle una escalera Tipo I o IA',
         'Dejar que la use si otro trabajador le detiene la base',
         'Tapar la etiqueta con cinta para que nadie se fije'],
        'Una escalera no se puede cargar más allá de su carga máxima prevista ni de la capacidad que indica el fabricante. El Tipo III es equipo ligero para casa; en nuestras obras se usa Tipo I o mejor.',
        '1926.1053(b)(3); ANSI A14 duty ratings')
    ] },

    /* =====================================================================
       MODULE 2 — Stairways (4 slots, 1 critical)
       ===================================================================== */
    { id: 'x04', area: 'm2', critical: false, scenario: true, tag: 'escena de la escalera', pool: [
      hot('x04a', 'm2', 'stair',
        'Escalera 2, 6:40 a. m. Selecciona cada baranda o barandal que falta en esta escalera y su descanso.',
        ['stairrail-missing', 'handrail-missing', 'landing-edge-open'],
        'El lado abierto sin baranda de escalera, el tramo sin pasamanos y el lado del descanso sin barandal. Las escaleras con 4 o más peraltes, o que suben más de 30 pulgadas, necesitan pasamanos y baranda de escalera en cada lado desprotegido; los descansos necesitan barandales. El tramo con baranda está bien.',
        '1926.1052(c)(1); 1926.1052(c)(12)'),
      hot('x04b', 'm2', 'stair',
        'Escalera 2, 6:40 a. m. Selecciona cada condición que debe parar el paso de gente o corregirse antes de que alguien use esta escalera.',
        ['pan-unfilled-in-use', 'door-swing-landing', 'stair-materials'],
        'Bandejas vacías en uso, una puerta que abre sobre la escalera sin plataforma, y material guardado en los escalones. Las bandejas necesitan madera o relleno sólido hasta el borde de arriba antes de que pase gente; la puerta debe dejar al menos 20 pulgadas de plataforma al abrir; la escalera debe quedar despejada. Las bandejas con madera están bien.',
        '1926.1052(b)(1); 1926.1052(a)(4); 1926.1051(a)(3)'),
      hot('x04c', 'm2', 'stair',
        'Escalera 2, 6:40 a. m. Selecciona cada peligro que podría tirar a un trabajador por un lado o un borde de esta escalera.',
        ['stairrail-missing', 'landing-edge-open'],
        'El lado de la escalera sin baranda de escalera y el borde del descanso sin barandal. Un lado de escalera necesita una baranda de escalera (o una pared) de al menos 36 pulgadas de alto; el borde de un descanso necesita barandal.',
        '1926.1052(c)(1)(ii); 1926.1052(c)(12)')
    ] },

    { id: 'x05', area: 'm2', critical: true, scenario: true, tag: 'barandas obligatorias', pool: [
      mc('x05a', 'm2',
        'Una escalera temporal de madera del andén de carga a la losa del nivel 1 tiene 3 peraltes y sube 33 pulgadas. Un lado está abierto. ¿Necesita barandas?',
        ['No: tiene menos de 4 peraltes',
         '+Sí: sube más de 30 pulgadas, así que necesita al menos un pasamanos y una baranda de escalera en el lado abierto',
         'Solo un pasamanos; las barandas de escalera empiezan en 4 peraltes',
         'No: las escaleras temporales están exentas'],
        'La condición es 4 o más peraltes O una subida de más de 30 pulgadas, lo que sea menor. 33 pulgadas pasa de 30, así que la escalera necesita al menos un pasamanos y un sistema de baranda de escalera en cada lado desprotegido.',
        '1926.1052(c)(1)'),
      mc('x05b', 'm2',
        'La escalera 2 tiene 9 peraltes entre el nivel 2 y el descanso. Los fierreros quitaron la baranda de escalera del lado abierto para meter una viga y se fueron. Dee está por subir cargando postes metálicos. ¿Qué decides?',
        ['Dejar que Dee suba pegada a la pared',
         'Cerrar el lado abierto con cinta de precaución y dejar que la gente siga pasando',
         '+Parar el paso en ese tramo hasta que vuelvan a poner la baranda, o mandar a la cuadrilla por la escalera 1',
         'Que Dee cargue menos postes'],
        'Nueve peraltes pasan de sobra la condición. Cada lado desprotegido necesita un sistema de baranda de escalera, más al menos un pasamanos. La cinta de precaución no es una baranda. Cierra el tramo o manda a la gente por otro lado hasta que la baranda esté de vuelta.',
        '1926.1052(c)(1)'),
      mc('x05c', 'm2',
        '¿Cuál escalera de Riverside necesita al menos un pasamanos y una baranda de escalera en cada lado desprotegido?',
        ['Un escalón de 2 peraltes para entrar a la oficina móvil, 14 pulgadas de subida en total',
         '+Una escalera de 5 peraltes del entrepiso al nivel 2, abierta de un lado',
         'Una escalera de 3 peraltes que sube 21 pulgadas, con paredes de los dos lados',
         'Ninguna: las barandas solo se exigen en escaleras permanentes'],
        'Cuatro o más peraltes, o más de 30 pulgadas de subida, lo que sea menor, exige al menos un pasamanos y una baranda de escalera en cada lado desprotegido. Cinco peraltes con un lado abierto cumple la condición.',
        '1926.1052(c)(1)')
    ] },

    { id: 'x06', area: 'm2', critical: false, scenario: true, tag: 'escalera de bandejas', pool: [
      mc('x06a', 'm2',
        'La escalera 2 es de bandejas de acero; el relleno de concreto está programado para la próxima semana. Nate quiere que su cuadrilla la use ya para subir tablaroca. ¿Qué tiene que pasar primero?',
        ['Nada: las bandejas son de acero y aguantan para caminar',
         'Poner un letrero de "úsela bajo su propio riesgo"',
         '+Rellenar las bandejas con madera u otro material sólido por lo menos hasta el borde de arriba de cada bandeja, o no dejar que pase gente',
         'Dejar pasar solo a los que suben, no a los que bajan'],
        'Se prohíbe el paso de gente por escaleras de bandejas que esperan relleno, salvo para construir la escalera, a menos que las bandejas se rellenen temporalmente con madera u otro material sólido por lo menos hasta el borde de arriba de cada bandeja.',
        '1926.1052(b)(1)'),
      mc('x06b', 'm2',
        'La cuadrilla de escaleras todavía está poniendo las bandejas de los escalones en la escalera 2. ¿Quién puede pisar las bandejas vacías?',
        ['Cualquiera que cargue poco peso',
         '+Solo los trabajadores que están construyendo la escalera, como parte de ese trabajo',
         'Nadie, nunca, ni siquiera la cuadrilla de escaleras',
         'Cualquiera con botas antiderrapantes'],
        'La prohibición de pasar por bandejas sin rellenar tiene una sola excepción: durante la construcción de la escalera. Todos los demás esperan la madera o el relleno sólido hasta arriba de cada bandeja.',
        '1926.1052(b)(1)'),
      mc('x06c', 'm2',
        'Una escalera metálica en esqueleto tiene las zancas y los descansos armados, pero no tiene escalones. Ray dice: "Échenle un par de tablones y listo". ¿Qué exige la norma antes de que alguien la use?',
        ['Dos tablones por escalón son suficientes',
         '+Escalones y descansos temporales asegurados que cubran todo el ancho y el fondo de la escalera y del descanso',
         'Un pasamanos de cuerda en cada lado',
         'Nada, mientras solo la use el capataz'],
        'Las escaleras metálicas en esqueleto no se pueden usar hasta que los escalones y descansos estén asegurados en su lugar, o hasta que escalones temporales asegurados de madera o material sólido cubran todo el ancho y el fondo.',
        '1926.1052(b)(2); 1926.1052(b)(3)')
    ] },

    { id: 'x07', area: 'm2', critical: false, scenario: true, tag: 'barandas, descansos, puertas', pool: [
      multi('x07a', 'm2',
        'Estás revisando un pasamanos temporal nuevo en la escalera 2. Selecciona cada medida que cumple la norma.',
        ['+Parte de arriba del pasamanos a 34 pulgadas sobre el escalón, en la línea de la nariz',
         'Parte de arriba del pasamanos a 40 pulgadas sobre el escalón',
         '+3 pulgadas libres entre el pasamanos y la pared',
         'Pasamanos a 1½ pulgadas de la pared para que no sobresalga',
         '+Aguanta 200 libras empujando hacia abajo o hacia afuera a 2 pulgadas o menos de la parte de arriba'],
        'Los pasamanos van de 30 a 37 pulgadas de alto, necesitan al menos 3 pulgadas libres de paredes y otros objetos, y deben aguantar 200 libras en cualquier dirección hacia abajo o hacia afuera a 2 pulgadas o menos del borde de arriba.',
        '1926.1052(c)(5); 1926.1052(c)(6); 1926.1052(c)(11)'),
      multi('x07b', 'm2',
        'Selecciona cada afirmación correcta sobre los descansos de escalera.',
        ['+Las escaleras temporales necesitan un descanso cada 12 pies o menos de subida vertical',
         '+Un descanso mide por lo menos 30 pulgadas en la dirección de paso y 22 pulgadas de ancho',
         'Los descansos solo necesitan barandal arriba de 6 pies',
         '+Los lados y bordes desprotegidos de los descansos necesitan sistemas de barandal',
         'Una puerta puede abrir sobre el descanso siempre que abra despacio'],
        'Descansos cada 12 pies de subida o menos, de por lo menos 30 pulgadas de fondo y 22 de ancho, con barandal en los lados desprotegidos. Una puerta que abre a una escalera necesita plataforma, y al abrir no puede dejarla con menos de 20 pulgadas.',
        '1926.1052(a)(1); 1926.1052(a)(4); 1926.1052(c)(12)'),
      mc('x07c', 'm2',
        'La puerta del pasillo del nivel 2 abre directo sobre el escalón de arriba de la escalera 2, sin plataforma. ¿Cuál es la solución?',
        ['Dejar la puerta abierta con una cuña',
         'Poner un letrero de "empuje despacio" en la puerta',
         '+Poner una plataforma para que, al abrir la puerta, queden por lo menos 20 pulgadas útiles de plataforma',
         'Nada: las puertas no entran en las reglas de escaleras'],
        'Donde las puertas o rejas abren directo sobre una escalera, se exige una plataforma, y al abrir la puerta no debe reducir el ancho útil a menos de 20 pulgadas.',
        '1926.1052(a)(4)')
    ] },

    /* =====================================================================
       MODULE 3 — Setup and climbing (5 slots, 1 critical)
       ===================================================================== */
    { id: 'x08', area: 'm3', critical: false, scenario: true, tag: 'escena de las escaleras de mano', pool: [
      hot('x08a', 'm3', 'ladders',
        'Nivel 2, 9:15 a. m. Selecciona cada escalera de tijera que se está usando mal.',
        ['step-top-cap', 'step-folded-leaning'],
        'Pararse en la tapa superior y subir por una escalera de tijera cerrada y recargada contra la pared. La tapa superior y el peldaño de arriba nunca son escalones, y una escalera de tijera solo se usa como fue diseñada: bien abierta, con los separadores trabados. La escalera de tijera abierta y trabada está bien.',
        '1926.1053(b)(13); 1926.1053(b)(4)'),
      hot('x08b', 'm3', 'ladders',
        'Nivel 2, 9:15 a. m. Selecciona cada escalera que está mal colocada o mal apoyada.',
        ['ext-short-landing', 'ladder-doorway', 'base-unstable', 'metal-near-panel'],
        'La escalera de extensión que no llega al nivel del entrepiso y no está amarrada, la escalera frente a la puerta sin barricada, la escalera parada sobre recortes, y la escalera de aluminio junto al tablero abierto. La escalera de fibra de vidrio amarrada a 1:4 está bien.',
        '1926.1053(b)(1); 1926.1053(b)(6); 1926.1053(b)(8); 1926.1053(b)(12)'),
      hot('x08c', 'm3', 'ladders',
        'Nivel 2, 9:15 a. m. Selecciona cada persona o escalera que hay que parar por la forma en que se sube o por su estado.',
        ['carry-load', 'broken-rung', 'step-top-cap'],
        'Dee subiendo con una caja en una mano, la escalera con un peldaño rajado y el trabajador en la tapa superior. Mantén una mano en la escalera, no cargues nada que te quite el equilibrio, y saca de servicio con etiqueta las escaleras dañadas.',
        '1926.1053(b)(21)–(22); 1926.1053(b)(16); 1926.1053(b)(13)')
    ] },

    { id: 'x09', area: 'm3', critical: true, scenario: true, tag: 'escalera a un descanso', pool: [
      mc('x09a', 'm3',
        'Dee pone una escalera de extensión de 16 pies hacia el entrepiso del nivel 2. Los largueros quedan 1 pie abajo del borde de la plataforma y la parte de arriba no está amarrada. ¿Qué la deja bien?',
        ['Que alguien le detenga la escalera mientras sube',
         '+Usar una escalera lo bastante larga para que los largueros pasen por lo menos 3 pies por encima del descanso, ponerla a más o menos 1:4 y asegurarla',
         'Pararla más vertical para que llegue más alto',
         'Nada: solo la necesita para una subida'],
        'Una escalera portátil para llegar a un nivel de arriba necesita largueros por lo menos 3 pies por encima del descanso (o, si eso no se puede, la parte de arriba asegurada a un soporte rígido más una agarradera). Las escaleras que no se sostienen solas van a más o menos 1:4.',
        '1926.1053(b)(1); 1926.1053(b)(5)(i)'),
      mc('x09b', 'm3',
        'El pretil del borde del techo, arriba de una plataforma de trabajo, no deja que la escalera de extensión pase 3 pies por encima del descanso. ¿Qué permite la norma en su lugar?',
        ['Que un trabajador más alto pase por encima de la parte de arriba',
         'Alguien que vigile abajo',
         '+Asegurar la parte de arriba de la escalera a un soporte rígido que no se flexione, y poner una agarradera, como un pasamanos de agarre',
         'Nada: no se puede llegar a la plataforma con escalera'],
        'Cuando no se pueden dejar 3 pies de más, la escalera se asegura arriba a un soporte rígido que no se flexione, y se pone una agarradera, como un pasamanos de agarre, para ayudar a los trabajadores a subirse y bajarse.',
        '1926.1053(b)(1)'),
      mc('x09c', 'm3',
        'Revisas la escalera de extensión de Nate hacia el entrepiso: largueros 3 pies arriba de la plataforma, parte de arriba amarrada, pero las zapatas están a 1 pie de la pared con un largo de trabajo de 16 pies. ¿Qué está mal y cómo se corrige?',
        ['Nada: más vertical es más seguro',
         '+Está demasiado parada. Mueve la base a más o menos 4 pies (1:4) y vuélvela a amarrar',
         'Está demasiado acostada. Mete más las zapatas',
         'Amarrar también la base y dejar el ángulo así'],
        'Las escaleras que no se sostienen solas van con la base a más o menos un cuarto del largo de trabajo del soporte de arriba: 16 pies ÷ 4 = 4 pies. Si está demasiado parada, se puede ir para atrás cuando te inclinas.',
        '1926.1053(b)(5)(i); 1926.1053(b)(1)')
    ] },

    { id: 'x10', area: 'm3', critical: false, scenario: true, tag: 'cuentas de 1:4', pool: [
      num('x10a', 'm3',
        'La escalera de extensión de Dee se apoya en el borde del entrepiso. A lo largo de la escalera, de las zapatas al soporte de arriba, hay 16 pies. ¿A qué distancia de la pared deben quedar las zapatas (en pies)?',
        4, 0.25, 'pies',
        'Un cuarto del largo de trabajo: 16 ÷ 4 = 4 pies hacia afuera.',
        '1926.1053(b)(5)(i)'),
      num('x10b', 'm3',
        'Una escalera de extensión hacia el borde de la losa del nivel 2 tiene un largo de trabajo (de las zapatas al soporte de arriba) de 20 pies. ¿A qué distancia debe quedar la base (en pies)?',
        5, 0.25, 'pies',
        'Un cuarto del largo de trabajo: 20 ÷ 4 = 5 pies.',
        '1926.1053(b)(5)(i)'),
      num('x10c', 'm3',
        'Rosa recarga una escalera de extensión en una viga. De las zapatas al soporte de arriba mide 12 pies a lo largo de la escalera. ¿A qué distancia deben quedar las zapatas (en pies)?',
        3, 0.25, 'pies',
        'Un cuarto del largo de trabajo: 12 ÷ 4 = 3 pies.',
        '1926.1053(b)(5)(i)')
    ] },

    { id: 'x11', area: 'm3', critical: false, scenario: true, tag: 'escaleras de tijera y colocación', pool: [
      multi('x11a', 'm3',
        'Selecciona cada práctica con escalera de tijera que la norma NO permite.',
        ['+Pararse en la tapa superior para alcanzar la retícula del plafón',
         '+Subir por los refuerzos de atrás que no están diseñados para subir',
         '+Recargar una escalera de tijera cerrada contra la pared y subirse',
         'Trabajar desde el tercer peldaño de arriba hacia abajo en una escalera de tijera bien abierta y trabada',
         'Usar una escalera de tijera con los separadores metálicos trabados'],
        'La tapa superior y el peldaño de arriba no son escalones, los refuerzos de atrás no se suben a menos que estén diseñados para eso, y las escaleras se usan solo para lo que fueron diseñadas. Una escalera de tijera bien abierta y trabada, usada abajo del peldaño de arriba, está correcta.',
        '1926.1053(b)(13); 1926.1053(b)(14); 1926.1053(b)(4)'),
      mc('x11b', 'm3',
        'Uno de la cuadrilla de Nate pone una escalera de tijera frente a la puerta del pasillo del nivel 2 para colgar un cabezal. Por esa puerta pasa gente toda la mañana. ¿Qué se exige?',
        ['Nada, mientras trabaje rápido',
         '+Cerrar con llave o bloquear la puerta, o poner una barricada para que el paso de gente no le pegue a la escalera',
         'Solo un letrero en la escalera',
         'Poner la escalera de lado'],
        'Las escaleras en pasillos, puertas o caminos de vehículos, o en cualquier lugar donde el tráfico las pueda mover, se deben asegurar o proteger con una barricada que mantenga la actividad lejos.',
        '1926.1053(b)(8)'),
      multi('x11c', 'm3',
        'Un instalador de rociadores tiene una escalera de extensión parada en el nivel 4. Selecciona cada condición que le harías corregir antes de subir.',
        ['+Las zapatas están sobre un plástico encima de la losa mojada, sin asegurar',
         '+Hay manguera y cajas amontonadas en la base de la escalera',
         '+Piensa extender la sección móvil mientras está parado en ella',
         'La escalera es de fibra de vidrio, Tipo IA',
         'Los dos largueros se apoyan parejo en la viga de arriba'],
        'Las escaleras van sobre una base estable, nivelada y que no resbale, o se aseguran; el área de arriba y de abajo se mantiene despejada; las escaleras nunca se mueven, se recorren ni se extienden con alguien encima. Fibra de vidrio Tipo IA con los dos largueros apoyados está correcto.',
        '1926.1053(b)(6)–(7); 1926.1053(b)(9); 1926.1053(b)(11)')
    ] },

    { id: 'x12', area: 'm3', critical: false, scenario: true, tag: 'orden para armar y subir', pool: [
      seq('x12a', 'm3',
        'Dee está poniendo una escalera de extensión hacia el entrepiso del nivel 2. Pon los pasos en orden.',
        ['Inspecciona la escalera para ver si tiene daños antes de meterla',
         'Revisa la base: firme, nivelada, despejada y fuera de la puerta',
         'Levántala y pon la base a más o menos ¼ del largo de trabajo',
         'Confirma que los largueros pasen por lo menos 3 pies por encima del descanso',
         'Asegura la parte de arriba (y la base si hace falta) y luego sube de frente a la escalera'],
        'Inspecciona, revisa la base, ponla a 1:4, confirma los 3 pies por encima, asegúrala y luego sube de frente a la escalera con una mano siempre en ella.',
        '1926.1053(b)(1); 1926.1053(b)(5)(i); 1926.1053(b)(6); 1926.1053(b)(20)'),
      seq('x12b', 'm3',
        'Dee tiene que subir una caja de conexiones de 40 libras al entrepiso. Pon en orden la forma segura.',
        ['Pon la escalera a 1:4, 3 pies por encima del descanso, y asegúrala',
         'Engancha una punta de la cuerda de mano a su cinturón; la caja queda amarrada a la otra punta, abajo',
         'Sube de frente a la escalera, con por lo menos una mano en ella todo el camino',
         'Bájate a la plataforma agarrándote de los largueros que sobresalen',
         'Sube la caja jalando la cuerda de mano'],
        'Primero se arma, se sube con las manos libres para la escalera y luego se sube la carga. No se permite cargar nada que te pueda quitar el equilibrio.',
        '1926.1053(b)(20)–(22); 1926.1053(b)(1)'),
      seq('x12c', 'm3',
        'Rosa va a bajar de una escalera de tijera después de jalar cable. Pon sus movimientos en orden.',
        ['Guarda las herramientas en su bolsa para tener las dos manos libres',
         'Se voltea de frente a la escalera',
         'Se agarra de los largueros',
         'Baja peldaño por peldaño, con una mano en la escalera',
         'Se baja abajo en piso despejado'],
        'Manos libres, de frente a la escalera, agárrate, baja con por lo menos una mano en ella y bájate en un área despejada.',
        '1926.1053(b)(20)–(22); 1926.1053(b)(9)')
    ] },

    /* =====================================================================
       MODULE 4 — Inspect, tag out and train (3 slots, 1 critical)
       ===================================================================== */
    { id: 'x13', area: 'm4', critical: false, scenario: true, tag: 'inspección y escaleras de gato', pool: [
      mc('x13a', 'm4',
        'Anoche una plataforma de tijera le pegó en reversa a la escalera de extensión del nivel 3. Desde el otro lado del cuarto se ve bien. ¿Qué exige la norma?',
        ['Nada hasta la siguiente inspección semanal',
         '+Que una persona competente la inspeccione por daños visibles antes de que alguien la vuelva a usar',
         'Solo el dueño de la escalera puede decidir',
         'Usarla solo para trabajo ligero'],
        'Una persona competente inspecciona las escaleras por daños visibles de forma periódica y después de cualquier suceso que pueda afectar su uso seguro. Que le pegue una plataforma es ese suceso.',
        '1926.1053(b)(15)'),
      mc('x13b', 'm4',
        'Dentro del edificio, la escalera de gato del piso del nivel 4 a la escotilla del techo es una subida de 12 pies. Ray dice: "Son menos de 24 pies, aquí ya acabamos". ¿Cuál es la respuesta completa?',
        ['Tiene razón: no hay nada más que revisar',
         '+La subida de 12 pies no llega a la regla de 24 pies para escaleras de gato, pero la escotilla abierta es un hueco en el techo y hay que protegerla o taparla',
         'Toda escalera de gato necesita jaula, sin importar el largo',
         'Se exige un dispositivo de seguridad en cualquier escalera de gato que llegue a un techo'],
        'Las escaleras de gato necesitan un dispositivo de seguridad para escaleras, una SRL con plataformas de descanso, o una jaula o pozo cuando la subida es de 24 pies o más. Esta es de 12 pies. Aun así, la escotilla abierta es un hueco en el techo: ponle barandal o ciérrala.',
        '1926.1053(a)(19); 1926.501(b)(4)'),
      mc('x13c', 'm4',
        'Una escalera de gato en el estacionamiento tiene una subida de 30 pies. ¿Qué arreglo cumple la norma?',
        ['Una escalera de gato sin dispositivo, porque los trabajadores están capacitados',
         '+Un dispositivo de seguridad para escaleras instalado en la escalera',
         'Una cuerda amarrada al peldaño de arriba',
         'Plataformas de descanso cada 75 pies sin ningún otro dispositivo'],
        'Una subida de 24 pies o más necesita un dispositivo de seguridad para escaleras; o líneas de vida autorretráctiles con plataformas de descanso a intervalos de 150 pies o menos; o una jaula o pozo con varias secciones de no más de 50 pies cada una.',
        '1926.1053(a)(19)')
    ] },

    { id: 'x14', area: 'm4', critical: true, scenario: true, tag: 'escalera dañada', pool: [
      mc('x14a', 'm4',
        'En tu revisión del rack encuentras una escalera de tijera de 6 pies con un larguero rajado. Ray dice: "Envuélvela en cinta, con eso aguanta hasta el viernes". ¿Qué haces?',
        ['Ponerle cinta y usarla solo para trabajo ligero',
         'Dejarla en el rack y decirle a la cuadrilla que agarre otra',
         '+Ponerle la etiqueta "No usar" (o marcarla como dañada) de inmediato y sacarla de servicio hasta que se repare o se reemplace',
         'Apuntarla para la junta de seguridad de la próxima semana'],
        'Las escaleras portátiles con daños estructurales, como largueros rotos o rajados, se marcan como dañadas o se les pone la etiqueta "No usar" de inmediato y se sacan de servicio hasta que se reparen. La cinta no es una reparación.',
        '1926.1053(b)(16)'),
      mc('x14b', 'm4',
        'Dee encuentra que a la escalera de extensión del nivel 2 le falta un peldaño. No hay nadie arriba. ¿Qué haces?',
        ['Saltarse ese peldaño al subir',
         '+Ponerle la etiqueta "No usar", sacarla del piso para que nadie la agarre y avisarle a la persona competente',
         'Acostarla de lado para que la gente sepa',
         'Atornillar un pedazo de 2×4 en el hueco'],
        'Los peldaños rotos o que faltan son daños estructurales. Ponle la etiqueta "No usar" o márcala como dañada y sácala de servicio de inmediato. Cualquier reparación tiene que devolverle su diseño original.',
        '1926.1053(b)(16); 1926.1053(b)(18)'),
      mc('x14c', 'm4',
        '¿Cuál escalera hay que etiquetar "No usar" y sacar de servicio ahora mismo?',
        ['Una escalera de extensión de fibra de vidrio con pasta de tablaroca seca en dos peldaños, que se limpió esta mañana',
         '+Una escalera de tijera de aluminio con remaches oxidados en el separador y un peldaño flojo',
         'Una escalera de tijera de fibra de vidrio con la etiqueta de carga raspada pero legible',
         'Una escalera de madera con una etiqueta de advertencia en un larguero'],
        'Las piezas oxidadas y los peldaños flojos son daños estructurales: márcala o ponle la etiqueta "No usar" y sácala hasta que se repare. La pasta que ya se limpió, una etiqueta raspada pero legible y una etiqueta en un larguero no son daños.',
        '1926.1053(b)(16); 1926.1053(a)(12)')
    ] },

    { id: 'x15', area: 'm4', critical: false, scenario: true, tag: 'capacitación', pool: [
      multi('x15a', 'm4',
        'Tasha está capacitando sobre escaleras a los dos trabajadores nuevos de Nate. Selecciona cada tema que, según la norma, debe cubrir la capacitación cuando aplique.',
        ['+La naturaleza de los peligros de caída en el área de trabajo',
         '+La construcción, el uso, la colocación y el cuidado correctos al manejar escaleras fijas y de mano',
         '+La capacidad de carga máxima prevista de las escaleras que se usan',
         '+Las normas de la Subparte X',
         'Cómo presentar un reclamo de compensación laboral'],
        'La capacitación que da una persona competente cubre los peligros de caída en el área de trabajo, cómo armar, mantener y desarmar la protección contra caídas que se usa, la construcción, el uso, la colocación y el cuidado de escaleras fijas y de mano, las cargas máximas previstas y las normas de la Subparte X.',
        '1926.1060(a)(1)'),
      mc('x15b', 'm4',
        '¿Quién puede dar la capacitación sobre escaleras en Riverside?',
        ['Cualquiera que haya usado escaleras por lo menos 5 años',
         'Solo un instructor autorizado por OSHA (Outreach)',
         '+Una persona competente',
         'Solo el fabricante de la escalera'],
        'Cada trabajador que usa escaleras fijas y de mano recibe capacitación de una persona competente en los temas exigidos.',
        '1926.1060(a)(1); 1926.32(f)'),
      mc('x15c', 'm4',
        'Dos semanas después de la capacitación, ves a Dee subiendo una escalera de tijera con una caja en una mano y parada en el peldaño de arriba. ¿Qué pide la norma?',
        ['Solo una advertencia por escrito',
         '+Volver a capacitarla según haga falta para que mantenga lo que necesita entender y saber',
         'Nada: ya la capacitaron una vez',
         'Prohibirle las escaleras para siempre'],
        'Se vuelve a capacitar según haga falta para que los trabajadores mantengan lo que necesitan entender y saber. Lo que ves en el piso te dice cuándo.',
        '1926.1060(b)')
    ] }
  ];

  C.setExam({
    title: 'Evaluación final',
    minutes: 10,
    rules: { pass: 0.8, attempts: 3, criticalRequired: true, count: 15 },
    blueprint: { count: 15, critical: 3, pool: 3, areas: { m1: 3, m2: 4, m3: 5, m4: 3 } },
    intro: [
      '15 preguntas sacadas al azar de los grupos, casi todas escenarios de Riverside. Unos 10 minutos; no hay reloj.',
      'Para pasar necesitas 80% (12 de 15) y todas las preguntas críticas correctas. Las críticas cubren las barandas de escalera, la escalera de mano a un descanso y sacar de servicio una escalera dañada.',
      'Tienes 3 intentos. Si fallas, el curso vuelve a abrir los módulos ligados a lo que fallaste. Repásalos antes de tu siguiente intento.'
    ],
    certificate: C.meta ? C.meta.certificate : '',
    slots: slots
  });
})(COURSE);
