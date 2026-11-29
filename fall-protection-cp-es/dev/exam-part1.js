/* ==========================================================================
   Final exam — 40 slots × 3 interchangeable questions (≈120 items).
   Blueprint (BUILD-SPEC §5): M2 4 · M3 6 · M4 7 · M5 7 · M6 6 · M7 4 · M8 6 = 40
   Critical slots (8): x01 stop work · x11, x12 system selection · x18 anchor strength ·
   x19 clearance · x25 removal from service · x31 rescue plan · x35 stop work under pressure.
   Scenario/judgment slots: 28 (flagged scenario: true).
   Option shorthand: a leading "+" marks a correct option (stripped at load).
   Numeric clearance answers computed with FP.clearance (spec §7); swing with FP.swingDrop.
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
    // keep naturally ordered lists (numbers, subparts) in their order
    if (options.every(function (o) { return /^(\d|Subpart)/.test(o.text); })) return options;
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

  var CLEAR = 'Usa la fórmula del curso: largo de la eslinga + distancia de desaceleración + estiramiento del arnés + altura del anillo D sobre los pies − altura del anclaje sobre la losa + margen de seguridad.';

  var slots = [

    /* =====================================================================
       MODULE 2 — The competent person: authority and duty (4 slots, 2 scenario, 1 critical)
       ===================================================================== */
    { id: 'x01', area: 'm2', critical: true, scenario: true, tag: 'parar el trabajo', pool: [
      mc('x01a', 'm2',
        'Nivel 3, 7:40 a. m. Quitaron dos tramos del barandal de cable para pasar la manguera de la bomba. Tres ayudantes trabajan a 4 pies del borde abierto, 14 pies arriba del Nivel 2. Tasha le habla a Marco por radio y él contesta: "No te toca a ti. El colado va contra reloj. Déjalo para el descanso." ¿Qué hace Tasha?',
        ['Espera al descanso como dijo Marco y luego vuelve a poner el barandal antes del colado de la tarde',
         '+Para ya el trabajo cerca del hueco, vuelve a poner el barandal o amarra a los ayudantes a anclajes certificados, y luego le explica a Marco qué hizo y por qué',
         'Lo reporta para que el gerente de seguridad lo vea en la junta del lunes',
         'Les dice a los ayudantes que tengan cuidado cerca del hueco y sigan colando'],
        'Páralo ya y corrígelo; luego avísale a Marco. La persona competente tiene autoridad para tomar medidas correctivas inmediatas. Inmediatas quiere decir mientras la gente está expuesta, no en el descanso. Marco es dueño del programa; tú eres responsable de la exposición. Ofrécele la solución que cumpla y sea más rápida para que el colado siga.',
        '1926.32(f)'),
      mc('x01b', 'm2',
        'Dee está quitando cimbra junto a un hueco de 30 pulgadas en el piso del Nivel 2. El plomero movió la cubierta para sacar un tubo y se fue. Cuando Tasha va a parar el trabajo, el capataz de plomería le dice: "Ese hueco es nuestro. No te toca a ti." ¿Qué hace Tasha?',
        ['No se mete, porque el hueco es del contratista de plomería',
         'Deja que Dee siga trabajando, pero del otro lado del hueco',
         '+Para el trabajo en el hueco, hace que pongan y aseguren la cubierta ya, y luego define con el capataz de plomería y con Marco quién lo mantiene cubierto',
         'Le toma una foto y la manda a la oficina del contratista de plomería'],
        'Cúbrelo ya y luego hablan. De quién es el hueco decide quién lo arregla a largo plazo. No decide si Dee sigue expuesta. Como persona competente, Tasha tiene autoridad para tomar medidas correctivas inmediatas ante cualquier peligro al que esté expuesta su cuadrilla.',
        '1926.32(f); 1926.501(b)(4)'),
      mc('x01c', 'm2',
        'En el techo, dos de la cuadrilla de Ray ponen tapajuntas de borde fuera de la línea de advertencia, sin protección contra caídas, a unos 3 pies del borde. Marco dice: "Déjalos terminar la hilera. Veinte minutos." ¿Qué hace Tasha?',
        ['Los deja terminar la hilera, porque son solo veinte minutos',
         'Acerca la línea de advertencia al borde para que técnicamente queden adentro',
         'Les dice que trabajen de frente al borde para que lo vean',
         '+Los para ya, hace que se amarren o queden protegidos antes de volver a salir, y luego le explica a Marco por qué no podía esperar'],
        'Páralos ya. Veinte minutos de exposición son veinte minutos en que puede pasar una caída. La autoridad de la persona competente es para tomar medidas correctivas inmediatas. Los techadores fuera de la línea de advertencia necesitan barandal, red, PFAS o un monitor de seguridad donde se permita. Protégelos y la hilera se termina igual.',
        '1926.32(f); 1926.502(f)(3)')
    ] },

    { id: 'x02', area: 'm2', critical: false, scenario: false, tag: 'definición', pool: [
      mc('x02a', 'm2',
        'Según 29 CFR 1926.32(f), ¿qué dos cosas hacen que alguien sea persona competente?',
        ['Una credencial de protección contra caídas y por lo menos cinco años en el oficio',
         'Un título o reconocimiento profesional, y la capacidad de resolver problemas de diseño',
         '+Puede identificar peligros existentes y previsibles, y tiene autorización para tomar medidas correctivas inmediatas para eliminarlos',
         'Puede identificar peligros, y es responsable de reportarlos al superintendente'],
        'La prueba tiene dos mitades: sabes detectar peligros existentes y previsibles, y tu empleador te dio autoridad para corregirlos de inmediato. Saber sin autoridad no basta. Reportar hacia arriba no es lo mismo que tener autoridad. La opción del título describe a una persona calificada.',
        '1926.32(f)'),
      mc('x02b', 'm2',
        'Ray tiene 28 años en el oficio y detecta cualquier peligro en la losa. La compañía nunca le ha dado autoridad para parar el trabajo ni para ordenar una corrección. ¿Ray es persona competente según la definición de OSHA?',
        ['Sí, 28 años de experiencia bastan por sí solos',
         '+No, cumple la mitad de reconocer peligros pero no la mitad de la autoridad',
         'Sí, siempre que haya tomado un curso de protección contra caídas',
         'No, solo un ingeniero puede ser persona competente'],
        'No. La definición pide las dos cosas: reconocer peligros existentes y previsibles, y tener autorización para tomar medidas correctivas inmediatas. Hasta que el empleador le dé esa autoridad, Ray es un trabajador con experiencia, no la persona competente.',
        '1926.32(f)'),
      mc('x02c', 'm2',
        '¿Qué palabra de la definición de persona competente te hace responsable de los peligros que vienen mañana, no solo de los que tienes enfrente hoy?',
        ['Existentes', 'Reconocidos', '+Previsibles', 'Obvios'],
        'Previsibles. La definición dice peligros existentes y previsibles. Los huecos de mañana cuando se quite la cimbra, el borde que aparece cuando se pone la siguiente sección de lámina: se espera que los veas venir y los planees.',
        '1926.32(f)')
    ] },

    { id: 'x03', area: 'm2', critical: false, scenario: true, tag: 'roles', pool: [
      mc('x03a', 'm2',
        'Marco quiere una línea de vida horizontal entre dos columnas del Nivel 4 para la cuadrilla de lámina. ¿Quién tiene que diseñarla?',
        ['Tasha, porque es la persona competente en la obra',
         'El capataz de lámina, porque su cuadrilla la va a usar',
         '+Una persona calificada, y debe mantener un factor de seguridad de por lo menos dos',
         'Cualquier trabajador que ya haya instalado una en otra obra'],
        'Una persona calificada. Las líneas de vida horizontales se diseñan, instalan y usan bajo la supervisión de una persona calificada, con un factor de seguridad de por lo menos dos. La persona competente inspecciona y supervisa el uso; la persona calificada hace la ingeniería.',
        '1926.502(d)(8); 1926.32(m)'),
      mc('x03b', 'm2',
        'Dee usa su propio arnés todos los días y lo inspecciona antes de cada uso. Según ANSI/ASSP Z359.2, ¿cuál es el rol de Dee en el programa de protección contra caídas?',
        ['Persona competente', 'Persona calificada', '+Persona autorizada', 'Administrador del programa'],
        'Persona autorizada. Z359.2 llama persona autorizada al trabajador que usa el equipo. La persona competente supervisa, inspecciona y retira equipo de servicio. La persona calificada diseña y hace la ingeniería.',
        'ANSI/ASSP Z359.2'),
      mc('x03c', 'm2',
        'En Riverside, alguien tiene que recorrer las losas cada mañana, revisar el barandal de cable y las cubiertas, y etiquetar fuera de servicio una eslinga dañada. ¿A qué rol le toca ese trabajo?',
        ['A la persona calificada que diseñó los anclajes',
         '+A la persona competente, Tasha',
         'A cada usuario autorizado, solo para su propio equipo',
         'Al representante del dueño'],
        'A la persona competente. Identificar peligros cada día, inspeccionar y retirar de servicio el equipo defectuoso son deberes de la persona competente. Los usuarios siguen inspeccionando su propio equipo antes de cada uso, pero la revisión de toda la obra te toca a ti.',
        '1926.32(f); ANSI/ASSP Z359.2')
    ] },

    { id: 'x04', area: 'm2', critical: false, scenario: false, tag: 'deberes', pool: [
      multi('x04a', 'm2',
        'Selecciona todos los deberes de la persona competente en protección contra caídas en Riverside.',
        ['+Inspeccionar los sistemas y el equipo de protección contra caídas con la frecuencia requerida',
         '+Retirar de servicio el equipo defectuoso o que ya detuvo una caída',
         '+Capacitar a los trabajadores sobre los peligros de caída y los sistemas que van a usar',
         'Diseñar y sellar anclajes de ingeniería',
         'Escribir el plan de protección contra caídas de la obra según 1926.502(k)'],
        'Inspeccionar, retirar de servicio y capacitar son deberes de la persona competente. Diseñar anclajes de ingeniería y escribir un plan de protección contra caídas según 1926.502(k) es trabajo de la persona calificada.',
        '1926.503(a)(2); 1926.502(d)(19); 1926.502(k); ANSI/ASSP Z359.2'),
      multi('x04b', 'm2',
        '¿Cuáles de estas cosas puede hacer una persona competente por su propia autoridad? Selecciona todas las que apliquen.',
        ['+Parar una tarea donde hay trabajadores expuestos a una caída',
         '+Etiquetar fuera de servicio un arnés dañado',
         '+Dar la capacitación en protección contra caídas que exige 1926.503',
         'Aprobar el diseño de una línea de vida horizontal',
         'Certificar un anclaje de menos de 5,000 libras sin una persona calificada'],
        'Parar el trabajo expuesto, retirar equipo y capacitar te tocan a ti. Aprobar el diseño de una línea de vida horizontal y certificar un anclaje de ingeniería de menos de 5,000 libras le tocan a una persona calificada.',
        '1926.32(f); 1926.503(a)(2); 1926.502(d)(8); 1926.502(d)(15)'),
      multi('x04c', 'm2',
        'Selecciona todas las tareas que la Subparte M le asigna específicamente a una persona competente.',
        ['+Ser el monitor de seguridad en un sistema de monitoreo de seguridad',
         '+Capacitar a los empleados que podrían estar expuestos a peligros de caída',
         '+Decidir si los componentes que detuvieron una caída están sin daño y se pueden volver a usar',
         'Preparar el plan escrito de protección contra caídas',
         'Diseñar una línea de vida horizontal'],
        'La Subparte M nombra a la persona competente para el monitoreo de seguridad, la capacitación y juzgar los componentes que detuvieron una caída. El plan escrito y el diseño de la línea de vida horizontal le tocan a una persona calificada.',
        '1926.502(h)(1); 1926.503(a)(2); 1926.502(d)(19); 1926.502(k)(1)')
    ] },

    /* =====================================================================
       MODULE 3 — Reading the site (6 slots, 5 scenario, 0 critical)
       ===================================================================== */
    { id: 'x05', area: 'm3', critical: false, scenario: true, tag: 'hotspot losa', pool: [
      hot('x05a', 'm3', 'deck',
        'Colado en la losa del Nivel 3. Selecciona cada hueco o cubierta de hueco que no cumple las reglas de cubiertas.',
        ['floor-hole-open', 'cover-unmarked'],
        'El hueco abierto en el piso y la cubierta sin marcar no cumplen. Una cubierta tiene que aguantar el doble de la carga que lleva encima, estar asegurada para que no se mueva y estar marcada HOLE o COVER (HUECO o CUBIERTA). La cubierta marcada y con tacos está bien.',
        '1926.501(b)(4); 1926.502(i)'),
      hot('x05b', 'm3', 'deck',
        'Colado en la losa del Nivel 3. Selecciona cada lugar del perímetro terminado (no el borde de avance) donde el barandal falta, lo quitaron o alguien lo está brincando.',
        ['deck-edge-open', 'pump-hose-rail-removed', 'ray-outside-rail'],
        'El borde abierto, el barandal que quitaron para la manguera de la bomba, y Ray parado del lado de afuera del barandal. Un barandal solo protege a quien se queda detrás de él. El tramo de barandal completo está bien.',
        '1926.501(b)(1); 1926.502(b)'),
      hot('x05c', 'm3', 'deck',
        'Colado en la losa del Nivel 3. Selecciona a cada trabajador que está expuesto a una caída ahora mismo sin protección efectiva.',
        ['ray-outside-rail', 'rebar-foot-tieoff', 'leading-edge-unprotected'],
        'Ray afuera del barandal, el trabajador amarrado a una varilla a sus pies, y la cuadrilla en el borde de avance desprotegido. La varilla no es un anclaje certificado, y amarrarse a la altura de los pies con una eslinga de 6 pies da unos 11 pies de caída libre. Estar "amarrado" no es lo mismo que estar protegido.',
        '1926.501(b)(1); 1926.501(b)(2); 1926.502(d)(15); 1926.502(d)(16)')
    ] },

    { id: 'x06', area: 'm3', critical: false, scenario: true, tag: 'hotspot techo', pool: [
      hot('x06a', 'm3', 'roof',
        'Techo de Riverside. Selecciona cada hueco de este techo que no está protegido.',
        ['skylight-open', 'roof-hatch-open'],
        'El tragaluz abierto y la escotilla del techo abierta. Los tragaluces cuentan como huecos. Necesitan una cubierta o malla que aguante el doble de la carga, un barandal o PFAS. El tragaluz con malla está protegido.',
        '1926.501(b)(4)(i); 1926.502(i)'),
      hot('x06b', 'm3', 'roof',
        'Techo de Riverside. Selecciona cada problema con el sistema de línea de advertencia y la gente alrededor.',
        ['warning-line-close', 'worker-outside-line'],
        'La línea de advertencia puesta demasiado cerca del borde (debe estar por lo menos a 6 pies) y el trabajador entre la línea y el borde sin protección. Los trabajadores adentro de una línea bien puesta están bien.',
        '1926.502(f); 1926.501(b)(10)'),
      hot('x06c', 'm3', 'roof',
        'Techo de Riverside. Selecciona cada punto del borde donde la protección perimetral es demasiado baja o la quitaron.',
        ['parapet-low', 'hoist-gap'],
        'El pretil de 24 pulgadas del lado este y el hueco en el descanso del montacargas. Un pretil de menos de 39 pulgadas no cuenta como barandal, y donde se quitó el barandal en el área del montacargas hace falta otro sistema antes de que alguien trabaje ahí.',
        '1926.502(b)(1); 1926.501(b)(3)')
    ] },

    { id: 'x07', area: 'm3', critical: false, scenario: true, tag: 'hotspot cubo', pool: [
      hot('x07a', 'm3', 'shaft',
        'Interior del Nivel 2. Selecciona cada abertura de escalera o cubo que no está protegida con un barandal o cubierta que cumpla.',
        ['elevator-shaft-open', 'stair-caution-tape', 'stair-open'],
        'El cubo del elevador abierto, la abertura de la escalera "protegida" con cinta de precaución, y la escalera abierta. La cinta de precaución es un recordatorio, no un barandal. La escalera con barandal cumple.',
        '1926.501(b)(4); 1926.502(b)'),
      hot('x07b', 'm3', 'shaft',
        'Interior del Nivel 2. Selecciona cada cubierta de hueco o abertura en la pared que no cumple la Subparte M.',
        ['cover-displaced', 'wall-opening-low'],
        'La cubierta movida y la abertura de ventana con el antepecho a menos de 39 pulgadas, sobre una caída de 14 pies. Las cubiertas deben estar aseguradas para que no se muevan. Las aberturas en la pared con antepecho bajo necesitan barandal, red o PFAS. La cubierta marcada y con tacos pasa.',
        '1926.502(i)(3); 1926.501(b)(14)'),
      hot('x07c', 'm3', 'shaft',
        'Interior del Nivel 2. Selecciona cada lugar donde alguien puso algo que parece protección pero no cumple las reglas.',
        ['stair-caution-tape', 'cover-displaced'],
        'La cinta de precaución en la escalera y la cubierta que se resbaló de su hueco. Las dos se ven resueltas desde el otro lado del piso, y justo por eso lastiman a la gente. El barandal correcto de la escalera y la cubierta asegurada están bien.',
        '1926.502(b); 1926.502(i)(3)')
    ] },

    { id: 'x08', area: 'm3', critical: false, scenario: true, tag: 'definiciones', pool: [
      mc('x08a', 'm3',
        'En el Nivel 2 un plomero deja sin cubrir una perforación en la losa de 3 × 10 pulgadas, 14 pies arriba del nivel de abajo. ¿La Subparte M la considera un hueco?',
        ['No, una persona no cabe por un hueco de 3 pulgadas',
         'No, solo cuentan como huecos los de 12 pulgadas o más',
         '+Sí, un hueco es cualquier abertura o vacío de 2 pulgadas o más en su dimensión más chica',
         'Solo si está en el techo'],
        'Sí. Un hueco es una abertura o vacío de 2 pulgadas o más en su dimensión más chica. Los huecos chicos también necesitan cubierta para que nadie se tropiece o meta el pie y para que no caigan cosas por ahí.',
        '1926.500(b); 1926.501(b)(4)(ii)'),
      mc('x08b', 'm3',
        'Una abertura de ventana en el Nivel 2 mide 5 pies de ancho y 6 de alto. El antepecho está a 30 pulgadas del piso y el suelo de afuera está 14 pies abajo. ¿La Subparte M exige protección?',
        ['No, el antepecho funciona como barandal',
         'Solo si el antepecho está a menos de 21 pulgadas',
         '+Sí, es una abertura en la pared con el borde inferior a menos de 39 pulgadas y una caída de 6 pies o más hacia afuera',
         'Solo del tercer piso para arriba'],
        'Sí. Una abertura en la pared con el borde inferior a menos de 39 pulgadas del piso, y con el borde inferior de afuera a 6 pies o más sobre el nivel de abajo, necesita barandal, red de seguridad o PFAS.',
        '1926.501(b)(14); 1926.500(b)'),
      mc('x08c', 'm3',
        'La cuadrilla de Ray cimbra una zapata junto a un borde abierto del andén de carga. El andén cae 4 pies a la losa y abajo no hay equipo ni nada peligroso. ¿La Subparte M exige protección contra caídas en ese borde?',
        ['Sí, todo borde necesita barandal',
         '+No, la altura que activa la regla en construcción es 6 pies, pero cambia si hay equipo peligroso abajo',
         'Sí, porque está junto a un área de carga',
         'No, los bordes de menos de 10 pies nunca necesitan protección'],
        'No. La altura que activa la Subparte M es 6 pies. La excepción que debes saber: si los trabajadores están encima de equipo peligroso, necesitan protección a cualquier altura. Fíjate si eso cambia.',
        '1926.501(b)(1); 1926.501(b)(8)')
    ] },

    { id: 'x09', area: 'm3', critical: false, scenario: true, tag: 'peligros previsibles', pool: [
      mc('x09a', 'm3',
        'Hoy la losa del Nivel 3 está completa detrás del barandal de cable. Mañana la cuadrilla de apuntalamiento quita la cimbra de la sección este y la cuadrilla de MEP empieza a perforar con broca de corona. ¿Qué va hoy en el plan de Tasha?',
        ['Nada todavía. Inspecciona los peligros nuevos cuando aparezcan',
         'Recordarles a las dos cuadrillas en la reunión de arranque que se fijen en los huecos nuevos',
         '+Tener listas cubiertas y barandal para las aberturas que van a aparecer, y definir quién las instala antes de que empiecen esas cuadrillas',
         'Esperar el recorrido semanal del gerente de seguridad'],
        'Planea las aberturas antes de que existan. Los peligros previsibles son parte de la definición de persona competente. Cubiertas cortadas, marcadas y listas, y alguien asignado para instalarlas, quieren decir que el hueco queda protegido en cuanto aparece.',
        '1926.32(f); 1926.502(i)'),
      mc('x09b', 'm3',
        'Mañana los techadores mueven la línea de advertencia para llegar al lado este del techo, donde el pretil mide solo 24 pulgadas. ¿Qué peligro previsible debe planear Tasha hoy?',
        ['Ninguno. Un pretil cuenta como protección de borde',
         '+Trabajadores junto a un pretil demasiado bajo para contar como barandal, así que de ese lado necesitan barandal, red o PFAS',
         'La cuerda de la línea de advertencia se puede decolorar con el sol',
         'Los techadores podrían llevar basura a los tragaluces'],
        'El pretil este mide 24 pulgadas, menos del mínimo de 39 pulgadas de un riel superior, así que es un borde desprotegido. Planea la protección ahora para que la cuadrilla no trabaje mañana junto a él creyendo que el pretil los va a detener.',
        '1926.502(b)(1); 1926.501(b)(10)'),
      mc('x09c', 'm3',
        'El próximo martes una entrega de acero va a necesitar que se quite un tramo del cable perimetral del Nivel 4 para la zona de descarga. ¿Qué planea Tasha esta semana?',
        ['Nada hasta el martes en la mañana',
         'Decirle al operador de la grúa que baje el acero despacio',
         '+Cómo se van a proteger los trabajadores en el tramo abierto (anclajes certificados y PFAS), y quién vuelve a poner el barandal antes de que se vaya la cuadrilla',
         'Quitar el barandal el lunes para que la entrega sea más rápida'],
        'Planea ahora la protección del borde abierto y la reinstalación del barandal. Una zona de descarga es un borde desprotegido temporal y previsible. El plan nombra los anclajes, el equipo y la persona que cierra el hueco.',
        '1926.32(f); 1926.501(b)(1)')
    ] },

    { id: 'x10', area: 'm3', critical: false, scenario: false, tag: 'alcance', pool: [
      mc('x10a', 'm3',
        'Los albañiles trabajan desde un andamio de marco a lo largo de la pared norte. ¿Qué subparte de OSHA fija las reglas de protección contra caídas del andamio?',
        ['Subparte M', '+Subparte L', 'Subparte R', 'Subparte X'],
        'La Subparte L cubre los andamios, incluida su protección contra caídas. La Subparte M te manda ahí. Llama a la persona competente en andamios.',
        '1926.500(a)(2); Subpart L'),
      mc('x10b', 'm3',
        'Un trabajador está en una escalera extensible portátil para alcanzar el plafón del Nivel 2. ¿Qué subparte de OSHA cubre la escalera?',
        ['Subparte M', 'Subparte L', 'Subparte R', '+Subparte X'],
        'La Subparte X cubre escaleras fijas y portátiles. La Subparte M no fija reglas de escaleras, pero igual te fijas cuando una escalera pone a alguien en un borde desprotegido.',
        '1926.500(a)(2); Subpart X'),
      mc('x10c', 'm3',
        'Los herreros están conectando vigas en el Nivel 4. ¿Qué subparte de OSHA fija sus reglas de protección contra caídas?',
        ['Subparte M', 'Subparte L', '+Subparte R', 'Subparte X'],
        'La Subparte R cubre el montaje de acero, incluida la protección contra caídas de conectores y laminadores. Cuando el acero ya está arriba y tu cuadrilla trabaja en la losa, vuelves a estar bajo la Subparte M.',
        '1926.500(a)(2); Subpart R')
    ] },

    /* =====================================================================
       MODULE 4 — Picking the right system (7 slots, 6 scenario, 2 critical)
       ===================================================================== */
    { id: 'x11', area: 'm4', critical: true, scenario: true, tag: 'selección del sistema', pool: [
      mc('x11a', 'm4',
        'Ray: "Quita el barandal de cable del lado este del Nivel 3 para el colado y pongo a Dee de monitor de seguridad. Es más rápido." ¿Se permite solo un monitor de seguridad para este colado de losa?',
        ['Sí, si el monitor es una persona competente',
         'Sí, si el monitor no tiene otras tareas',
         '+No, el monitoreo solo se permite para trabajos de techado en techos de poca pendiente de 50 pies de ancho o menos, o como parte de un plan escrito de protección contra caídas',
         'Sí, si el colado dura menos de una hora'],
        'No. Un colado de losa no es trabajo de techado, y aquí no hay un plan según 1926.502(k). El barandal se queda, o los trabajadores en el borde usan PFAS o trabajan detrás de una red. El monitoreo solo se permite para techado en techos de poca pendiente de 50 pies de ancho o menos, o dentro de un plan escrito.',
        '1926.501(b)(1); 1926.501(b)(10); 1926.502(h); 1926.502(k)'),
      mc('x11b', 'm4',
        'El techo de Riverside mide 96 pies de ancho. Los techadores instalan TPO a 30 pies del borde. Marco dice: "Pon a Ray de monitor de seguridad y sáltate la línea de advertencia." ¿Qué le contesta Tasha?',
        ['Eso funciona si Ray se queda en la misma superficie del techo',
         '+No se permite. El techo mide más de 50 pies de ancho, así que el monitor necesita una línea de advertencia, o se usa barandal, red o PFAS',
         'Eso funciona siempre que Ray pueda ver a toda la cuadrilla',
         'No se permite, porque nunca se pueden usar monitores de seguridad en techos'],
        'El monitoreo por sí solo se permite únicamente en techos de poca pendiente de 50 pies de ancho o menos. Con 96 pies de ancho, Riverside necesita línea de advertencia más monitor, barandal, red o PFAS.',
        '1926.501(b)(10); 1926.502(h)'),
      mc('x11c', 'm4',
        'La marquesina de la entrada de Riverside es un techo de poca pendiente de 40 pies de ancho por 60 de largo. El capataz de techado quiere proteger a su cuadrilla solo con un monitor de seguridad mientras instalan la membrana. ¿Se permite?',
        ['+Sí. Es techado de poca pendiente en un techo de 50 pies de ancho o menos, así que se permite un monitor que sea persona competente y no tenga otras tareas',
         'No. Un monitor de seguridad siempre necesita una línea de advertencia',
         'No. En los techos solo se permiten barandales',
         'Sí, pero solo si cada techador también trae un arnés sin conectar a nada'],
        'Sí. El techado de poca pendiente en un techo de 50 pies de ancho o menos puede usar solo un sistema de monitoreo de seguridad. El monitor debe ser una persona competente en la misma superficie, a la vista y al alcance de la voz, sin otras tareas.',
        '1926.501(b)(10); 1926.502(h)')
    ] },

    { id: 'x12', area: 'm4', critical: true, scenario: true, tag: 'selección del sistema', pool: [
      mc('x12a', 'm4',
        'La cuadrilla de HVAC va a trabajar toda la semana a menos de 10 pies de los dos tragaluces del atrio en el techo de Riverside. ¿Qué protección cumple la Subparte M?',
        ['Cinta de precaución alrededor de cada tragaluz a 42 pulgadas',
         'Decirle a la cuadrilla que se quede a 6 pies. Los domos de los tragaluces aguantan a una persona',
         '+Una cubierta o malla asegurada y marcada que aguante por lo menos el doble de la carga, o un barandal alrededor de cada tragaluz',
         'Una línea de advertencia a 2 pies de cada tragaluz'],
        'Los tragaluces son huecos. Protégelos con una cubierta o malla que aguante el doble de la carga, asegurada y marcada, o con un barandal. También se permite PFAS. Los domos no están diseñados para aguantar a un trabajador que cae, y la cinta no es protección.',
        '1926.501(b)(4)(i); 1926.502(i)'),
      mc('x12b', 'm4',
        'Los ayudantes van a colar y dar acabado a lo largo del perímetro terminado de la losa del Nivel 2 durante dos semanas, 14 pies sobre el suelo. ¿Qué opción cumple y está más arriba en la jerarquía?',
        ['Cada trabajador se amarra a la varilla a sus pies',
         '+Un barandal perimetral: riel superior a 42 pulgadas ± 3 que aguante 200 libras, con riel intermedio',
         'Un monitor de seguridad vigilando el borde',
         'Una línea de advertencia a 6 pies del borde'],
        'Un barandal es protección pasiva. Protege a todos sin que nadie se tenga que conectar, y aquí cumple. La varilla no es un anclaje certificado. Solo un monitor no se permite en una losa. Las líneas de advertencia son un sistema para techado.',
        '1926.501(b)(1); 1926.502(b)'),
      mc('x12c', 'm4',
        'El cubo del elevador del Nivel 2 va a estar abierto una semana mientras el contratista de elevadores no está en la obra. Los ayudantes pasan junto a él todo el día. ¿Qué protección cumple la Subparte M?',
        ['Cinta de precaución atravesada en la abertura a 42 pulgadas',
         'Un solo 2x4 a 42 pulgadas sin riel intermedio',
         'Una malla naranja de plástico amarrada con cinchos en la abertura',
         '+Un barandal atravesado en la abertura: riel superior a 42 pulgadas ± 3 que aguante 200 libras, más un riel intermedio'],
        'Un sistema de barandal de verdad (o una cubierta asegurada y marcada que aguante el doble de la carga). La cinta y la malla de plástico no aguantan 200 libras. A un solo 2x4 le falta el riel intermedio.',
        '1926.501(b)(4); 1926.502(b)')
    ] },

    { id: 'x13', area: 'm4', critical: false, scenario: true, tag: 'especificaciones de barandal', pool: [
      mc('x13a', 'm4',
        'Tasha mide el barandal de cable del Nivel 3 a medio claro, sin carga: el cable superior está a 37 pulgadas sobre la losa. ¿Qué decide?',
        ['Está bien. Todo lo que pase de 36 pulgadas cumple',
         'Está bien. Los barandales de cable tienen 6 pulgadas extra de tolerancia',
         '+No cumple. El riel superior debe estar entre 39 y 45 pulgadas, así que hay que tensarlo o subirlo antes de seguir trabajando',
         'No cumple solo si está a menos de 30 pulgadas'],
        'No cumple. El riel superior va a 42 pulgadas ± 3, o sea, de 39 a 45 pulgadas. El cable colgado es una falla común. Ténsalo, agrega postes o súbelo.',
        '1926.502(b)(1)'),
      mc('x13b', 'm4',
        'Una cuadrilla armó un barandal de 2x4 alrededor de la abertura de la escalera del Nivel 2. El riel superior está a 43 pulgadas. No tiene riel intermedio ni hay muro abajo. ¿Qué decide Tasha?',
        ['Cumple, porque la altura del riel superior está bien',
         '+No cumple. Necesita un riel intermedio a media altura, porque no hay muro ni pretil de por lo menos 21 pulgadas',
         'Cumple, porque las aberturas de escalera no necesitan riel intermedio',
         'No cumple, porque el riel superior debe estar exactamente a 42 pulgadas'],
        'Necesita un riel intermedio (o mallas o rejilla) a la mitad entre el riel superior y el piso cuando no hay muro ni pretil de por lo menos 21 pulgadas. 43 pulgadas está dentro de 42 ± 3.',
        '1926.502(b)(2)'),
      mc('x13c', 'm4',
        'Al revisar un barandal perimetral nuevo, Tasha aplica una carga de 200 libras hacia afuera y hacia abajo a medio claro. El riel superior baja a 38 pulgadas sobre la losa. ¿Qué decide?',
        ['Pasa. Aguantó la carga',
         'Pasa. El límite de 39 pulgadas solo aplica cuando el barandal no tiene carga',
         '+No pasa. Con una carga de 200 libras, el borde superior no puede bajar de 39 pulgadas',
         'Pasa, porque 38 pulgadas está dentro de la tolerancia de ± 3'],
        'No pasa. El riel superior tiene que aguantar 200 libras y quedarse a 39 pulgadas o más mientras está cargado. 38 pulgadas está por debajo del mínimo.',
        '1926.502(b)(3); 1926.502(b)(4)')
    ] },

    { id: 'x14', area: 'm4', critical: false, scenario: true, tag: 'cubiertas', pool: [
      multi('x14a', 'm4',
        'Un plomero tapó un hueco de 24 pulgadas en el piso del Nivel 2 con un pedazo de triplay. Selecciona todo lo que necesita la cubierta para cumplir.',
        ['+Aguantar por lo menos el doble del peso de los trabajadores, el equipo y los materiales que puedan estar encima',
         '+Estar asegurada para que no se mueva con una patada o con el viento',
         '+Estar marcada HOLE o COVER (HUECO o CUBIERTA), o con código de color',
         'Estar pintada del mismo color que la losa para que no llame la atención',
         'Estar aprobada por una persona calificada'],
        'El doble de la carga, asegurada para que no se mueva, y marcada o con código de color. Una cubierta que se pierde con el piso es justo lo contrario de lo que quieres, y no hace falta que una persona calificada la apruebe.',
        '1926.502(i)(2)-(4)'),
      multi('x14b', 'm4',
        'Una cubierta sobre un registro de servicios en el área de carga va a tener plataformas de tijera y camiones de entrega pasando encima. Selecciona todo lo que debe cumplir esta cubierta.',
        ['+Aguantar por lo menos el doble de la carga máxima por eje del vehículo más grande que vaya a pasar',
         '+Estar asegurada para que no se mueva',
         '+Estar marcada HOLE o COVER (HUECO o CUBIERTA), o con código de color',
         'Aguantar por lo menos el doble del peso de un trabajador',
         'Quitarse cada noche para que los camiones vean el registro'],
        'Las cubiertas en caminos y pasillos de vehículos deben aguantar el doble de la carga máxima por eje. Toda cubierta además va asegurada y marcada. El doble de un trabajador es la carga equivocada para un paso de camiones.',
        '1926.502(i)(1); 1926.502(i)(3)-(4)'),
      multi('x14c', 'm4',
        'En su recorrido del Nivel 3, Tasha revisa las cubiertas de huecos. Selecciona cada condición que significa que hay que arreglar o cambiar la cubierta antes de seguir trabajando.',
        ['+No tiene marca HOLE o COVER ni código de color',
         '+Se resbala con una patada; no tiene tacos ni sujetadores',
         '+El triplay está rajado y se está despegando, así que su capacidad de carga es dudosa',
         'Está marcada COVER y sujeta con tacos',
         'Está pintada de naranja de alta visibilidad y marcada HOLE'],
        'Las cubiertas sin marcar, sin asegurar o dañadas no cumplen. Una cubierta marcada y sujeta con tacos está haciendo su trabajo.',
        '1926.502(i)(2)-(4)')
    ] },

    { id: 'x15', area: 'm4', critical: false, scenario: true, tag: 'jerarquía', pool: [
      mc('x15a', 'm4',
        'La cuadrilla de Ray tiene que fijar un soporte de acero para un letrero en el borde de la losa del Nivel 2. ¿Qué opción está más arriba en la jerarquía de protección contra caídas?',
        ['+Fijar el soporte al panel en el suelo y subirlo a su lugar, para que nadie trabaje en el borde',
         'Trabajar detrás de un barandal en el borde',
         'Usar una eslinga de restricción para que los trabajadores no lleguen al borde',
         'Usar PFAS con una SRL por encima de la cabeza'],
        'Gana la eliminación. Si el trabajo se puede hacer en el suelo, nadie queda expuesto. Después viene la protección pasiva (barandal), luego la restricción, luego la detención de caídas, y al final los controles administrativos.',
        'ANSI/ASSP Z359.2 (hierarchy of fall protection); ANSI/ASSP A10.32'),
      mc('x15b', 'm4',
        'Los techadores necesitan trabajar dos días cerca del pretil este de 24 pulgadas. ¿Qué opción está más arriba en la jerarquía?',
        ['Un monitor de seguridad vigilando a la cuadrilla',
         '+Agregar un sistema de barandal sobre el pretil para que el borde quede protegido a 42 pulgadas',
         'Eslingas de restricción de desplazamiento para cada techador',
         'PFAS con SRL en un anclaje del techo'],
        'La protección pasiva (el barandal) protege a todos sin depender de que cada uno se conecte bien. Está arriba de la restricción y de la detención. Un monitor es un control administrativo y queda hasta abajo.',
        'ANSI/ASSP Z359.2; 1926.502(b)'),
      mc('x15c', 'm4',
        'Tasha puede proteger a Dee en el borde del techo de dos maneras, las dos certificadas y bien instaladas: una restricción que mantiene a Dee a 3 pies del borde, o una SRL que la detendría después de caer por el borde. ¿Cuál está más arriba, y por qué?',
        ['La SRL, porque deja que Dee llegue al borde',
         '+La restricción, porque evita la caída en vez de detener una que ya está pasando',
         'Están al mismo nivel porque las dos usan arnés',
         'La SRL, porque la detención de caídas siempre gana a la restricción'],
        'La restricción. Evita que Dee llegue al borde, así que no hay caída, ni fuerzas de detención, ni rescate. La detención de caídas es el respaldo cuando no puedes evitar la caída.',
        'ANSI/ASSP Z359.2; ANSI/ASSP Z359.6')
    ] },

    { id: 'x16', area: 'm4', critical: false, scenario: true, tag: 'líneas de advertencia', pool: [
      mc('x16a', 'm4',
        'Los techadores pusieron la línea de advertencia de Riverside a 4 pies del borde del techo, sin equipo mecánico en uso. ¿Qué decide Tasha?',
        ['Está bien. Las líneas de advertencia pueden ir a 3 pies del borde',
         'Está bien, siempre que tenga banderines',
         '+Moverla. Una línea de advertencia debe estar por lo menos a 6 pies del borde',
         'Moverla a por lo menos 15 pies'],
        'Por lo menos a 6 pies del borde. Con equipo mecánico, la línea va a 6 pies en paralelo a la dirección en que se mueve el equipo y a 10 pies en perpendicular.',
        '1926.502(f)(1)'),
      mc('x16b', 'm4',
        'La cuerda de la línea de advertencia cuelga hasta 28 pulgadas sobre el techo entre postes. ¿Qué decide Tasha?',
        ['Está bien. Lo que cuelga no cuenta',
         '+Arreglarla. La cuerda tiene que quedar entre 34 y 39 pulgadas de alto, contando lo que cuelga',
         'Está bien, siempre que tenga banderines cada 6 pies',
         'Arreglarla. La cuerda tiene que ir exactamente a 42 pulgadas'],
        'El punto más bajo, contando lo que cuelga, no puede quedar a menos de 34 pulgadas, y el más alto no puede pasar de 39 pulgadas. Tensa la cuerda o agrega postes.',
        '1926.502(f)(2)(iii)'),
      mc('x16c', 'm4',
        'Un techador necesita salir de la línea de advertencia para instalar tapajuntas de borde en el techo de Riverside, que mide 96 pies de ancho. ¿Qué tiene que cumplirse?',
        ['Cualquiera puede salir de la línea para una tarea rápida',
         'No se necesita protección. La línea ya le advirtió',
         '+Solo salen de la línea los que hacen trabajo de techado, y mientras están ahí necesitan barandal, red, PFAS o un monitor de seguridad',
         'Puede conectar una eslinga de 6 pies a un poste de la línea de advertencia'],
        'Entre la línea y el borde solo se hace trabajo de techado, y esos techadores necesitan protección ahí. Los postes de la línea de advertencia no son anclajes.',
        '1926.502(f)(3); 1926.501(b)(10)')
    ] },

    { id: 'x17', area: 'm4', critical: false, scenario: false, tag: 'plan de protección contra caídas', pool: [
      mc('x17a', 'm4',
        '¿Cuándo puede un plan escrito de protección contra caídas reemplazar la protección convencional?',
        ['Siempre que los barandales retrasen el trabajo',
         'Para cualquier tarea de menos de dos horas',
         '+Solo para trabajo en borde de avance, montaje de concreto precolado o construcción residencial, cuando la protección convencional no es factible o crea un peligro mayor',
         'Para techado en techos de más de 50 pies de ancho'],
        'Solo esos tres tipos de trabajo, y solo cuando el empleador puede demostrar que la protección convencional no es factible o crea un peligro mayor. No es una herramienta para el programa de obra.',
        '1926.502(k); 1926.501(b)(2), (b)(12), (b)(13)'),
      mc('x17b', 'm4',
        '¿Quién debe preparar un plan escrito de protección contra caídas según 1926.502(k)?',
        ['La persona competente en la obra',
         'El superintendente',
         '+Una persona calificada, y el plan debe ser específico para la obra',
         'Cualquier capataz con credencial OSHA 30'],
        'Lo prepara una persona calificada para esa obra. La persona competente supervisa que se lleve a cabo.',
        '1926.502(k)(1); 1926.502(k)(4)'),
      mc('x17c', 'm4',
        '¿Qué afirmación sobre un plan de protección contra caídas según 1926.502(k) es verdadera?',
        ['Se puede copiar de otra obra si el trabajo es parecido',
         'Permite que cualquier tarea se salte la protección convencional',
         'Una vez escrito, no hay que actualizarlo durante la obra',
         '+Debe ser específico para la obra, preparado por una persona calificada, guardado en la obra y aplicado bajo la supervisión de una persona competente'],
        'Específico para la obra, escrito por una persona calificada, al día y en la obra, y aplicado bajo una persona competente. Un plan copiado de otra obra no cumple la norma.',
        '1926.502(k)(1)-(4)')
    ] },

    /* =====================================================================
       MODULE 5 — Anchors, connectors and clearance (7 slots, 5 scenario, 2 critical)
       ===================================================================== */
    { id: 'x18', area: 'm5', critical: true, scenario: true, tag: 'resistencia del anclaje', pool: [
      mc('x18a', 'm5',
        'En el Nivel 2, Dee quiere conectar su eslinga a un tubo conduit eléctrico de ¾ de pulgada sujeto a la parte de abajo de la losa del Nivel 3. ¿Tasha lo aprueba como punto de anclaje?',
        ['Lo aprueba. Está sujeto cada 8 pies',
         'Lo aprueba, pero solo para una SRL',
         '+Lo rechaza. No está certificado para 5,000 libras por trabajador y no lo diseñó una persona calificada con un factor de seguridad de 2',
         'Lo aprueba si Dee usa la eslinga corta'],
        'Lo rechaza. Un punto de anclaje debe aguantar 5,000 libras por cada trabajador conectado, o estar diseñado, instalado y usado bajo una persona calificada con un factor de seguridad de por lo menos dos. El conduit no cumple ninguna de las dos.',
        '1926.502(d)(15)'),
      mc('x18b', 'm5',
        'Dos trabajadores quieren conectarse a una misma abrazadera de viga en una viga W. La abrazadera está certificada para 5,000 libras para una persona. ¿Qué decide Tasha?',
        ['Está bien. 5,000 libras sobra para dos personas',
         '+No para dos. Cada trabajador necesita su propio anclaje de 5,000 libras, a menos que una persona calificada lo diseñe para dos con un factor de seguridad de 2',
         'Está bien, siempre que los dos usen SRL',
         'Está bien, siempre que no se caigan al mismo tiempo'],
        'No para dos. El requisito es 5,000 libras por cada empleado conectado, o un diseño de una persona calificada con un factor de seguridad de por lo menos dos. Dale al segundo trabajador otro anclaje certificado.',
        '1926.502(d)(15)'),
      mc('x18c', 'm5',
        'Tasha tiene que escoger el punto de anclaje para el PFAS de Dee en el Nivel 4. ¿Cuál es aceptable tal como está instalado?',
        ['El cable superior del barandal perimetral',
         'Un tubo de desagüe del techo en el borde de la losa',
         'Una varilla de ½ pulgada que sale de la losa',
         '+Una abrazadera de viga en una viga de acero W14, certificada para 5,000 libras e instalada según las instrucciones del fabricante'],
        'La abrazadera de viga certificada. Los barandales no se pueden usar como anclaje, y los tubos y la varilla no están certificados ni diseñados para la carga de una detención de caída.',
        '1926.502(d)(15); 1926.502(d)(23)')
    ] },

    { id: 'x19', area: 'm5', critical: true, scenario: true, tag: 'distancia libre de caída', pool: [
      num('x19a', 'm5',
        'Dee conecta una eslinga con amortiguador de 6 pies a un anclaje empotrado a sus pies (altura del anclaje 0 pies) en el borde de la losa del Nivel 3. Distancia de desaceleración 3.5 pies, estiramiento del arnés 1 pie, anillo D a 5 pies sobre sus pies, margen de seguridad 2 pies. ' + CLEAR + ' ¿Cuántos pies de espacio libre necesita debajo de la losa?',
        17.5, 0.25, 'pies',
        '17.5 pies: 6 + 3.5 + 1 + 5 − 0 + 2. La losa de abajo está a solo 14 pies, así que Dee se pega contra ella. Su caída libre también sería de 11 pies, muy por encima del límite de 6 pies. Corrígelo con un anclaje por encima de la cabeza o una SRL por encima de la cabeza.',
        '1926.502(d)(16)(iii)-(iv)'),
      num('x19b', 'm5',
        'Dee cambia su eslinga con amortiguador de 6 pies a una abrazadera de viga en el acero, 7 pies arriba de la losa del Nivel 3 (altura del anclaje 7 pies). Distancia de desaceleración 3.5 pies, estiramiento del arnés 1 pie, anillo D a 5 pies sobre sus pies, margen de seguridad 2 pies. ' + CLEAR + ' ¿Cuántos pies de espacio libre necesita debajo de la losa?',
        10.5, 0.25, 'pies',
        '10.5 pies: 6 + 3.5 + 1 + 5 − 7 + 2. Con 14 pies hasta la losa de abajo, libra con 3.5 pies de sobra. La caída libre baja a 4 pies. Subir el anclaje es la forma más rápida de resolver la distancia libre.',
        '1926.502(d)(16)(iii)-(iv)'),
      num('x19c', 'm5',
        'Ray amarra una eslinga con amortiguador de 6 pies a un anclaje certificado en una columna, a la altura de su anillo D, 5 pies sobre la losa. Distancia de desaceleración 3.5 pies, estiramiento del arnés 1 pie, anillo D a 5 pies sobre sus pies, margen de seguridad 2 pies. ' + CLEAR + ' ¿Cuántos pies de espacio libre necesita debajo de la losa?',
        12.5, 0.25, 'pies',
        '12.5 pies: 6 + 3.5 + 1 + 5 − 5 + 2. Con 14 pies disponibles, libra por 1.5 pies. Si baja ese anclaje a sus pies, necesitaría 17.5 pies.',
        '1926.502(d)(16)(iii)-(iv)')
    ] },

    { id: 'x20', area: 'm5', critical: false, scenario: false, tag: 'desempeño del PFAS', pool: [
      mc('x20a', 'm5',
        'Un sistema personal de detención de caídas debe instalarse de modo que el trabajador no tenga una caída libre de más de ¿cuánto?',
        ['2 pies',
         '+6 pies, y sin tocar ningún nivel inferior',
         '8 pies, si la eslinga tiene amortiguador',
         'Cualquier distancia, si el anclaje aguanta 5,000 libras'],
        '6 pies, y nunca tanto como para tocar un nivel inferior. Las dos condiciones aplican al mismo tiempo.',
        '1926.502(d)(16)(iii)'),
      mc('x20b', 'm5',
        '¿Cuál es la distancia de desaceleración máxima que puede permitir un sistema personal de detención de caídas?',
        ['2 pies', '+3.5 pies', '4.5 pies', '6 pies'],
        '3.5 pies. Por eso la fórmula de distancia libre usa 3.5 pies de desaceleración.',
        '1926.502(d)(16)(iv)'),
      mc('x20c', 'm5',
        'Con arnés de cuerpo completo, ¿cuál es la fuerza de detención máxima que un sistema personal de detención de caídas puede poner sobre el trabajador?',
        ['900 libras', '+1,800 libras', '3,600 libras', '5,000 libras'],
        '1,800 libras con arnés de cuerpo completo. 5,000 libras es la resistencia del anclaje y de los conectores, y 3,600 libras es la prueba de carga de los ganchos de seguridad y los anillos D.',
        '1926.502(d)(16)(ii)')
    ] },

