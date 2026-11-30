/* ==========================================================================
   Final exam — Silica Competent Person. 15 slots × 3 interchangeable questions (45 items).
   Blueprint (docs/silica-cp/BUILD-SPEC.md §5): m1 3 · m2 5 · m3 4 · m4 3 = 15
   Critical slots (3): s04 Table 1 engineering control · s09 housekeeping (dry sweeping / compressed air) ·
   s13 a sub refuses controls under schedule pressure.
   Scenario slots flagged scenario: true. Option shorthand: a leading "+" marks a correct option.
   Facts: 29 CFR 1926.1153 as recorded in the course spec §7.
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
    if (options.every(function (o) { return /^(\d|APF|None|Ninguno)/.test(o.text); })) return options;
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
  function seq(id, module, stem, items, explain, cite) {
    return { id: id, type: 'sequence', module: module, stem: stem, items: items, explain: explain, cite: cite };
  }
  function hot(id, module, scene, stem, correct, explain, cite) {
    return { id: id, type: 'hotspot', module: module, scene: scene, stem: stem, correct: correct, explain: explain, cite: cite };
  }

  var slots = [

    /* =====================================================================
       MODULE 1 — The dust you can't see (3 slots)
       ===================================================================== */
    { id: 's01', area: 'm1', critical: false, scenario: true, tag: 'el polvo que no se ve', pool: [
      mc('s01a', 'm1',
        'El taladro sacanúcleos (core rig) de Sal trabaja en húmedo en el Nivel 1. El aire se ve limpio y Dee dice: "Si no hay polvo, no hay problema." ¿Qué le dices?',
        ['Tiene razón: si el aire se ve limpio, la exposición está por debajo del nivel de acción',
         '+Las partículas que dañan los pulmones son tan pequeñas que no se ven, así que el aire limpio no prueba nada; lo que cuenta son los controles y el plan',
         'El aire limpio solo importa al aire libre; adentro siempre necesitas respirador',
         'El polvo visible es lo peligroso; cuando se asienta, el riesgo se acaba'],
        'La sílice respirable es demasiado fina para verla. La nube que ves es lo pesado, que cae rápido; lo fino se queda flotando. La exposición se juzga por los controles que hay y por datos, no a simple vista.',
        '1926.1153(b) (respirable crystalline silica)'),
      mc('s01b', 'm1',
        'Ray esmerila una guarnición en seco, la nube visible se asienta en un minuto y dice: "¿Ves? Ya se fue." ¿Cuál es el problema?',
        ['Ninguno; el polvo asentado no se puede respirar',
         'El único peligro es el polvo asentado, así que solo tiene que barrerlo',
         '+Las partículas finas respirables siguen en el aire mucho después de que cae la nube visible, y son las que llegan hasta el fondo de los pulmones',
         'El problema es solo el ruido de la esmeriladora en seco'],
        'Las partículas grandes caen. Las respirables no se ven y se quedan en el aire donde la gente las respira. Por eso los controles atrapan el polvo en la herramienta, antes de que se escape.',
        '1926.1153(b); 1926.1153(c)(1) Table 1'),
      mc('s01c', 'm1',
        'En la reunión de arranque, Dee pregunta qué puede hacer de verdad respirar polvo de sílice. ¿Qué respuesta es correcta?',
        ['Te irrita la garganta un día y luego se te quita',
         'Solo les importa a los que hacen chorro de arena y a los mineros',
         '+Puede causar silicosis, cáncer de pulmón, EPOC y enfermedad renal, y aumenta el riesgo de tuberculosis (TB)',
         'Causa ronchas en la piel, que se evitan con guantes'],
        'Silicosis, cáncer de pulmón, EPOC y enfermedad renal, más riesgo de TB. La silicosis no tiene cura. Por eso lo controlamos en la herramienta todos los días, no solo en los trabajos grandes.',
        '1926.1153(i)(1); OSHA silica health effects')
    ] },

    { id: 's02', area: 'm1', critical: false, scenario: false, tag: 'PEL / nivel de acción / alcance', pool: [
      mc('s02a', 'm1',
        '¿Cuáles son el límite de exposición permisible (PEL) y el nivel de acción de OSHA para la sílice cristalina respirable en construcción?',
        ['PEL de 100 µg/m³, nivel de acción de 50 µg/m³, TWA de 8 horas',
         '+PEL de 50 µg/m³, nivel de acción de 25 µg/m³, ambos como promedios ponderados en el tiempo de 8 horas',
         'PEL de 25 µg/m³, nivel de acción de 10 µg/m³, promedio de 15 minutos',
         'PEL de 50 µg/m³ como tope que nunca se puede pasar, sin nivel de acción'],
        'PEL de 50 y nivel de acción de 25, en microgramos por metro cúbico, promediados en 8 horas. La exposición se mide como si el trabajador no trajera respirador.',
        '1926.1153(b); 1926.1153(d)(1)'),
      mc('s02b', 'm1',
        '¿Cuándo NO aplica la 1926.1153 a una tarea de construcción?',
        ['Cuando la tarea dura menos de 15 minutos',
         'Cuando el trabajo se hace al aire libre',
         '+Cuando la exposición del empleado se va a mantener por debajo de 25 µg/m³ como TWA de 8 horas en cualquier condición previsible',
         'Cuando los trabajadores usan mascarillas contra polvo'],
        'La única forma de quedar fuera de la norma es una exposición que se mantenga por debajo del nivel de acción, 25 µg/m³, en cualquier condición previsible. Que sea corta, al aire libre o con mascarilla no basta por sí solo.',
        '1926.1153(a)'),
      mc('s02c', 'm1',
        'Jordan dice que una muestra salió en 30 µg/m³ para un turno de 8 horas. ¿Dónde queda eso?',
        ['Por debajo del nivel de acción',
         '+En el nivel de acción (25) o arriba, pero en el PEL (50) o abajo',
         'Por encima del PEL',
         'No se puede comparar, porque los límites son valores de 15 minutos'],
        '30 está arriba del nivel de acción de 25 µg/m³ y abajo del PEL de 50 µg/m³. Los dos son TWA de 8 horas. Con monitoreo programado, ese resultado obliga a repetir el monitoreo dentro de seis meses.',
        '1926.1153(b); 1926.1153(d)(2)(iii)')
    ] },

    { id: 's03', area: 'm1', critical: false, scenario: true, tag: 'persona competente', pool: [
      mc('s03a', 'm1',
        'Jordan nombra a Tasha persona competente en sílice para Riverside. ¿Qué describe ese trabajo según la norma?',
        ['Tomar muestras de aire una vez al año y archivar los resultados',
         '+Hacer inspecciones frecuentes y regulares de la obra, los materiales y el equipo para aplicar el plan escrito de control de exposición, con autoridad para tomar medidas correctivas inmediatas',
         'Escribir el programa de protección respiratoria y hacer las pruebas de ajuste',
         'Aprobar los resultados de la vigilancia médica de cada trabajador'],
        'El trabajo de la persona competente es hacer realidad el plan escrito en la obra: inspecciones frecuentes y regulares de la obra, los materiales y el equipo, y autoridad para corregir lo que está mal de inmediato.',
        '1926.1153(b); 1926.1153(g)(4)'),
      mc('s03b', 'm1',
        '¿Qué dos cosas hacen que alguien sea persona competente según la norma de sílice?',
        ['Un título universitario y una tarjeta OSHA 30',
         '+Poder identificar los peligros de sílice existentes y previsibles, y tener autorización para tomar medidas correctivas inmediatas para eliminarlos o reducirlos',
         'Diez años en el oficio y una prueba de ajuste del respirador',
         'Ser el de más antigüedad en la obra y firmar el reporte diario'],
        'Capacidad más autoridad. Sabes detectar los peligros de sílice existentes y previsibles, y tu empleador te dio el poder de corregirlos de inmediato. La antigüedad sola no basta.',
        '1926.1153(b) (competent person)'),
      mc('s03c', 'm1',
        'El martes Tasha ve que la cuadrilla de Wes se prepara para esmerilar la losa sin colector de polvo. Marco dice: "Haz el reporte y mándaselo a Jordan." Como persona competente, ¿qué hace ella?',
        ['Le manda el reporte a Jordan y deja que sigan esmerilando',
         'Espera a la junta semanal de seguridad',
         '+Lo corrige ya: no se esmerila hasta que estén los controles de la Tabla 1, y luego les dice a Marco y a Jordan lo que hizo',
         'Les da a la cuadrilla mascarillas contra polvo de la camioneta y los deja empezar'],
        'La persona competente tiene autoridad para tomar medidas correctivas inmediatas. Inmediatas quiere decir antes de que vuele el polvo, no en la siguiente junta. Primero corriges, luego reportas.',
        '1926.1153(b); 1926.1153(g)(4)')
    ] },

    /* =====================================================================
       MODULE 2 — Table 1 (5 slots)
       ===================================================================== */
    { id: 's04', area: 'm2', critical: true, scenario: true, tag: 'control de ingeniería de la Tabla 1', pool: [
      mc('s04a', 'm2',
        'Sal está haciendo perforaciones para penetraciones MEP en la losa del Nivel 2 con un taladro sacanúcleos montado en base (core drill). ¿Qué control exige la Tabla 1?',
        ['Una cubierta (shroud) y un colector de polvo con filtro del 99 %',
         '+Un sistema integrado de agua que suministre agua a la superficie de corte',
         'Una aspiradora HEPA usada después de sacar cada núcleo',
         'Ningún control, porque perforar núcleos hace lodo, no polvo'],
        'Sierras o taladros sacanúcleos montados en base: agua integrada a la superficie de corte. Si se hace completa y correctamente, no se requiere respirador sin importar la duración del turno.',
        '1926.1153(c)(1) Table 1 (vi)'),
      mc('s04b', 'm2',
        'La cuadrilla de albañiles está haciendo rejuntado (tuckpointing) en las juntas de mortero de la clínica de al lado con esmeriladoras manuales. ¿Qué exige la Tabla 1 en la esmeriladora?',
        ['Agua integrada que alimente el disco',
         'Una cubierta (shroud) y cualquier aspiradora común (shop vac) a la que le quede la manguera',
         '+Una cubierta (shroud) con colector de polvo que dé al menos 25 cfm por pulgada de diámetro del disco, un filtro con eficiencia del 99 % o más, y un preseparador ciclónico o mecanismo de limpieza del filtro',
         'Solo un respirador; el rejuntado no tiene control de ingeniería'],
        'Esmeriladoras de rejuntado: cubierta y colector de polvo, 25 cfm o más por pulgada de disco, filtro del 99 %, ciclón o limpieza del filtro. Además APF 10 hasta 4 horas y APF 25 más de 4.',
        '1926.1153(c)(1) Table 1 (xi)'),
      mc('s04c', 'm2',
        'Ray está haciendo hoyos para anclas en la losa con un rotomartillo. ¿Qué exige la Tabla 1?',
        ['Agua a la broca, y respirador si pasa de 4 horas',
         '+Una cubierta (shroud o cowling) con colector de polvo (flujo de aire del fabricante, filtro del 99 %, mecanismo de limpieza del filtro) y una aspiradora con filtro HEPA para limpiar los hoyos',
         'Nada, porque los hoyos para anclas son pequeños',
         'Aire comprimido para sopletear cada hoyo y luego mojar el piso'],
        'Taladros manuales, incluidos los rotomartillos: cubierta con colector de polvo que cumpla con el flujo de aire, el filtro del 99 % y la limpieza del filtro, y una aspiradora HEPA para limpiar los hoyos. Nunca los sopletees con aire.',
        '1926.1153(c)(1) Table 1 (vii)')
    ] },

    { id: 's05', area: 'm2', critical: false, scenario: true, tag: 'respirador de la Tabla 1', pool: [
      mc('s05a', 'm2',
        'Sal corta juntas de control en la losa con una sierra de empuje (walk-behind saw) dentro del Nivel 1, con agua continua a la hoja, durante 3 horas. ¿Qué respirador exige la Tabla 1?',
        ['Ninguno',
         '+APF 10',
         'APF 25',
         'Ninguno las primeras 4 horas, luego APF 10'],
        'Sierras de empuje usadas adentro o en un área cerrada: APF 10 sin importar la duración del turno, aunque el agua funcione bien. Al aire libre, ninguno.',
        '1926.1153(c)(1) Table 1 (iv)'),
      mc('s05b', 'm2',
        'Un ayudante usa una sierra eléctrica portátil (handheld power saw) con agua al aire libre para cortar guarnición durante 5 horas. ¿Qué respirador exige la Tabla 1?',
        ['Ninguno',
         '+APF 10',
         'APF 25',
         'APF 10 solo si hace viento'],
        'Sierras eléctricas portátiles al aire libre: ninguno hasta 4 horas, APF 10 más de 4. Adentro o en área cerrada es APF 10 sin importar la duración.',
        '1926.1153(c)(1) Table 1 (ii)'),
      mc('s05c', 'm2',
        'La cuadrilla de rejuntado de la clínica va a esmerilar mortero unas 6 horas hoy, con cubierta y colector de polvo que cumplen. ¿Qué respirador exige la Tabla 1?',
        ['Ninguno',
         'APF 10',
         '+APF 25',
         'APF 10 las primeras 4 horas, ninguno después'],
        'El rejuntado es el único renglón de la Tabla 1 que sube a APF 25: APF 10 hasta 4 horas y APF 25 más de 4 horas, aun con cubierta y colector.',
        '1926.1153(c)(1) Table 1 (xi)')
    ] },

    { id: 's06', area: 'm2', critical: false, scenario: true, tag: 'regla de las cuatro horas', pool: [
      mc('s06a', 'm2',
        'Dee usa una sierra portátil con agua adentro durante 2 horas y luego trabaja con martillo neumático (rompedor) con agua al aire libre durante 3 horas. ¿Cómo escoges su respirador para cada tarea?',
        ['Usas la columna de ≤4 hr para cada tarea, porque ninguna tarea por sí sola pasa de 4 horas',
         '+Sus tareas de la Tabla 1 suman más de 4 horas, así que usas la columna de >4 hr para cada tarea',
         'Solo cuenta la tarea más larga',
         'Sacas el promedio de los APF de las dos tareas'],
        'Cuando el tiempo total en tareas de la Tabla 1 en un turno pasa de cuatro horas, la columna de >4 hr aplica a todas las tareas. Para el martillo neumático al aire libre eso quiere decir APF 10 en vez de ninguno.',
        '1926.1153(c)(3)'),
      mc('s06b', 'm2',
        'Ray esmerila al aire libre con cubierta y aspiradora durante 2 horas, y luego usa el martillo neumático al aire libre con agua en el punto de impacto durante 1.5 horas. El tiempo total en la Tabla 1 es 3.5 horas. ¿Qué columna aplica?',
        ['+La columna de ≤4 hr para cada tarea, porque el total combinado es de 4 horas o menos',
         'La columna de >4 hr para cada tarea, para ir a la segura',
         'La columna de >4 hr solo para el martillo neumático',
         'Ninguna, porque las tareas son al aire libre'],
        'Si el total de todas las tareas de la Tabla 1 en el turno es de cuatro horas o menos, usas la columna de ≤4 hr para cada una. Martillo neumático al aire libre hasta 4 horas: no se requiere respirador.',
        '1926.1153(c)(3); Table 1 (x), (xii)'),
      mc('s06c', 'm2',
        'Un ayudante va a usar el martillo neumático con agua al aire libre durante 3 horas y luego una sierra portátil con agua al aire libre durante 2 horas. Cada renglón por sí solo dice "ninguno" para ≤4 horas. ¿Qué respirador aplica?',
        ['Ninguno, porque cada tarea dura menos de 4 horas',
         '+APF 10 para las dos tareas, porque el tiempo combinado en la Tabla 1 pasa de 4 horas',
         'APF 25 para las dos tareas',
         'APF 10 solo para la sierra'],
        'Cinco horas de tareas de la Tabla 1 en un turno ponen todas las tareas en la columna de >4 hr. Los dos renglones pasan a APF 10 al aire libre por más de 4 horas.',
        '1926.1153(c)(3); Table 1 (ii), (x)')
    ] },

    { id: 's07', area: 'm2', critical: false, scenario: true, tag: 'especificaciones de aspiradora y agua', pool: [
      multi('s07a', 'm2',
        'La cuadrilla de Wes llega a esmerilar puntos altos de la losa adentro con esmeriladoras manuales de 5 pulgadas y cubiertas. ¿Qué especificaciones del colector de polvo tienes que ver para cumplir con la Tabla 1? Selecciona todas las que apliquen.',
        ['+Al menos 25 cfm de flujo de aire por pulgada de diámetro del disco (125 cfm para un disco de 5 pulgadas)',
         '+Un filtro con eficiencia del 99 % o más',
         '+Un preseparador ciclónico o un mecanismo de limpieza del filtro',
         'Una aspiradora común (shop vac) de bolsa sirve si es nueva',
         'Cualquier aspiradora, con tal de que la manguera le quede a la cubierta'],
        'Esmeriladoras manuales: 25 cfm por pulgada de disco, filtro del 99 % y ciclón o limpieza del filtro. Un disco de 5 pulgadas necesita 125 cfm. Una aspiradora común casi siempre falla en las tres.',
        '1926.1153(c)(1) Table 1 (xii)'),
      mc('s07b', 'm2',
        'La sierra de empuje de Sal tiene el agua corriendo, pero todavía se ve polvo saliendo de la hoja. ¿Qué dice la norma sobre el agua?',
        ['Cualquier flujo de agua cuenta, así que cumple',
         '+El agua debe fluir lo suficiente para reducir al mínimo el polvo visible, así que hay que arreglar el flujo antes de que siga cortando',
         'El agua es opcional si trae respirador',
         'El polvo visible no importa mientras la manguera esté conectada'],
        'Los métodos húmedos quieren decir suficiente agua para reducir al mínimo el polvo visible. Si ves polvo saliendo de la hoja, el agua todavía no está haciendo su trabajo.',
        '1926.1153(c)(2)(ii)'),
      mc('s07c', 'm2',
        'La cubierta del rotomartillo de Ray está conectada a una aspiradora. ¿Qué aspiradora cumple con la Tabla 1 para taladros manuales?',
        ['Cualquier aspiradora con fuerza suficiente para levantar el polvo',
         '+Una que dé el flujo de aire recomendado por el fabricante de la herramienta o más, con filtro de eficiencia del 99 % o más y mecanismo de limpieza del filtro',
         'Una con capacidad de 25 cfm en total',
         'Una aspiradora de bolsa que se vacíe cada hora'],
        'Para taladros: el flujo de aire del fabricante o más, filtro del 99 % y mecanismo de limpieza del filtro. Y una aspiradora HEPA para limpiar los hoyos.',
        '1926.1153(c)(1) Table 1 (vii)')
    ] },

    { id: 's08', area: 'm2', critical: false, scenario: true, tag: 'fuera de la tabla', pool: [
      mc('s08a', 'm2',
        'La cuadrilla de Wes esmerila con cubiertas conectadas a una aspiradora común de bolsa sin filtro certificado. ¿Qué resulta de eso?',
        ['Nada cambia mientras usen respiradores',
         '+La Tabla 1 no está aplicada completa y correctamente, así que el empleador debe mantener la exposición en el PEL o abajo y evaluarla, o arreglar el equipo para cumplir con la Tabla 1',
         'Automáticamente están violando el PEL',
         'Pueden seguir trabajando si terminan en menos de 4 horas'],
        'La Tabla 1 solo te protege si se hace completa y correctamente. Si falta una pieza, te vas por la ruta alternativa: mantener la exposición en 50 µg/m³ o abajo y evaluarla. Casi siempre lo más rápido es conseguir la aspiradora correcta.',
        '1926.1153(c)(1); 1926.1153(d)'),
      mc('s08b', 'm2',
        'Un empleador escoge la evaluación de la exposición en vez de la Tabla 1 para una tarea. Después de terminar la evaluación, ¿en cuánto tiempo hay que avisar por escrito los resultados a los empleados afectados?',
        ['Dentro de 30 días',
         '+Dentro de 5 días hábiles, de forma individual o publicándolos en un lugar accesible',
         'Solo si los resultados pasan del PEL',
         'En la siguiente revisión anual del plan'],
        'Cinco días hábiles después de terminar la evaluación, de forma individual por escrito o publicados donde los empleados los puedan ver. Si pasa del PEL, el aviso también describe la acción correctiva.',
        '1926.1153(d)(2)(vi)'),
      mc('s08c', 'm2',
        'Se está usando la opción de monitoreo programado. Un resultado sale por encima del PEL. ¿Cuándo debe el empleador repetir el monitoreo?',
        ['Dentro de 6 meses',
         '+Dentro de 3 meses',
         'Dentro de 1 año',
         'No hay que repetirlo; solo se agregan respiradores'],
        'Por encima del PEL: repetir dentro de 3 meses. En el nivel de acción o arriba, pero en el PEL o abajo: dentro de 6 meses. Y hay que arreglar los controles.',
        '1926.1153(d)(2)(iii)')
    ] },

    /* =====================================================================
       MODULE 3 — The written plan and the daily walk (4 slots)
       ===================================================================== */
    { id: 's09', area: 'm3', critical: true, scenario: true, tag: 'limpieza', pool: [
      mc('s09a', 'm3',
        'Al final del turno, Dee agarra una escoba para barrer en seco el polvo de esmerilado en el Nivel 1. Hay una aspiradora HEPA en el piso. ¿Qué haces?',
        ['La dejas barrer pero primero abres la puerta de carga',
         '+Paras el barrido en seco y le pides que use la aspiradora HEPA o que barra en húmedo',
         'La dejas barrer si se pone una mascarilla contra polvo',
         'Le pides que lo junte en un montón y lo deje para la mañana'],
        'No se barre en seco donde aumente la exposición a sílice, a menos que barrer en húmedo, aspirar con HEPA o métodos similares no sean factibles. La aspiradora HEPA está ahí mismo, así que sí es factible.',
        '1926.1153(f)(1)'),
      mc('s09b', 'm3',
        'Un cortador empieza a sopletear el polvo de su pantalón y de la mesa de la sierra con una boquilla de aire comprimido. No hay ventilación de captura instalada y hay una aspiradora HEPA en la obra. ¿Qué decides?',
        ['Está bien, mientras no apunte hacia la gente',
         'Está bien, si baja la presión a menos de 30 psi',
         '+Lo paras: el aire comprimido solo se puede usar con un sistema de ventilación que capture la nube de polvo, o cuando no hay otra alternativa factible; que use la aspiradora HEPA',
         'Está bien para la ropa, pero no para las superficies'],
        'El aire comprimido para limpiar ropa o superficies no se permite, a menos que un sistema de ventilación capture la nube o que no haya alternativa factible. La aspiradora HEPA es la alternativa.',
        '1926.1153(f)(2)'),
      mc('s09c', 'm3',
        'El ayudante del subcontratista de pisos está cepillando en seco el polvo de la losa para juntarlo, sin agua ni aspiradora a la mano. En tu caja de herramientas hay para barrer en húmedo y una aspiradora HEPA. ¿Cuál es la regla?',
        ['Cepillar en seco está bien si se hace después del turno',
         'Cepillar en seco está bien si el área está al aire libre',
         '+No se permite barrer ni cepillar en seco donde pueda aumentar la exposición a sílice, a menos que barrer en húmedo, aspirar con HEPA u otros métodos de baja exposición no sean factibles; hay que cambiar de método',
         'Cepillar en seco está bien si todos usan respirador'],
        'Barrer y cepillar en seco no se permite cuando hay una alternativa factible. Mójalo o aspíralo con HEPA, y sigue adelante.',
        '1926.1153(f)(1)')
    ] },

    { id: 's10', area: 'm3', critical: false, scenario: true, tag: 'contenido del plan de control', pool: [
      multi('s10a', 'm3',
        '¿Qué debe describir el plan escrito de control de exposición? Selecciona todas las que apliquen.',
        ['+Las tareas que implican exposición a sílice cristalina respirable',
         '+Los controles de ingeniería, las prácticas de trabajo y la protección respiratoria que se usan en cada tarea',
         '+Las medidas de limpieza que se usan para limitar la exposición',
         '+Los procedimientos para restringir el acceso a las áreas de trabajo cuando sea necesario, incluida la exposición generada por otros empleadores',
         'Los nombres del médico de cada trabajador'],
        'Cuatro partes obligatorias: tareas; controles, prácticas de trabajo y respiradores por tarea; limpieza; y restricción de acceso, incluido el polvo de otros empleadores. Los datos médicos son confidenciales y no van en el plan.',
        '1926.1153(g)(1)(i)–(iv)'),
      mc('s10b', 'm3',
        'El borrador del plan de Riverside enumera todas las tareas, los controles y respiradores de cada una, y los métodos de limpieza. ¿Qué elemento obligatorio todavía falta?',
        ['El presupuesto anual de seguridad',
         '+Los procedimientos para restringir el acceso a las áreas de trabajo cuando sea necesario, incluida la exposición generada por otros empleadores, como el rejuntado junto a la clínica abierta',
         'Una lista de los números de serie de las herramientas',
         'La firma del superintendente'],
        'El plan debe describir cómo restringes el acceso para reducir el número de personas expuestas y su exposición, incluido el polvo de otros empleadores y de trabajadores independientes.',
        '1926.1153(g)(1)(iv)'),
      mc('s10c', 'm3',
        'El plan dice: "Esmerilado: usar esmeriladora. Limpieza: como decida la cuadrilla." ¿Qué elementos obligatorios no cumple?',
        ['Ninguno; el plan solo tiene que enumerar las tareas',
         '+Los controles, las prácticas de trabajo y los respiradores de la tarea, y las medidas de limpieza',
         'Solo los registros de entrenamiento',
         'Solo el calendario de monitoreo del aire'],
        'Para cada tarea, el plan debe describir los controles de ingeniería, las prácticas de trabajo y la protección respiratoria, y debe describir las medidas de limpieza. "Como decida la cuadrilla" es como termina pasando el barrido en seco.',
        '1926.1153(g)(1)(ii)–(iii)')
    ] },

    { id: 's11', area: 'm3', critical: false, scenario: true, tag: 'recorrido con puntos clave', pool: [
      hot('s11a', 'm3', 'level1',
        'Losa del Nivel 1, 9:20 a. m. Selecciona cada herramienta a la que le faltan los controles de la Tabla 1 o cuyos controles no funcionan.',
        ['dry-cut-saw', 'water-off', 'vac-wrong-filter'],
        'La sierra portátil cortando en seco, la sierra de empuje con el agua desconectada y la esmeriladora conectada a una aspiradora común sin el filtro correcto. El taladro sacanúcleos con agua y la esmeriladora con cubierta conectada al extractor certificado, con el operador usando respirador, están bien.',
        '1926.1153(c)(1) Table 1 (ii), (iv), (xii)'),
      hot('s11b', 'm3', 'level1',
        'Losa del Nivel 1, 9:20 a. m. Selecciona cada práctica de limpieza que rompe las reglas de limpieza.',
        ['dry-sweep', 'compressed-air'],
        'Dee barriendo en seco y el trabajador sopleteando el polvo con aire comprimido. Con una aspiradora HEPA y agua en la obra, los dos tienen alternativas factibles.',
        '1926.1153(f)(1); 1926.1153(f)(2)'),
      hot('s11c', 'm3', 'level1',
        'Losa del Nivel 1, 9:20 a. m. Selecciona cada lugar donde la forma en que está organizada el área pone a la gente en polvo que no debería respirar.',
        ['bystander-downwind', 'no-exhaust'],
        'El trabajador de otro oficio parado donde le llega el polvo del esmerilado, y la neblina que se acumula adentro sin extracción. Restringe el acceso y saca el aire del espacio.',
        '1926.1153(g)(1)(iv); 1926.1153(c)(2)(i)')
    ] },

    { id: 's12', area: 'm3', critical: false, scenario: false, tag: 'revisión y disponibilidad del plan', pool: [
      mc('s12a', 'm3',
        '¿Cada cuánto debe el empleador revisar y evaluar la eficacia del plan escrito de control de exposición?',
        ['Cada 3 años',
         '+Por lo menos una vez al año, y actualizarlo cuando sea necesario',
         'Solo cuando OSHA inspecciona',
         'Solo cuando entra un nuevo superintendente'],
        'Por lo menos una vez al año, y actualizarlo cada vez que haga falta. Si las tareas o las herramientas cambian a media obra, no esperes al aniversario.',
        '1926.1153(g)(2)'),
      mc('s12b', 'm3',
        'Un ayudante cubierto por el plan pide ver una copia del plan escrito de control de exposición. ¿Cuál es la regla?',
        ['Solo los supervisores lo pueden ver',
         'Tiene que mandar una solicitud por escrito a la oficina central y esperar 30 días',
         '+Debe estar fácilmente disponible para revisarlo y copiarlo, cuando lo pidan, para cada empleado cubierto, sus representantes designados, y OSHA/NIOSH',
         'Lo puede ver solo después de terminar el entrenamiento'],
        'El plan debe estar fácilmente disponible, cuando lo pidan, para los empleados cubiertos, sus representantes designados, y OSHA y NIOSH. Ten una copia donde la gente la pueda conseguir.',
        '1926.1153(g)(3)'),
      mc('s12c', 'm3',
        '¿Qué dice la norma que debe hacer el empleador respecto a la persona competente?',
        ['Contratar a un higienista industrial certificado como persona competente',
         '+Designar a una persona competente que haga inspecciones frecuentes y regulares de la obra, los materiales y el equipo para aplicar el plan escrito de control de exposición',
         'Rotar el papel de persona competente entre todos los capataces cada semana',
         'Nombrar a la persona competente solo cuando se hace monitoreo del aire'],
        'El empleador debe designar a una persona competente, y su trabajo es hacer inspecciones frecuentes y regulares de la obra, los materiales y el equipo para poner el plan en práctica.',
        '1926.1153(g)(4)')
    ] },

    /* =====================================================================
       MODULE 4 — Leading the crew (3 slots)
       ===================================================================== */
    { id: 's13', area: 'm4', critical: true, scenario: true, tag: 'el subcontratista rechaza los controles', pool: [
      mc('s13a', 'm4',
        'Wes te dice: "El agua me arruina las lecturas de humedad y ya no tengo días. Hoy esmerilamos en seco." Marco quiere el piso terminado. ¿Qué haces?',
        ['Lo dejas pasar solo por hoy y haces el reporte para Jordan',
         'Les das mascarillas contra polvo a la cuadrilla de Wes y pones a Dee a barrer detrás de ellos',
         '+No se esmerila en seco. Le ofreces la ruta de la Tabla 1 que no usa agua (cubierta y colector de polvo de 25 cfm por pulgada, filtro del 99 %, ciclón o limpieza del filtro, APF 10 adentro por más de 4 horas), restringes el acceso e involucras a Marco y a Jordan',
         'Le dices a Wes que esmerile de noche cuando tu cuadrilla no esté y que él se encargue'],
        'El agua no es la única opción de la Tabla 1 para esmeriladoras: la ruta de cubierta y colector mantiene seca su losa. No cedas en el esmerilado en seco, dale la forma de cumplir y sacar su día, mantén a la demás gente fuera del polvo, e involucra a Marco y a Jordan.',
        '1926.1153(c)(1) Table 1 (xii); 1926.1153(g)(1)(iv); 1926.1153(g)(4)'),
      mc('s13b', 'm4',
        'El subcontratista de rejuntado empieza a esmerilar mortero en la clínica abierta sin cubierta, y dice que la aspiradora los atrasa y que el dueño lo quiere terminado esta semana. ¿Qué haces?',
        ['Nada; son otro empleador, así que su polvo no es asunto tuyo',
         '+Paras el esmerilado hasta que estén puestos la cubierta y el colector de polvo, mantienes a nuestra cuadrilla y el pasillo de la clínica fuera del área, y les avisas a Marco y a Jordan',
         'Los dejas terminar este muro y que lo arreglen en el siguiente',
         'Cierras las ventanas de la clínica y los dejas seguir'],
        'Nuestro plan tiene que cubrir la restricción de acceso, incluido el polvo que generan otros empleadores, y tú tienes autoridad para tomar medidas correctivas inmediatas. Páralo, protege a la gente y escálalo como se debe.',
        '1926.1153(c)(1) Table 1 (xi); 1926.1153(g)(1)(iv)'),
      mc('s13c', 'm4',
        'El ayudante de Sal desconecta el agua de la sierra de empuje adentro porque "el lodo es un desastre y vamos atrasados." ¿Qué decides?',
        ['Lo dejas cortar en seco si usa un N95',
         'Lo dejas terminar el tramo y reconectar el agua después de la comida',
         '+Paras el corte, haces que reconecten el agua a la hoja, mantienes el APF 10 para el trabajo con sierra de empuje adentro, y manejan el lodo de otra forma',
         'Sacas a todos los demás y lo dejas seguir cortando'],
        'Las sierras de empuje adentro necesitan agua a la hoja y APF 10. Cortar en seco te saca de la Tabla 1. Primero arregla el agua, luego encárgate del lodo con aspiradora o jalador (squeegee).',
        '1926.1153(c)(1) Table 1 (iv)')
    ] },

    { id: 's14', area: 'm4', critical: false, scenario: true, tag: 'vigilancia médica', pool: [
      seq('s14a', 'm4',
        'A Dee le van a exigir usar respirador 40 días este año y nunca ha tenido un examen médico de sílice. Pon en orden los pasos de su vigilancia médica.',
        ['A Dee la asignan a una tarea que requiere respirador 30 días o más al año',
         'Examen inicial dentro de 30 días de esa asignación: historial, examen físico, radiografía de tórax, espirometría, prueba de TB latente',
         'El PLHCP le da a Dee un informe médico por escrito y le da al empleador una opinión escrita limitada, cada uno dentro de 30 días',
         'Examen periódico por lo menos cada tres años, o antes si el PLHCP lo recomienda'],
        'La asignación lo activa, el examen inicial es dentro de 30 días, el informe escrito y la opinión siguen dentro de 30 días, y luego exámenes periódicos por lo menos cada tres años.',
        '1926.1153(h)(1)–(h)(6)'),
      mc('s14b', 'm4',
        '¿A qué trabajador se le debe ofrecer vigilancia médica por sílice?',
        ['A cualquiera que trabaje en una obra donde se corte sílice',
         '+A cualquiera a quien la norma le vaya a exigir usar respirador 30 días o más al año',
         'Solo a los trabajadores cuyas muestras de aire pasen del PEL',
         'Solo a los trabajadores con síntomas como tos'],
        'Lo que lo activa es que la norma de sílice te exija usar respirador 30 días o más al año. Se ofrece sin costo, a una hora y en un lugar razonables.',
        '1926.1153(h)(1)'),
      mc('s14c', 'm4',
        'Ray tuvo un examen de sílice hace 18 meses en otra obra y ahora lo asignan a trabajo con respirador 60 días al año. El empleador recibe la opinión escrita del PLHCP. ¿Qué puede contener sin autorización escrita de Ray?',
        ['Todos los resultados de su radiografía de tórax y su diagnóstico',
         '+La fecha del examen, que cumplió con los requisitos de la norma, y cualquier limitación recomendada para el uso del respirador',
         'Su historial de fumador',
         'Nada en absoluto'],
        'La copia del empleador es limitada: fecha, que el examen cumplió con la norma, y limitaciones en el uso del respirador. Cualquier otra cosa necesita autorización escrita de Ray. Su examen anterior, de hace menos de 3 años, puede contar como examen inicial si cumplió con los requisitos de examen de la norma.',
        '1926.1153(h)(2); 1926.1153(h)(6)')
    ] },

    { id: 's15', area: 'm4', critical: false, scenario: true, tag: 'entrenamiento, comunicación de peligros, registros', pool: [
      multi('s15a', 'm4',
        'Un ayudante nuevo se une a la cuadrilla de esmerilado de Wes. Según las reglas de entrenamiento de sílice, ¿qué debe poder demostrar que entiende? Selecciona todas las que apliquen.',
        ['+Los peligros para la salud de la exposición a sílice',
         '+Las tareas específicas en esta obra que lo podrían exponer, y los controles, prácticas de trabajo y respiradores que usa el empleador',
         '+Quién es la persona competente designada',
         '+El propósito y una descripción del programa de vigilancia médica',
         'La tabla de multas de OSHA'],
        'Los peligros para la salud, las tareas, las medidas de protección, el contenido de la norma, quién es la persona competente, y la vigilancia médica. Las multas no están en la lista.',
        '1926.1153(i)(2)(i)(A)–(F)'),
      mc('s15b', 'm4',
        'La sílice tiene que estar en el programa de comunicación de peligros. ¿Qué efectos en la salud debe cubrir ese programa como mínimo?',
        ['Solo los efectos en los pulmones',
         '+Cáncer, efectos en los pulmones, efectos en el sistema inmunitario y efectos en los riñones',
         'Irritación de la piel y los ojos',
         'Pérdida auditiva y vibración'],
        'La comunicación de peligros para la sílice debe cubrir por lo menos cáncer, efectos en los pulmones, en el sistema inmunitario y en los riñones, con acceso a etiquetas y hojas de datos de seguridad (SDS).',
        '1926.1153(i)(1)'),
      mc('s15c', 'm4',
        'Jordan pregunta a dónde van los registros de monitoreo del aire y de vigilancia médica. ¿Qué dice la norma?',
        ['Guardarlos un año en la oficina de la obra',
         'Dárselos a cada trabajador y no guardar copias',
         '+Guardarlos y tenerlos disponibles conforme a 29 CFR 1910.1020 (acceso a registros de exposición y médicos)',
         'Mandárselos a OSHA después de cada obra'],
        'Los registros de monitoreo del aire, datos objetivos y vigilancia médica se guardan y se tienen disponibles conforme a 1910.1020.',
        '1926.1153(j); 1910.1020')
    ] }
  ];

  C.setExam({
    title: 'Evaluación final',
    minutes: 10,
    rules: { pass: 0.8, attempts: 3, criticalRequired: true, count: 15 },
    blueprint: { count: 15, critical: 3, pool: 3, areas: { m1: 3, m2: 5, m3: 4, m4: 3 } },
    intro: [
      '15 preguntas tomadas al azar de los bancos, casi todas escenarios del proyecto Riverside. Tómate tu tiempo; no hay reloj.',
      'Para aprobar necesitas 80% (12 de 15) y todas las preguntas críticas correctas. Las 3 preguntas críticas cubren relacionar una tarea con sus controles de la Tabla 1, la limpieza (nada de barrer en seco ni aire comprimido cuando hay una mejor forma), y no ceder cuando un subcontratista rechaza los controles por presión del calendario.',
      'Tienes 3 intentos. Si no apruebas, el curso vuelve a abrir los módulos relacionados con lo que fallaste. Repásalos antes de tu siguiente intento.'
    ],
    certificate: C.meta ? C.meta.certificate : '',
    slots: slots
  });
})(COURSE);
