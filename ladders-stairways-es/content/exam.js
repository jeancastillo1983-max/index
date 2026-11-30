/* ==========================================================================
   Final exam — Persona Competente en Escaleras de Mano y Escaleras Fijas
   (Spanish edition of Ladders & Stairways Competent Person). 15 slots × 3 questions (45 items).
   Blueprint (docs/ladders-stairways/BUILD-SPEC.md v2): M1 3 · M2 4 · M3 5 · M4 3 = 15.
   Every stem is a competent person decision (approve / send back / stop / inspect / tag out / train / plan).
   Critical slots (3): x05 close or correct a stairway that isn't ready ·
   x09 approve or reject an extension-ladder setup to a landing · x14 tag out and withdraw a defective ladder.
   Option shorthand: a leading "+" marks a correct option (stripped at load).
   Spanish edition: the balancer also accepts "Tipo" (English "Type") so correct-answer positions match the English.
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
       MODULE 1 — Your authority and the access plan (3 slots)
       ===================================================================== */
    { id: 'x01', area: 'm1', critical: false, scenario: true, tag: 'autoridad de la persona competente', pool: [
      mc('x01a', 'm1',
        'Ray le dice a Tasha: "Tú no puedes bajar a mi gente de esa escalera. Marco es el que paga." Tasha es la persona competente designada para escaleras de mano y escaleras fijas. ¿Qué autoridad tiene?',
        ['Puede señalarlo, pero solo Marco puede cambiar el armado',
         '+Puede identificar el peligro y está autorizada para tomar medidas correctivas inmediatas, así que lo corrige ahora',
         'Tiene que reportarlo por escrito y esperar la próxima visita del gerente de seguridad',
         'Necesita que Ray esté de acuerdo porque él es el capataz'],
        'Una persona competente puede identificar peligros existentes y previsibles y tiene autorización para tomar medidas correctivas inmediatas para eliminarlos. Inmediatas quiere decir ahora, mientras hay gente expuesta.',
        '1926.32(f)'),
      mc('x01b', 'm1',
        'Tu recorrido de las 6:30, nivel 3: la entrega de tablaroca de mañana se va a acomodar en el único descanso de escalera que sube al nivel 4. Todavía no hay nada bloqueado. ¿Qué haces hoy?',
        ['Nada todavía: el peligro no existe hasta que llegue la tablaroca',
         'Le dices al chofer de la entrega que la acomode bien',
         '+Lo planeas ahora: mantienes ese acceso libre o pones un segundo punto de acceso antes de que llegue la entrega',
         'Pones cinta de precaución en el descanso mañana temprano'],
        'La persona competente identifica los peligros previsibles, no solo los que ya existen. Con un solo punto de acceso, mantenlo libre; si el trabajo o el material lo van a estorbar, pon y usa un segundo punto de acceso.',
        '1926.32(f); 1926.1051(a)(3)'),
      mc('x01c', 'm1',
        'Marco pregunta qué descripción corresponde a la persona que él designa como persona competente para escaleras de mano y escaleras fijas. ¿Cuál es?',
        ['El trabajador con más años en el oficio',
         'Cualquiera que haya pasado este curso en línea',
         'La persona que tiene la tarjeta de 30 horas de la obra',
         '+Alguien capaz de identificar peligros existentes y previsibles, que está autorizado para tomar medidas correctivas inmediatas'],
        'La definición tiene dos mitades: la capacidad de identificar peligros existentes y previsibles, y la autorización del empleador para tomar medidas correctivas inmediatas. Un certificado de curso por sí solo no es una designación.',
        '1926.32(f)')
    ] },

    { id: 'x02', area: 'm1', critical: false, scenario: true, tag: 'plan de acceso', pool: [
      mc('x02a', 'm1',
        'Estás escribiendo el plan de acceso para el andén de carga. Está a 24 pulgadas sobre la entrada de vehículos; las cuadrillas suben y bajan material todo el día. No hay rampa, pasarela ni montacargas. ¿Qué va en el plan?',
        ['Nada: 24 pulgadas está debajo del límite de 6 pies para protección contra caídas',
         '+Una escalera fija o una escalera de mano, porque el desnivel es de 19 pulgadas o más',
         'Un letrero que diga que se fijen dónde pisan',
         'Un barandal a lo largo del borde del andén, y nada más'],
        'Un punto de acceso para el personal con un desnivel de 19 pulgadas o más necesita una escalera fija o una escalera de mano, a menos que haya una rampa, una pasarela, un terraplén con pendiente o un montacargas de personal.',
        '1926.1051(a)'),
      mc('x02b', 'm1',
        'La semana que viene, 28 personas de tres oficios van a trabajar en el entrepiso del nivel 2. Una sola escalera de mano es la única forma de subir. Nate dice que se van a turnar. ¿Qué pones en el plan de acceso?',
        ['Apruebas la escalera sola con una hoja de registro',
         'La apruebas si sube una persona a la vez',
         '+Una escalera de doble listón, o dos o más escaleras separadas',
         'Una escalera de tijera junto a la escalera de extensión'],
        'Cuando las escaleras de mano son el único acceso para 25 empleados o más, o una escalera da servicio a tráfico en dos sentidos al mismo tiempo, pon una escalera de doble listón o dos o más escaleras separadas.',
        '1926.1051(a)(2)'),
      mc('x02c', 'm1',
        'La escalera 1 es la única forma de pasar entre los niveles 3 y 4. Mañana, unos carritos con postes van a bloquear la mitad toda la mañana. ¿Qué dice tu plan?',
        ['Las cuadrillas pasan con cuidado junto a los carritos',
         '+Mantener libre la escalera 1, o poner y exigir un segundo punto de acceso mientras estén los carritos',
         'Nada: la escalera es permanente',
         'Usar la escalera solo antes de las 7 a. m.'],
        'Con un solo punto de acceso entre niveles, mantenlo libre. Si el trabajo o el equipo estorban el paso, se pone y se usa un segundo punto de acceso.',
        '1926.1051(a)(3)')
    ] },

    { id: 'x03', area: 'm1', critical: false, scenario: true, tag: 'decisión de selección', pool: [
      mc('x03a', 'm1',
        'El ayudante de Rosa trae una escalera de extensión de aluminio para trabajar junto a un tablero abierto y energizado. Te piden que apruebes el armado. ¿Qué decides?',
        ['La apruebas si el ayudante usa guantes de hule',
         'La apruebas si la escalera está amarrada arriba',
         '+La regresas: donde el trabajador o la escalera puedan tocar equipo eléctrico energizado expuesto, la escalera necesita largueros no conductores',
         'La apruebas: el tablero está tapado casi todo el tiempo'],
        'Las escaleras necesitan largueros no conductores si el trabajador o la escalera pueden tocar equipo eléctrico energizado expuesto. Cámbiala por una de fibra de vidrio antes de que alguien suba.',
        '1926.1053(b)(12)'),
      mc('x03b', 'm1',
        'Un instalador pesa 230 libras, trae 25 libras de herramientas y EPP, y va a subir 40 libras de tubo por una escalera de tijera. ¿Qué clasificación de carga apruebas como mínimo?',
        ['Tipo III (200 libras)',
         'Tipo II (225 libras)',
         'Tipo I (250 libras)',
         '+Tipo IA (300 libras)'],
        '230 + 25 + 40 = 295 libras. La clasificación de carga cubre a la persona, la ropa y el EPP, las herramientas y los materiales. Nunca cargues una escalera más allá de su carga máxima prevista o capacidad nominal; la Tipo IA (300 libras) es la más chica que alcanza.',
        '1926.1053(b)(3); ANSI A14 duty ratings'),
      mc('x03c', 'm1',
        'La cuadrilla de Nate llega con una escalera "de poste" de un solo larguero, hecha en casa, para trabajar en el techo. ¿Qué decides?',
        ['La apruebas solo para subidas cortas',
         'La apruebas si está amarrada arriba',
         '+La rechazas y la sacas del piso: las escaleras de un solo larguero no se usan',
         'La apruebas si otro trabajador la detiene'],
        'Las escaleras de un solo larguero no se deben usar. Dale a la cuadrilla una escalera de tijera o de extensión con su clasificación de carga.',
        '1926.1053(b)(19)')
    ] },

    /* =====================================================================
       MODULE 2 — Auditing stairways (4 slots, 1 critical)
       ===================================================================== */
    { id: 'x04', area: 'm2', critical: false, scenario: true, tag: 'auditoría de escalera (escena)', pool: [
      hot('x04a', 'm2', 'stair',
        'Estás auditando la escalera 2 a las 6:40 a. m. Selecciona cada baranda o barandal que falta y que vas a mandar instalar antes de que se use la escalera.',
        ['stairrail-missing', 'handrail-missing', 'landing-edge-open'],
        'El lado abierto sin baranda de escalera, el tramo sin pasamanos y el lado del descanso sin barandal. Una escalera fija con 4 peraltes o más, o que sube más de 30 pulgadas, necesita pasamanos y una baranda de escalera en cada lado desprotegido; los descansos necesitan barandal. El tramo con baranda pasa.',
        '1926.1052(c)(1); 1926.1052(c)(12)'),
      hot('x04b', 'm2', 'stair',
        'Estás auditando la escalera 2 a las 6:40 a. m. Selecciona cada condición que vas a cerrar o corregir antes de que siga el paso de gente.',
        ['pan-unfilled-in-use', 'door-swing-landing', 'stair-materials'],
        'Bandejas vacías en uso, una puerta que abre sobre la escalera sin plataforma y material guardado en los escalones. Las bandejas necesitan madera o relleno sólido hasta el borde de arriba antes de que pase gente; la puerta abierta debe dejar por lo menos 20 pulgadas de plataforma; mantén el acceso libre. Las bandejas rellenas de madera pasan.',
        '1926.1052(b)(1); 1926.1052(a)(4); 1926.1051(a)(3)'),
      hot('x04c', 'm2', 'stair',
        'Estás auditando la escalera 2 a las 6:40 a. m. Selecciona cada lugar donde un trabajador se podría caer por un lado o un borde.',
        ['stairrail-missing', 'landing-edge-open'],
        'El lado de la escalera sin baranda y el borde del descanso sin barandal. Un lado de la escalera necesita una baranda de escalera (o una pared) de por lo menos 36 pulgadas de alto; el borde de un descanso necesita barandal.',
        '1926.1052(c)(1)(ii); 1926.1052(c)(12)')
    ] },

    { id: 'x05', area: 'm2', critical: true, scenario: true, tag: 'cerrar o corregir la escalera', pool: [
      mc('x05a', 'm2',
        'Tu auditoría encuentra el tramo de abajo de la escalera 2 (6 peraltes) sin baranda en su lado abierto; la quitaron para una entrega. Las cuadrillas lo están usando. Marco por radio: "Déjalo hasta la comida, estamos a tope." ¿Qué decides?',
        ['Lo dejas hasta la comida y pones un letrero',
         'Dejas que solo lo usen los trabajadores con experiencia',
         '+Cierras ese tramo ahora (mandas el paso a la escalera 1) hasta que vuelvan la baranda y el pasamanos',
         'Le pides al gerente de seguridad que lo revise la semana que viene'],
        'Una escalera fija con 4 peraltes o más, o que sube más de 30 pulgadas, necesita por lo menos un pasamanos y una baranda en cada lado desprotegido. Tienes autoridad para tomar medidas correctivas inmediatas: ciérrala ahora y dale a Marco la solución más rápida.',
        '1926.1052(c)(1); 1926.32(f)'),
      mc('x05b', 'm2',
        'La escalera 2 es de bandejas de acero. Las bandejas están vacías y Dee está subiendo postes por ahí. El relleno de concreto es la semana que viene. ¿Qué decides?',
        ['La apruebas si la gente pisa con cuidado en los bordes de las bandejas',
         'La apruebas solo para gente con las manos libres',
         '+Paras el paso de gente hasta que las bandejas tengan madera u otro material sólido por lo menos hasta el borde de arriba de cada bandeja',
         'La apruebas: es una escalera provisional'],
        'Se prohíbe el paso de gente en escaleras de bandejas cuyos escalones y descansos se van a rellenar después, salvo para construir la escalera, a menos que las bandejas se rellenen provisionalmente con madera u otro material sólido por lo menos hasta el borde de arriba de cada bandeja.',
        '1926.1052(b)(1)'),
      mc('x05c', 'm2',
        'Un tramo de 5 peraltes que sube 35 pulgadas tiene pasamanos del lado de la pared y nada en el lado abierto. Ray dice que con el pasamanos basta. ¿Qué decides?',
        ['La apruebas: un pasamanos cumple la regla',
         '+La regresas: también necesita una baranda de escalera a lo largo del lado abierto (desprotegido) antes de usarse',
         'La apruebas si un cono marca el lado abierto',
         'La apruebas porque sube menos de 6 pies'],
        'Con 4 peraltes o más, o más de 30 pulgadas de subida, la escalera necesita por lo menos un pasamanos y un sistema de baranda en cada lado o borde desprotegido.',
        '1926.1052(c)(1)(i)–(ii)')
    ] },

    { id: 'x06', area: 'm2', critical: false, scenario: true, tag: 'escalones provisionales', pool: [
      mc('x06a', 'm2',
        'La cuadrilla de Nate puso en cada bandeja de la escalera 2 triplay cortado a todo lo ancho y todo lo hondo, al ras con el borde de arriba y asegurado. Las barandas están puestas. ¿Qué decides?',
        ['La rechazas: las escaleras de bandejas no se usan hasta que se cuele el concreto',
         '+La apruebas: rellena hasta el borde de arriba con material sólido, a todo lo ancho y todo lo hondo',
         'La apruebas solo para la cuadrilla que hizo el trabajo',
         'La rechazas: los escalones provisionales tienen que ser de acero'],
        'Las bandejas rellenas provisionalmente con madera u otro material sólido por lo menos hasta el borde de arriba pueden llevar paso de gente; los escalones provisionales son de madera u otro material sólido, a todo lo ancho y todo lo hondo.',
        '1926.1052(b)(1); 1926.1052(b)(3)'),
      mc('x06b', 'm2',
        'Los escalones provisionales de la escalera 2 cubren solo la mitad de enfrente de cada bandeja. ¿Qué decides?',
        ['La apruebas: la mitad de enfrente es donde cae el pie',
         'La apruebas si se pone un pasamanos',
         '+La regresas: los escalones provisionales deben cubrir todo lo ancho y todo lo hondo de la escalera',
         'La apruebas solo para bajar'],
        'Los escalones provisionales se hacen de madera u otro material sólido y se ponen a todo lo ancho y todo lo hondo de la escalera.',
        '1926.1052(b)(3)'),
      mc('x06c', 'm2',
        'Una escalera metálica en esqueleto (solo la estructura, sin escalones) conecta los niveles 3 y 4. Los fierreros quieren pasar por ahí para ahorrar tiempo. ¿Qué decides?',
        ['La apruebas si se agarran de las zancas',
         'La apruebas para una pasada cada uno',
         '+La paras: no se usa hasta que haya escalones y descansos provisionales asegurados en toda el área',
         'La apruebas si se recarga una escalera de mano al lado'],
        'Las escaleras metálicas en esqueleto no se usan, salvo durante la construcción de la escalera, hasta que haya escalones y descansos permanentes o provisionales asegurados en toda el área de escalones y descansos.',
        '1926.1052(b)(2)')
    ] },

    { id: 'x07', area: 'm2', critical: false, scenario: true, tag: 'detalles de la auditoría', pool: [
      multi('x07a', 'm2',
        'Tu auditoría de la escalera 1 anota cinco medidas. Selecciona cada una que hay que corregir.',
        ['+Baranda de escalera instalada este año: borde de arriba a 32 pulgadas sobre el escalón, en la nariz',
         '+Pasamanos provisional montado a 1 pulgada de la pared',
         '+Lado del descanso sin barandal',
         'Altura del pasamanos: 34 pulgadas',
         'Las alturas de los peraltes en un tramo varían ⅛ de pulgada'],
        'Las barandas de escalera necesitan por lo menos 36 pulgadas; los pasamanos provisionales necesitan por lo menos 3 pulgadas de espacio libre; los bordes de los descansos necesitan barandal. Un pasamanos de 34 pulgadas está dentro de 30 a 37 pulgadas, y una variación de ⅛ está dentro del límite de ¼ de pulgada.',
        '1926.1052(c)(3)(i); 1926.1052(c)(11); 1926.1052(c)(12); 1926.1052(c)(6); 1926.1052(a)(3)'),
      multi('x07b', 'm2',
        'Selecciona todo lo que revisas en cada recorrido de una escalera fija que está en uso.',
        ['+Que se eliminen las condiciones resbalosas (agua, lodo, hielo) antes de usarla',
         '+Salientes peligrosas, como clavos que sobresalen',
         '+Material o cables guardados en los escalones o descansos',
         '+Barandales en los bordes de los descansos',
         'El color de la pintura de las zancas'],
        'Las escaleras fijas no deben tener salientes peligrosas, las condiciones resbalosas se eliminan antes de usarlas, el acceso se mantiene libre y los descansos tienen barandal.',
        '1926.1052(a)(6)–(7); 1926.1051(a)(3); 1926.1052(c)(12)'),
      mc('x07c', 'm2',
        'La puerta del nivel 2 abre directo a la escalera 2. Abierta, deja 14 pulgadas del descanso de arriba. ¿Qué decides?',
        ['La apruebas: las puertas solo están abiertas un segundo',
         'La apruebas con un letrero de "empuje despacio"',
         '+La regresas: pon una plataforma para que la puerta abierta deje por lo menos 20 pulgadas de ancho útil',
         'Le quitas el cierrapuertas'],
        'Donde una puerta abre directo a una escalera fija, pon una plataforma, y la puerta abierta no debe reducir el ancho útil de la plataforma a menos de 20 pulgadas.',
        '1926.1052(a)(4)')
    ] },

    /* =====================================================================
       MODULE 3 — Approve the setup, or send it back (5 slots, 1 critical)
       ===================================================================== */
    { id: 'x08', area: 'm3', critical: false, scenario: true, tag: 'recorrido de escaleras (escena)', pool: [
      hot('x08a', 'm3', 'ladders',
        'Tu recorrido de las 9:15 en el nivel 2. Selecciona cada uso de escalera de tijera que vas a parar.',
        ['step-top-cap', 'step-folded-leaning'],
        'Pararse en la tapa superior y subir una escalera de tijera cerrada recargada en la pared. La tapa o el último peldaño nunca son escalones, y una escalera solo se usa como fue diseñada. La escalera de tijera abierta y trabada pasa.',
        '1926.1053(b)(13); 1926.1053(b)(4)'),
      hot('x08b', 'm3', 'ladders',
        'Tu recorrido de las 9:15 en el nivel 2. Selecciona cada armado que vas a regresar por la colocación o el apoyo.',
        ['ext-short-landing', 'ladder-doorway', 'base-unstable', 'metal-near-panel'],
        'La escalera de extensión que no llega al entrepiso y no está amarrada, la escalera frente a la puerta sin barricada, la escalera sobre pedazos de tablaroca y la escalera de aluminio junto al tablero abierto. La escalera de fibra de vidrio amarrada a 1:4 pasa.',
        '1926.1053(b)(1); 1926.1053(b)(6); 1926.1053(b)(8); 1926.1053(b)(12)'),
      hot('x08c', 'm3', 'ladders',
        'Tu recorrido de las 9:15 en el nivel 2. Selecciona cada persona subiendo o escalera que vas a parar ahorita.',
        ['carry-load', 'broken-rung', 'step-top-cap'],
        'Dee subiendo con una caja, la escalera con un peldaño rajado y el trabajador en la tapa superior. Una mano en la escalera, nada de cargas que te quiten el equilibrio, y las escaleras dañadas se etiquetan y se retiran.',
        '1926.1053(b)(21)–(22); 1926.1053(b)(16); 1926.1053(b)(13)')
    ] },

    { id: 'x09', area: 'm3', critical: true, scenario: true, tag: 'aprobar o rechazar un armado', pool: [
      mc('x09a', 'm3',
        'La cuadrilla de Nate armó una escalera de extensión al entrepiso: base a 1:4, apoyo firme, pero los largueros terminan 1 pie arriba de la plataforma y la parte de arriba no está amarrada. Nate: "Solo vamos a estar arriba una hora." ¿Qué decides?',
        ['La apruebas por la hora',
         'La apruebas si alguien detiene la base',
         '+La regresas: largueros por lo menos 3 pies por encima del descanso, o la parte de arriba asegurada a un soporte rígido con una agarradera',
         'La apruebas si el que sube se baja con cuidado'],
        'Una escalera portátil que se usa para llegar a un descanso de arriba sobresale por lo menos 3 pies por encima de él. Si no se puede, asegura la parte de arriba a un soporte rígido que no se flexione y pon una agarradera, como un pasamanos de agarre.',
        '1926.1053(b)(1)'),
      mc('x09b', 'm3',
        'La única escalera que cabe debajo del ducto no alcanza a sobresalir 3 pies por encima de la plataforma de acceso al techo. La cuadrilla aseguró la parte de arriba al acero de la plataforma, puso un pasamanos de agarre y colocó la base a 1:4 en un piso firme y nivelado. ¿Qué decides?',
        ['La rechazas: 3 pies por encima es la única opción',
         '+La apruebas: la parte de arriba está asegurada a un soporte rígido y hay una agarradera',
         'La apruebas solo si otro trabajador detiene la base',
         'La rechazas: los pasamanos de agarre son solo para escaleras de gato'],
        'Cuando no se puede sobresalir 3 pies, la escalera se asegura arriba a un soporte rígido que no se flexione y se pone una agarradera, como un pasamanos de agarre.',
        '1926.1053(b)(1)'),
      mc('x09c', 'm3',
        'Una escalera de extensión al entrepiso está amarrada y sobresale 3 pies por encima, pero la base está a solo 1 pie hacia afuera con un largo de trabajo de 16 pies. ¿Qué decides?',
        ['La apruebas: más parada es más segura',
         '+La regresas: vuelve a poner la base como a 4 pies hacia afuera (1:4)',
         'La apruebas cuando también se amarre abajo',
         'La apruebas para trabajo ligero'],
        'Una escalera que no se sostiene sola se coloca de modo que la distancia horizontal del apoyo de arriba al pie sea más o menos una cuarta parte del largo de trabajo: 16 pies ÷ 4 = 4 pies.',
        '1926.1053(b)(5)(i)')
    ] },

    { id: 'x10', area: 'm3', critical: false, scenario: true, tag: 'revisión de 1:4', pool: [
      num('x10a', 'm3',
        'Estás revisando un armado. El largo de trabajo (del pie al apoyo de arriba) es de 16 pies. ¿A qué distancia de la pared debe estar la base, en pies?',
        4, 0.25, 'pies',
        'Más o menos una cuarta parte del largo de trabajo: 16 ÷ 4 = 4 pies.',
        '1926.1053(b)(5)(i)'),
      num('x10b', 'm3',
        'Estás revisando un armado. El largo de trabajo es de 20 pies. ¿A qué distancia hacia afuera debe estar la base, en pies?',
        5, 0.25, 'pies',
        'Más o menos una cuarta parte del largo de trabajo: 20 ÷ 4 = 5 pies.',
        '1926.1053(b)(5)(i)'),
      num('x10c', 'm3',
        'Estás revisando un armado. El largo de trabajo es de 12 pies. ¿A qué distancia hacia afuera debe estar la base, en pies?',
        3, 0.25, 'pies',
        'Más o menos una cuarta parte del largo de trabajo: 12 ÷ 4 = 3 pies.',
        '1926.1053(b)(5)(i)')
    ] },

    { id: 'x11', area: 'm3', critical: false, scenario: true, tag: 'parar o corregir el uso', pool: [
      multi('x11a', 'm3',
        'En tu recorrido ves cuatro usos de escalera de tijera. Selecciona cada uno que paras.',
        ['+Un tablaroquero parado en la tapa superior',
         '+Un instalador subiendo por los travesaños de atrás, que no están diseñados para subir',
         '+Una escalera de tijera cerrada, recargada en la pared, y alguien subiendo',
         'Una escalera de tijera bien abierta, separadores trabados, el trabajador en el tercer peldaño de frente a ella'],
        'La tapa o el último peldaño no son escalones; los travesaños de atrás no se suben a menos que estén diseñados para eso; una escalera se usa solo como fue diseñada.',
        '1926.1053(b)(13); 1926.1053(b)(14); 1926.1053(b)(4)'),
      mc('x11b', 'm3',
        'La escalera de tijera de Rosa está justo frente a la puerta del pasillo 2B. Pasa gente cada pocos minutos. ¿Qué decides?',
        ['La apruebas si Rosa vigila la puerta',
         '+Cierras o bloqueas la puerta, o pones una barricada en el área, antes de que suba',
         'La apruebas con un letrero en la escalera',
         'La apruebas: las escaleras de tijera se sostienen solas'],
        'Las escaleras en pasillos o puertas, o donde la actividad o el tráfico las pueden mover, se aseguran o se protegen con una barricada que mantenga el tráfico lejos.',
        '1926.1053(b)(8)'),
      multi('x11c', 'm3',
        'Selecciona cada situación en la que paras la subida.',
        ['+Un ayudante mueve la escalera mientras el trabajador sigue arriba',
         '+Dee subiendo con una caja abrazada con los dos brazos',
         '+Una escalera en un piso mojado y resbaloso, sin zapatas antiderrapantes y sin nada que la asegure',
         'Un trabajador subiendo de frente a la escalera, con una mano en un larguero y las herramientas en una bolsa'],
        'Las escaleras no se mueven con alguien arriba; nada de cargas que te puedan hacer perder el equilibrio; en superficies resbalosas las escaleras se aseguran o tienen zapatas antiderrapantes. Subir de frente con una mano en la escalera es lo correcto.',
        '1926.1053(b)(11); 1926.1053(b)(22); 1926.1053(b)(7); 1926.1053(b)(20)–(21)')
    ] },

    { id: 'x12', area: 'm3', critical: false, scenario: true, tag: 'orden de revisión de la persona competente', pool: [
      seq('x12a', 'm3',
        'Nate te pide que firmes la escalera de extensión de su cuadrilla al entrepiso. Pon tus revisiones en orden.',
        ['Revisa la escalera: etiqueta de clasificación de carga y sin defectos visibles',
         'Revisa el apoyo y el área: firme, nivelado, despejado, no en una puerta ni cerca de electricidad expuesta',
         'Revisa el ángulo: la base como a ¼ del largo de trabajo hacia afuera',
         'Revisa arriba: 3 pies por encima del descanso o asegurada con una agarradera',
         'Apruébala y luego observa la primera subida (de frente a la escalera, con una mano en ella)'],
        'Primero la escalera, luego el apoyo y lo que la rodea, el ángulo, la parte de arriba, y solo entonces apruebas y observas la primera subida.',
        '1926.1053(b)(3); 1926.1053(b)(6); 1926.1053(b)(5)(i); 1926.1053(b)(1); 1926.1053(b)(20)–(21)'),
      seq('x12b', 'm3',
        'Agarras al trabajador de Nate parado en la tapa superior de una escalera de tijera de 6 pies. Pon tu corrección en orden.',
        ['Haz que el trabajador baje con cuidado, de frente a la escalera',
         'Di qué está mal y por qué, en palabras sencillas',
         'Consigue la escalera correcta (más alta, o una plataforma) y ármala con el trabajador',
         'Dile a Nate qué corregiste y por qué',
         'Regresa más tarde a revisar que la corrección se mantuvo'],
        'Primero quitas la exposición, explicas, lo corriges con la cuadrilla, cierras el círculo con su capataz y das seguimiento. Eso es una medida correctiva inmediata.',
        '1926.32(f); 1926.1053(b)(13)'),
      seq('x12c', 'm3',
        'El ayudante de Rosa está en una escalera de aluminio junto a un tablero abierto y energizado. Pon tus acciones en orden.',
        ['Haz que el ayudante se baje ya',
         'Saca la escalera de aluminio del área',
         'Trae una escalera de fibra de vidrio (no conductora) de la altura correcta',
         'Ármala fuera del paso de la puerta y revisa el apoyo y el ángulo',
         'Aprueba el armado y deja que siga el trabajo'],
        'Quita la exposición, cambia a largueros no conductores, ármala bien y luego apruebas.',
        '1926.1053(b)(12); 1926.1053(b)(8)')
    ] },

    /* =====================================================================
       MODULE 4 — Inspect, tag out, train and stop work (3 slots, 1 critical)
       ===================================================================== */
    { id: 'x13', area: 'm4', critical: false, scenario: true, tag: 'inspección y escaleras de gato', pool: [
      mc('x13a', 'm4',
        'Anoche una plataforma de tijera golpeó de reversa la escalera de extensión del nivel 3. Desde el otro lado del cuarto se ve bien. Como persona competente, ¿qué haces?',
        ['Nada hasta la próxima inspección semanal',
         '+La inspeccionas para ver si tiene defectos visibles antes de que alguien la vuelva a usar',
         'Dejas que la cuadrilla decida si se siente firme',
         'La usas solo para trabajo ligero'],
        'Una persona competente inspecciona las escaleras para ver si tienen defectos visibles en forma periódica y después de cualquier suceso que pueda afectar su uso seguro. Que la golpee una plataforma es ese suceso.',
        '1926.1053(b)(15)'),
      mc('x13b', 'm4',
        'Dentro del edificio, la escalera de gato del piso del nivel 4 a la escotilla del techo es una subida de 12 pies. Ray dice: "Menos de 24 pies, ya terminamos aquí." ¿Cuál es la respuesta completa?',
        ['Tiene razón: no hay nada más que revisar',
         '+La subida de 12 pies no activa la regla de 24 pies para escaleras de gato, pero la escotilla abierta es un hueco en el techo y hay que protegerla o taparla',
         'Toda escalera de gato necesita jaula, sin importar el largo',
         'Se requiere un dispositivo de seguridad para escaleras en cualquier escalera de gato que llegue a un techo'],
        'Las escaleras de gato necesitan un dispositivo de seguridad para escaleras, SRL con plataformas de descanso, o una jaula o pozo cuando la subida es de 24 pies o más. Esta es de 12 pies. La escotilla sigue siendo un hueco en el techo cuando está abierta: ponle barandal o ciérrala.',
        '1926.1053(a)(19); 1926.501(b)(4)'),
      mc('x13c', 'm4',
        'Estás auditando una escalera de gato en el estacionamiento con una subida de 30 pies y sin ningún dispositivo. ¿Qué solución aceptas?',
        ['Ninguna, si los trabajadores están capacitados',
         '+Un dispositivo de seguridad para escaleras en la escalera',
         'Una cuerda amarrada al peldaño de arriba',
         'Plataformas de descanso cada 75 pies sin ningún otro dispositivo'],
        'Una subida en escalera de gato de 24 pies o más necesita un dispositivo de seguridad para escaleras; o líneas de vida autorretráctiles con plataformas de descanso a intervalos de 150 pies o menos; o una jaula o pozo con varias secciones de no más de 50 pies cada una.',
        '1926.1053(a)(19)')
    ] },

    { id: 'x14', area: 'm4', critical: true, scenario: true, tag: 'etiquetar y retirar', pool: [
      mc('x14a', 'm4',
        'En tu revisión del rack encuentras una escalera de tijera de 6 pies con un larguero rajado. Ray: "Envuélvela con cinta, nos aguanta hasta el viernes." ¿Qué decides?',
        ['La encintas y la limitas a trabajo ligero',
         'La dejas en el rack y le dices a la cuadrilla que agarre otra',
         '+Le pones la etiqueta "No usar", la retiras de servicio y lo anotas en el registro',
         'Le pides a Ray que le eche un ojo'],
        'Las escaleras portátiles con defectos estructurales, como largueros rotos o rajados, se marcan de inmediato como defectuosas o se les pone la etiqueta "No usar" y se retiran de servicio hasta que se reparen. La cinta no es una reparación.',
        '1926.1053(b)(16)'),
      mc('x14b', 'm4',
        'El lunes temprano encuentras un peldaño rajado en la escalera de extensión que la cuadrilla de Nate necesita a las 7:00. Marco quiere a la cuadrilla trabajando. ¿Qué decides?',
        ['Dejas que la usen hoy y la etiquetas en la noche',
         'Les dices que se brinquen ese peldaño',
         '+Le pones la etiqueta "No usar" y la sacas ya; consigues una escalera en buen estado para la cuadrilla',
         'Volteas la escalera para que la rajadura quede arriba'],
        'Una escalera portátil defectuosa se marca o se le pone la etiqueta "No usar" de inmediato y se retira hasta que se repare. La solución para el programa es una escalera en buen estado, no una rajada.',
        '1926.1053(b)(16)'),
      mc('x14c', 'm4',
        'La escalera de gato a la plataforma mecánica del nivel 2 tiene un peldaño doblado. No se puede llevar a ningún lado. ¿Qué la retira de servicio?',
        ['Basta con una nota en la bitácora diaria',
         '+Una etiqueta "No usar", una marca, o bloquearla para que no se pueda usar hasta que se repare',
         'Avisarle a la cuadrilla en la reunión de arranque',
         'Nada: las escaleras de gato se inspeccionan cada año'],
        'Las escaleras de gato con defectos se retiran de uso hasta que se reparen; una etiqueta "No usar", una marca que identifique el defecto, o bloquearla cumple el requisito.',
        '1926.1053(b)(17)')
    ] },

    { id: 'x15', area: 'm4', critical: false, scenario: true, tag: 'capacitar a la cuadrilla', pool: [
      multi('x15a', 'm4',
        'Estás capacitando a los dos trabajadores nuevos de Nate. Selecciona cada tema que la capacitación debe cubrir, según aplique.',
        ['+La naturaleza de los peligros de caída en el área de trabajo',
         '+La construcción, el uso, la colocación y el cuidado correctos al manejar escaleras fijas y escaleras de mano',
         '+La capacidad máxima de carga prevista de las escaleras que se usan',
         '+Las normas de la Subparte X',
         'Cómo presentar un reclamo de compensación al trabajador'],
        'La capacitación cubre la naturaleza de los peligros de caída; cómo armar, mantener y desarmar los sistemas de protección contra caídas que se usan; la construcción, el uso, la colocación y el cuidado correctos de escaleras fijas y de mano; las capacidades máximas de carga previstas; y las normas de la Subparte X.',
        '1926.1060(a)(1)(i)–(v)'),
      mc('x15b', 'm4',
        'Nate dice que la capacitación de escaleras de su cuadrilla fue un video que puso la gerente de la oficina. ¿Qué decides antes de que usen escaleras en tu piso?',
        ['La aceptas: cualquier capacitación cuenta',
         '+Haces que los capacite una persona competente (puedes hacerlo tú) y lo registras antes de que suban',
         'La aceptas si firman un formulario',
         'La aceptas solo para el subcontratista'],
        'Los empleados que usan escaleras de mano y escaleras fijas reciben capacitación de una persona competente en los temas requeridos. Verifícala o dala tú, y guarda el registro.',
        '1926.1060(a)(1)'),
      mc('x15c', 'm4',
        'Dos semanas después de que capacitaste a Dee, la ves subiendo otra vez con una caja en una mano. ¿Qué espera la norma?',
        ['Nada: ya recibió la capacitación',
         'Solo una advertencia por escrito',
         '+Volver a capacitarla según sea necesario para que mantenga el entendimiento y el conocimiento que necesita',
         'Prohibirle las escaleras para siempre'],
        'Se vuelve a capacitar según sea necesario para que los empleados mantengan el entendimiento y el conocimiento que necesitan. Lo que ves en el piso te dice cuándo.',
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
      'Para pasar necesitas 80% (12 de 15) y todas las preguntas críticas correctas. Las críticas cubren cerrar una escalera fija que no está lista, aprobar o rechazar el armado de una escalera de mano y etiquetar una escalera dañada para sacarla de servicio.',
      'Tienes 3 intentos. Si fallas, el curso vuelve a abrir los módulos ligados a lo que fallaste. Repásalos antes de tu siguiente intento.'
    ],
    certificate: C.meta ? C.meta.certificate : '',
    slots: slots
  });
})(COURSE);
