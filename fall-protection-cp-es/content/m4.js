/* ==========================================================================
   Module 4 — Picking the right system (45 min)
   Voice: Tasha, first person. Decide first, then the standard behind it.
   ========================================================================== */
COURSE.addModule({
  id: "m4", num: 4, title: "Escoger el sistema correcto", minutes: 45,
  build: "Storyline",
  tagline: "La mejor protección contra caídas es la que nadie tiene que acordarse de usar.",
  hero: "img_m4_hero",
  objectives: [
    "Aplicar la jerarquía: eliminar, proteger (pasivo), restringir, detener, administrativo.",
    "Escoger un sistema que cumpla para una tarea y explicar por qué: barandales, cubiertas, redes de seguridad, sistema personal de detención de caídas, restricción de desplazamiento, posicionamiento, líneas de advertencia, monitoreo de seguridad y zonas de acceso controlado.",
    "Decir las especificaciones clave: riel superior del barandal a 42 pulg. ± 3 pulg. con una carga de 200 lb, cubiertas que aguantan el doble de la carga y están aseguradas y marcadas, redes de seguridad a no más de 30 pies.",
    "Explicar cuándo se permite un plan escrito de protección contra caídas y quién lo tiene que preparar."
  ],
  citations: ["1926.502(b)", "1926.502(c)", "1926.502(e)", "1926.502(f)", "1926.502(g)", "1926.502(h)", "1926.502(i)", "1926.502(j)", "1926.502(k)", "1926.501(b)(10)", "ANSI/ASSP A10.32", "ANSI/ASSP Z359.2 hierarchy"],
  jobAids: [{ title: "Guía para escoger el sistema", file: "jobaids/system-selection-guide.html", pdf: "jobaids/pdf/system-selection-guide.pdf",
              desc: "La jerarquía como diagrama de decisión, más los números para barandales, cubiertas, redes, líneas de advertencia y monitores." }],

  lessons: [
    /* ------------------------------------------------------------------ */
    { id: "m4-l1", title: "Decide primero: ¿barandal o amarrarse?", minutes: 9, blocks: [
      { type: "hero", kicker: "Módulo 4 · Escoger el sistema correcto", title: "¿Barandal o amarrarse?",
        text: "Marco tiene una petición sobre el borde este. Decide tú antes de que yo explique nada.",
        media: "img_m4_hero",
        narration: "Módulo cuatro. Marco tiene una petición sobre el borde este. Decide tú antes de que yo explique nada.",
        sb: { visual: "Foto: perímetro del edificio con barandal, muro cortina en instalación.", search: "construction perimeter guardrail building edge" } },

      { type: "scenario", id: "m4-sc-eastedge", title: "El borde este",
        intro: "El jueves la cuadrilla del muro cortina empieza en el lado este, niveles 2 al 4, por unas tres semanas. El cable perimetral les estorba.",
        start: "ask",
        nodes: {
          ask: { speaker: "marco", text: "El muro cortina arranca el jueves. ¿Podemos quitar el cable del lado este y nada más amarrar a esos muchachos? El barandal les estorba y no podemos perder otro día.",
            choices: [
              { text: "El barandal se queda. Quitan un tramo a la vez, se amarran mientras está abierto y lo vuelven a poner antes de moverse.", next: "push", tone: "good", fb: "La protección pasiva sigue puesta para todos los demás en el piso." },
              { text: "Quítalo. Toda la cuadrilla del muro cortina usa PFAS amarrado a la viga de arriba.", next: "end_pfas", tone: "ok", fb: "Cumple para los que están amarrados. ¿Y todos los demás?" },
              { text: "Quítalo y pon un monitor de seguridad en el borde.", next: "end_monitor", tone: "bad", fb: "El monitoreo solo no es opción en el borde de una losa." }
            ] },
          push: { speaker: "marco", text: "Eso los va a atrasar. ¿Quitar y volver a poner un tramo cada vez?",
            choices: [
              { text: "Como diez minutos por tramo. Una caída en este borde para toda la obra una semana, o más.", next: "end_good", tone: "good", fb: "Le contestaste con su número: el calendario." },
              { text: "Está bien. Quítalo, pero diles que tengan cuidado.", next: "end_pfas", tone: "bad", fb: "Tenías la decisión correcta y la regalaste." }
            ] },
          end_good: { end: true, outcome: "good", title: "El barandal se queda",
            text: "La cuadrilla se queja un día y luego le agarra la onda. Dos semanas después Dee está colgando tablaroca a diez pies de ese borde, se echa para atrás con una hoja y nunca se entera de que estaba protegida. De eso se trata.",
            cite: "1926.501(b)(1); 1926.502(b)" },
          end_pfas: { end: true, outcome: "ok", title: "Cumple para algunos, expuestos casi todos",
            text: "La cuadrilla del muro cortina se amarra. Pero los de tablaroca, el electricista y Dee también caminan cerca de ese borde, y ninguno está amarrado. Cambiaste un sistema que protege a todos por uno que solo protege a quien se acuerda de usarlo.",
            cite: "1926.501(b)(1)" },
          end_monitor: { end: true, outcome: "bad", title: "No es una opción legal",
            text: "Un monitor de seguridad solo se permite por sí solo en trabajos de techado en techos de poca pendiente de 50 pies de ancho o menos, o dentro de un plan escrito de protección contra caídas para borde de avance, prefabricados de concreto o construcción residencial. Un borde de muro cortina en una losa no es ninguno de esos.",
            cite: "1926.501(b)(10); 1926.502(h); 1926.502(k)" }
        },
        narration: "El jueves la cuadrilla del muro cortina empieza en el lado este. El cable les estorba. Marco quiere quitarlo y amarrarlos. Tú decides.",
        sb: { visual: "Marco y Tasha en la losa del nivel 3, borde este, barandal de cable detrás de ellos.", search: "construction superintendent radio; construction perimeter cable",
              build: "Ramificación en Storyline: una diapositiva por nodo, 3 opciones en 'ask', 2 en 'push'. Variable Path (texto). Las diapositivas finales muestran el color del banner según tone. El botón Repetir regresa a 'ask'." } },

      { type: "pyramid", title: "La jerarquía: baja solo cuando no haya de otra",
        levels: [
          { title: "Eliminar", body: "Haz el trabajo desde el suelo o desde una plataforma elevadora. Ármalo a nivel de piso y súbelo con la grúa. Sin borde, no hay caída." },
          { title: "Proteger (pasivo)", body: "Barandales, cubiertas, redes. Protegen a todos, todo el tiempo, sin que nadie tenga que hacer nada." },
          { title: "Restringir", body: "Restricción de desplazamiento: una eslinga tan corta que no alcanzas el borde. No te puedes caer si no puedes llegar." },
          { title: "Detener", body: "El PFAS detiene una caída que ya está pasando. Necesita un anclaje certificado, la distancia libre correcta, inspección y un plan de rescate." },
          { title: "Administrativo", body: "Líneas de advertencia, monitores, zonas de acceso controlado, capacitación. Dependen de que la gente ponga atención." }
        ],
        narration: "Esta es la jerarquía. Primero, eliminar. Luego proteger, que es pasivo: barandales, cubiertas, redes. Luego restringir. Luego detener. Luego los controles administrativos, que dependen de que la gente ponga atención. Baja en la lista solo cuando no haya de otra.",
        sb: { visual: "Pirámide invertida hecha con formas, lo más efectivo arriba, degradado de azul marino acero a naranja.", build: "Proceso de Rise o gráfico con etiquetas; Storyline: 5 capas de formas que aparecen al hacer clic." } },

      { type: "quote", speaker: "dee", mood: "calm",
        text: "¿La verdad? Me desamarro para moverme todo el tiempo. Todos lo hacen. Al barandal no le importa si se me olvida.",
        narration: "¿La verdad? Me desamarro para moverme todo el tiempo. Todos lo hacen. Al barandal no le importa si se me olvida." },

      { type: "callout", variant: "note", title: "Por qué lo pasivo le gana a lo personal",
        body: "Un arnés solo funciona si alguien se lo pone bien, escoge un anclaje de verdad, tiene la distancia libre y se queda amarrado. Un barandal funciona para el aprendiz, para el electricista y para el que llegó tarde y va con prisa.",
        narration: "Un arnés solo funciona si alguien se lo pone bien, escoge un anclaje de verdad, tiene la distancia libre y se queda amarrado. Un barandal funciona para todos." },

      { type: "continue" }
    ]},

    /* ------------------------------------------------------------------ */
    { id: "m4-l2", title: "Seis tareas en Riverside", minutes: 14, blocks: [
      { type: "text", heading: "Seis tareas. Escoge el sistema.",
        body: "Cada una es trabajo real de Riverside esta semana. Escoge lo que tú pondrías. Vas a ver cómo resulta.",
        narration: "Seis tareas, todas trabajo real de Riverside esta semana. Escoge lo que tú pondrías y vas a ver cómo resulta." },

      { type: "scenario", id: "m4-task1", title: "Tarea 1 · El hueco del ducto",
        start: "q",
        nodes: {
          q: { speaker: "tasha", media: "img_hole_cover", text: "Un hueco para ducto de 3 × 2 pies en el nivel 3, justo al lado de la línea de la bomba. Los plomeros no lo van a necesitar en dos semanas. ¿Qué le pones?",
            choices: [
              { text: "Una cubierta de triplay que aguanta el doble de la carga, con tacos para que no se deslice, pintada con la palabra COVER", next: "good", tone: "good", fb: "Pasiva, barata, lista en diez minutos." },
              { text: "Dos conos y una vuelta de cinta de precaución", next: "bad", tone: "bad", fb: "La cinta es un aviso, no una protección." },
              { text: "Decirle a quien trabaje cerca que se amarre", next: "ok", tone: "ok", fb: "Acabas de convertir una solución pasiva en una personal." }
            ] },
          good: { end: true, outcome: "good", title: "Diez minutos, dos semanas de protección", text: "Nadie vuelve a pensar en ese hueco hasta que los plomeros quitan la cubierta y la vuelven a poner. Las buenas cubiertas hacen que los problemas desaparezcan.", cite: "1926.502(i)(2)–(4)" },
          bad: { end: true, outcome: "bad", title: "9:40 a. m.", text: "Un ayudante se echa para atrás jalando manguera y atraviesa la cinta. Se detiene en la varilla con una pierna dentro del hueco. Golpeado, asustado, y el colado se para 30 minutos.", cite: "1926.501(b)(4)(i)" },
          ok: { end: true, outcome: "ok", title: "¿Quién está amarrado a qué?", text: "Dos se amarran a la varilla, que no es un anclaje certificado. Los demás ni se molestan. Una cubierta los habría protegido a todos sin que nadie hiciera nada.", cite: "1926.501(b)(4)(i); 1926.502(d)(15)" }
        },
        narration: "Tarea uno. Un hueco para ducto de tres por dos al lado de la línea de la bomba. ¿Qué le pones?",
        sb: { build: "Ramificación en Storyline, 1 decisión, 3 capas de resultado. Reusar la plantilla para las tareas 1 a 6." } },

      { type: "scenario", id: "m4-task2", title: "Tarea 2 · Membrana en el techo",
        start: "q",
        nodes: {
          q: { speaker: "tasha", media: "img_roof_work", text: "Seis techadores tendiendo TPO en el techo principal. Es de poca pendiente, de 180 por 96 pies. Esta semana van a estar cerca de cada borde en algún momento. ¿Cómo lo armas?",
            choices: [
              { text: "Línea de advertencia a por lo menos 6 pies de los bordes. Quien trabaje entre la línea y el borde usa PFAS o un monitor de seguridad dedicado.", next: "good", tone: "good", fb: "La combinación estándar para techado de poca pendiente." },
              { text: "Un monitor de seguridad vigilando a toda la cuadrilla. No hace falta línea.", next: "bad", tone: "bad", fb: "Revisa el ancho del techo." },
              { text: "Todos con arnés en anclajes temporales de techo, todo el día", next: "ok", tone: "ok", fb: "Cumple si los anclajes están certificados. ¿Es práctico? Fíjate." }
            ] },
          good: { end: true, outcome: "good", title: "El área central está protegida", text: "Casi todo el techo queda dentro de la línea, así que casi todo el trabajo no necesita nada más. El trabajo en el borde lleva PFAS o un monitor cuyo único trabajo es vigilar.", cite: "1926.501(b)(10); 1926.502(f)" },
          bad: { end: true, outcome: "bad", title: "Demasiado ancho para un monitor solo", text: "Un monitor de seguridad por sí solo se permite únicamente en techos de poca pendiente de 50 pies de ancho o menos. Este techo mide 96. Necesitas línea de advertencia más PFAS, redes, barandal o un monitor para el trabajo en el borde.", cite: "1926.501(b)(10)" },
          ok: { end: true, outcome: "ok", title: "Legal, enredado y abandonado a la hora de comer", text: "Seis líneas de vida arrastrándose sobre las costuras recién hechas. Para el mediodía la mitad de la cuadrilla se desamarró para mover rollos. Una línea de advertencia protege el área central sin que nadie se amarre.", cite: "1926.501(b)(10)" }
        },
        narration: "Tarea dos. Seis techadores en un techo de poca pendiente, de ciento ochenta por noventa y seis pies. ¿Cómo lo armas?" },

      { type: "scenario", id: "m4-task3", title: "Tarea 3 · Amarrando varilla en el muro del núcleo",
        start: "q",
        nodes: {
          q: { speaker: "tasha", media: "img_rebar", text: "Un fierrero está amarrando varilla en el muro del núcleo del elevador, a 12 pies de altura sobre la cara de la parrilla. ¿Qué lo protege?",
            choices: [
              { text: "Un dispositivo de posicionamiento: dos ganchos en la parrilla, puestos para que no pueda caer libre más de 2 pies", next: "good", tone: "good", fb: "El sistema correcto para trabajar en la cara de la varilla." },
              { text: "Una eslinga con amortiguador de 6 pies enganchada a la parrilla a la altura de sus pies", next: "bad", tone: "bad", fb: "Haz la cuenta de esa caída libre." },
              { text: "Nada. Se sube por la parrilla y se agarra.", next: "worse", tone: "bad", fb: "Agarrarse no es un sistema." }
            ] },
          good: { end: true, outcome: "good", title: "Manos libres, no cae lejos", text: "El posicionamiento le deja echarse para atrás y usar las dos manos. La caída libre se limita a 2 pies, anclado a algo que aguanta el doble de la carga de impacto o 3,000 libras.", cite: "1926.501(b)(5); 1926.502(e)" },
          bad: { end: true, outcome: "bad", title: "Llega hasta la losa", text: "Enganchado a la altura de sus pies, caería libre unos 11 pies antes de que la eslinga empiece a trabajar. A 12 pies de altura, llega primero a la losa.", cite: "1926.502(d)(16)(iii)" },
          worse: { end: true, outcome: "bad", title: "Agarrarse no es protección", text: "Las caras de cimbra y de varilla a 6 pies o más necesitan PFAS, redes o dispositivos de posicionamiento. Una mano cansada a las 3 p. m. es como esto sale mal.", cite: "1926.501(b)(5)" }
        },
        narration: "Tarea tres. Un fierrero amarrando varilla a doce pies de altura en la cara del muro del núcleo. ¿Qué lo protege?" },

      { type: "scenario", id: "m4-task4", title: "Tarea 4 · Tapajuntas del tragaluz",
        start: "q",
        nodes: {
          q: { speaker: "tasha", media: "img_skylight", text: "La cuadrilla de tapajuntas necesita quitar la malla del tragaluz este por unas tres horas. ¿Qué pones?",
            choices: [
              { text: "PFAS a un anclaje de techo certificado para los dos que trabajan en el bordillo, y la malla se vuelve a poner en el mismo turno", next: "good", tone: "good", fb: "La protección va donde está la exposición." },
              { text: "Quitar la malla. Ya saben que ahí está.", next: "bad", tone: "bad", fb: "Saber que hay un hueco no evita que te caigas en él." },
              { text: "Poner una hoja de triplay suelta encima cuando tomen descanso", next: "ok", tone: "ok", fb: "Media cubierta." }
            ] },
          good: { end: true, outcome: "good", title: "Tres horas, cero exposición", text: "La cuadrilla está amarrada mientras el hueco está abierto, y la malla se vuelve a poner antes de que alguien más camine por el techo.", cite: "1926.501(b)(4)(i); 1926.502(d)" },
          bad: { end: true, outcome: "bad", title: "Hincados junto a un hueco abierto", text: "Pasan tres horas hincados al borde de una caída de 40 pies al piso del atrio. Basta un paso para atrás para alcanzar una herramienta.", cite: "1926.501(b)(4)(i)" },
          ok: { end: true, outcome: "ok", title: "Ni asegurada ni marcada", text: "El triplay suelto se resbala, alguien se lo lleva y no está marcado. Una cubierta tiene que aguantar el doble de la carga, quedarse en su lugar y decir COVER o HOLE.", cite: "1926.502(i)(3)–(4)" }
        },
        narration: "Tarea cuatro. La cuadrilla de tapajuntas necesita quitar la malla del tragaluz por tres horas." },

      { type: "scenario", id: "m4-task5", title: "Tarea 5 · Ventanas del nivel 2",
        start: "q",
        nodes: {
          q: { speaker: "tasha", media: "img_guardrail", text: "El nivel 2 tiene 22 aberturas de ventana con antepechos de 12 pulgadas. El vidrio llega en tres semanas. Los carpinteros y los electricistas trabajan adentro todo el mes. ¿Qué pones en las aberturas?",
            choices: [
              { text: "Barandal en cada abertura: riel superior a 42 pulg., riel intermedio. Los vidrieros quitan uno a la vez y se amarran mientras está abierto.", next: "good", tone: "good", fb: "Protege todo el piso hasta que esté puesto el vidrio." },
              { text: "Cinta de precaución en cada abertura", next: "bad", tone: "bad", fb: "Otra vez la cinta." },
              { text: "Nada. Los oficios de interiores no trabajan en las ventanas.", next: "bad2", tone: "bad", fb: "Todos pasan junto a las ventanas." }
            ] },
          good: { end: true, outcome: "good", title: "Se puede trabajar seguro en el piso", text: "Veintidós barandales cuestan un día de carpintero. Todos los oficios en ese piso quedan protegidos un mes.", cite: "1926.501(b)(14); 1926.502(b)" },
          bad: { end: true, outcome: "bad", title: "La cinta no aguanta a un hombre", text: "Un electricista jalando cable se echa para atrás contra la cinta y cede. Las aberturas en la pared con antepecho de menos de 39 pulgadas necesitan barandal, redes o PFAS.", cite: "1926.501(b)(14)" },
          bad2: { end: true, outcome: "bad", title: "Siempre alguien va a la ventana", text: "A asomarse, a pasar material para afuera, a cortar un poste. Un antepecho de menos de 39 pulgadas sobre una caída de 14 pies es un borde para tropezarse.", cite: "1926.501(b)(14)" }
        },
        narration: "Tarea cinco. Veintidós aberturas de ventana con antepechos de doce pulgadas. ¿Qué les pones?" },

      { type: "scenario", id: "m4-task6", title: "Tarea 6 · El marco del tragaluz del atrio",
        start: "q",
        nodes: {
          q: { speaker: "tasha", media: "img_aerial_lift", text: "Hay que atornillar el marco del tragaluz del atrio, a 40 pies sobre la losa del vestíbulo. Lo puedes alcanzar desde el borde del techo o desde abajo. ¿Cuál es tu plan?",
            choices: [
              { text: "Trabajarlo desde abajo con una plataforma de brazo articulado. Los operadores usan arnés con eslingas de restricción según el manual de la plataforma.", next: "good", tone: "good", fb: "Eliminas por completo la exposición al borde." },
              { text: "Asomarse desde el borde del techo, amarrado al barandal del atrio", next: "bad", tone: "bad", fb: "Los barandales no son anclajes." },
              { text: "Colgar una red de seguridad debajo del marco y trabajar desde el techo", next: "ok", tone: "ok", fb: "Pasivo y legal. Revisa la distancia." }
            ] },
          good: { end: true, outcome: "good", title: "Sin borde, no hay caída", text: "Nadie trabaja en el borde del techo. Eso es lo más alto de la jerarquía: eliminar la exposición. La plataforma trae sus propias reglas, y el operador las sigue.", cite: "ANSI/ASSP Z359.2 hierarchy; A10.32" },
          bad: { end: true, outcome: "bad", title: "El barandal se va con él", text: "Los barandales están hechos para 200 libras de empuje, no para la fuerza de un trabajador que cae. Nunca ancles un PFAS a un barandal.", cite: "1926.502(d)(23)" },
          ok: { end: true, outcome: "ok", title: "Funciona, si está bastante cerca", text: "Una red es pasiva y protege a todos los que están arriba de ella, siempre que se cuelgue lo más cerca posible debajo del trabajo y nunca a más de 30 pies abajo. Aquí la plataforma era más sencilla.", cite: "1926.502(c)(1)" }
        },
        narration: "Tarea seis. El marco del tragaluz del atrio, a cuarenta pies sobre el vestíbulo. ¿Cuál es tu plan?" },

      { type: "callout", variant: "tip", title: "El patrón",
        body: "Repasa tus seis decisiones. Cada buena respuesta quitó el borde o protegió a todos los que estaban cerca sin que tuvieran que hacer nada. El PFAS solo apareció donde el trabajo mismo tenía que estar en un borde abierto.",
        narration: "Repasa tus seis decisiones. Cada buena respuesta quitó el borde o protegió a todos los que estaban cerca sin que tuvieran que hacer nada." },

      { type: "continue" }
    ]},

    /* ------------------------------------------------------------------ */
    { id: "m4-l3", title: "Ray quiere un monitor de seguridad", minutes: 8, blocks: [
      { type: "scenario", id: "m4-sc-monitor", title: "La historia de las cien veces: el atajo de Ray",
        intro: "Losa del nivel 3, martes. Doce paquetes de lámina de piso que bajar antes de la comida.",
        start: "ask",
        nodes: {
          ask: { speaker: "ray", text: "Quitemos el cable del lado este. La grúa pone los paquetes derechito en el borde, mucho más rápido. Yo me paro ahí y vigilo a los muchachos. Monitor de seguridad. Eso es legal.",
            choices: [
              { text: "En una losa no. El monitoreo solo es para techado de poca pendiente en techos de 50 pies de ancho o menos, o dentro de un plan escrito. Esto no es ninguno.", next: "ray2", tone: "good", fb: "Bien con la regla. Ahora resuélvele su problema." },
              { text: "Está bien, pero no puedes hacer nada más mientras vigilas.", next: "end_bad", tone: "bad", fb: "Sigue sin ser legal aquí, y Ray no se va a quedar nada más mirando." },
              { text: "Pregúntale a Marco. Es su calendario.", next: "end_passed", tone: "ok", fb: "La decisión es tuya. Eso significa ser la persona competente." }
            ] },
          ray2: { speaker: "ray", text: "Entonces vamos lentos. Doce paquetes, Tasha.",
            choices: [
              { text: "Descarga con tramo removible: se quita un tramo, los dos del borde con SRL a la viga de arriba, y el cable se vuelve a poner después de cada izada.", next: "end_good", tone: "good", fb: "Mantiene la velocidad y protege el borde." },
              { text: "Entonces no se descarga por ese lado. Usen el montacargas norte.", next: "end_ok", tone: "ok", fb: "Seguro, pero no le resolviste su problema." }
            ] },
          end_good: { end: true, outcome: "good", title: "Más rápido de lo que Ray esperaba",
            text: "Instalar las SRL toma quince minutos. La grúa baja los doce paquetes antes de las 11:30. Ray no da las gracias, pero el jueves usa el mismo arreglo sin que nadie se lo pida.",
            cite: "1926.501(b)(1); 1926.502(d)" },
          end_ok: { end: true, outcome: "ok", title: "Seguro, lento y desautorizado",
            text: "Hoy nadie queda expuesto. Pero el montacargas norte agrega dos horas y Marco te desautoriza para el jueves. Cuando digas que no, trae también un sí.",
            cite: "1926.501(b)(1)" },
          end_bad: { end: true, outcome: "bad", title: "Vigilando, y amarrando carga, y dando señales",
            text: "A los diez minutos, Ray le está dando señales a la grúa, desenganchando eslingas de izaje y no vigila a nadie. Un monitor no puede tener otras tareas, y en una losa ni siquiera es opción.",
            cite: "1926.502(h)(1)(iv); 1926.501(b)(10)" },
          end_passed: { end: true, outcome: "ok", title: "Marco dice: 'Lo que diga Ray'",
            text: "Le pasaste tu autoridad a alguien que no la pidió. Ray quita el cable y se para en el borde mirando la grúa, no a la cuadrilla. La persona competente es la que decide.",
            cite: "1926.32(f)" }
        },
        narration: "Losa del nivel 3, martes. Doce paquetes que bajar antes de la comida. Ray quiere quitar el cable y hacer de monitor de seguridad.",
        sb: { visual: "Ray, de brazos cruzados, en el borde este del nivel 3; grúa al fondo.", build: "Ramificación en Storyline, 2 niveles. Registrar la variable RayTrust (número) para la referencia en M8." } },

      { type: "cards", title: "Mito o verdad de campo: monitores de seguridad", mode: "myth",
        cards: [
          { front: "Cualquier persona competente puede ser monitor de seguridad en cualquier lugar.", back: "El monitoreo se permite en techado de poca pendiente (solo, únicamente si el techo mide 50 pies de ancho o menos) y dentro de un plan escrito de protección contra caídas. En ningún otro lado.", verdict: "myth", cite: "1926.501(b)(10); 1926.502(k)" },
          { front: "El monitor tiene que estar en la misma superficie, a la vista y lo bastante cerca para hablar.", back: "Y sin otras tareas que lo distraigan. Un solo trabajo: vigilar.", verdict: "truth", cite: "1926.502(h)(1)" },
          { front: "Se puede usar equipo mecánico en un área con monitor.", back: "En techos de poca pendiente no: no se puede usar ni guardar equipo mecánico donde un monitor de seguridad es la única protección.", verdict: "myth", cite: "1926.502(h)(3)" }
        ],
        narration: "Mito o verdad de campo sobre los monitores de seguridad. Voltea cada tarjeta." },

      { type: "text", heading: "El plan escrito de protección contra caídas",
        body: ["Un plan escrito es la excepción, no un atajo. Es solo para trabajo en borde de avance, montaje de prefabricados de concreto y construcción residencial, y solo cuando puedes demostrar que la protección convencional no es factible o crea un peligro mayor.",
               "Una persona calificada lo escribe para esta obra. Una persona competente lo pone en práctica."],
        narration: "Un plan escrito de protección contra caídas es la excepción, no un atajo. Solo para borde de avance, prefabricados y residencial, y solo cuando la protección convencional no es factible o es más peligrosa. Una persona calificada lo escribe para esta obra. Una persona competente lo pone en práctica." },

      { type: "accordion", title: "Lo que el plan tiene que tener",
        items: [
          { title: "Escrito por una persona calificada, para esta obra", body: "No un formato genérico de la compañía. Específico para Riverside, al día, y cualquier cambio aprobado por una persona calificada." },
          { title: "Guardado en la obra", body: "Una copia en el sitio, donde la persona competente se la pueda enseñar a quien la pida." },
          { title: "Por qué no sirve la protección convencional", body: "El plan tiene que documentar por qué los barandales, las redes y el PFAS no son factibles o crean un peligro mayor, y qué se hace en su lugar." },
          { title: "Cada lugar, marcado como zona de acceso controlado", body: "Cada lugar donde no se usa protección convencional lleva una CAZ, con una línea de control y solo trabajadores designados adentro." },
          { title: "Personas con nombre y un monitor", body: "Cada trabajador autorizado a entrar a la CAZ está nombrado. Se usa un monitor de seguridad donde no hay otra medida." },
          { title: "Corregirlo después de cualquier incidente", body: "Si alguien se cae o casi se cae, se investiga y se cambia el plan para que no vuelva a pasar." }
        ],
        cite: "1926.502(k)",
        narration: "Lo que el plan tiene que tener.",
        sb: { build: "Acordeón de Rise, 6 filas." } },

      { type: "mcq", id: "m4-plan-when",
        question: "Ray dice: 'Escríbenos un plan de protección contra caídas para las descargas en la losa y nos saltamos el barandal.' ¿Puedes?",
        options: [
          { text: "No. Los planes son solo para borde de avance, prefabricados y residencial cuando la protección convencional no es factible. Un borde de descarga no es ninguno de esos.", correct: true, fb: "Correcto. Y el barandal claramente es factible: ya está puesto." },
          { text: "Sí, si lo escribe la persona competente", correct: false, fb: "Dos problemas: los planes los escribe una persona calificada, y este trabajo no califica." },
          { text: "Sí, siempre que nombre a un monitor de seguridad", correct: false, fb: "Un monitor no hace legal un plan para este trabajo." }
        ],
        explain: "La 1926.502(k) aplica solo a borde de avance, prefabricados y residencial, y solo cuando los sistemas convencionales no son factibles o son un peligro mayor.",
        cite: "1926.502(k); 1926.501(b)(2)" },

      { type: "continue" }
    ]},

    /* ------------------------------------------------------------------ */
    { id: "m4-l4", title: "Conoce los números", minutes: 9, blocks: [
      { type: "text", heading: "Especificaciones que revisas con cinta, no a ojo",
        body: "Cuando inspeccionas un barandal o una cubierta, estás midiendo. Arrastra cada especificación a la parte del dibujo que le corresponde.",
        narration: "Cuando inspeccionas un barandal o una cubierta, estás midiendo. Arrastra cada especificación a la parte del dibujo que le corresponde." },

      { type: "match", id: "m4-match-specs", title: "Inspección de barandal y cubierta",
        src: "assets/art/m4-guardrail-diagram.svg",
        alt: "Elevación de un barandal de madera con riel superior, riel intermedio, rodapié, postes y flechas de carga, junto a una cubierta de hueco en isométrico con fijaciones en las esquinas, la palabra HOLE pintada y flechas de carga.",
        targets: [
          { id: "t-top", x: 54.5, y: 55 },
          { id: "t-mid", x: 6.5, y: 64.5 },
          { id: "t-toe", x: 30, y: 91.4 },
          { id: "t-load200", x: 14, y: 17 },
          { id: "t-load150", x: 31, y: 41 },
          { id: "t-mark", x: 63.3, y: 21.4 },
          { id: "t-cover2x", x: 83, y: 38.5 },
          { id: "t-secure", x: 58.3, y: 85.7 }
        ],
        tags: [
          { text: "42 pulg. ± 3 pulg.", target: "t-top", fb: "Altura del riel superior: de 39 a 45 pulgadas sobre la superficie de trabajo. 1926.502(b)(1)." },
          { text: "A media altura (≈ 21 pulg.)", target: "t-mid", fb: "Riel intermedio a la mitad entre el riel superior y la superficie. 1926.502(b)(2)(i)." },
          { text: "≥ 3½ pulg. de alto", target: "t-toe", fb: "Rodapiés de por lo menos 3½ pulgadas de alto, con no más de ¼ de pulgada de espacio abajo. 1926.502(j)(3)." },
          { text: "200 lb, hacia afuera o hacia abajo", target: "t-load200", fb: "El riel superior aguanta 200 lb a menos de 2 pulg. del borde de arriba, sin bajar de 39 pulg. 1926.502(b)(3)–(4)." },
          { text: "150 lb", target: "t-load150", fb: "Los rieles intermedios aguantan por lo menos 150 lb. 1926.502(b)(5)." },
          { text: "Marcada HOLE o COVER", target: "t-mark", fb: "Con código de color o marcada con la palabra HOLE o COVER (hueco o cubierta). 1926.502(i)(4)." },
          { text: "2× la carga", target: "t-cover2x", fb: "Aguanta por lo menos el doble del peso de los trabajadores, el equipo y los materiales encima. 1926.502(i)(2)." },
          { text: "Asegurada, no se mueve", target: "t-secure", fb: "Fijada para que el viento, el equipo o la gente no la muevan. 1926.502(i)(3)." }
        ],
        narration: "Arrastra cada especificación a la parte del dibujo que le corresponde.",
        sb: { visual: "assets/art/m4-guardrail-diagram.svg, estilo plano técnico (blueprint).", build: "Arrastrar y soltar en Storyline: 8 elementos (etiquetas redondeadas), 8 zonas de destino (círculos invisibles en los % indicados). Ajustar al centro; un elemento por destino; Enviar; capa de retroalimentación por etiqueta con la cita." } },

      { type: "table", title: "Los números, en un solo lugar",
        headers: ["Sistema", "Qué revisas", "Comprobante"],
        rows: [
          ["Barandal", "Riel superior 42 pulg. ± 3; 200 lb; riel intermedio ~21 pulg., 150 lb; rodapié ≥ 3½ pulg.; nada de fleje como riel; cable de acero con banderas cada 6 pies o menos", "1926.502(b), (j)"],
          ["Cubierta", "2× la carga; asegurada; marcada HOLE o COVER; cubiertas en caminos 2× la carga por eje", "1926.502(i)"],
          ["Red de seguridad", "Lo más cerca posible debajo del trabajo; nunca a más de 30 pies abajo; inspeccionada por lo menos cada semana", "1926.502(c)"],
          ["Línea de advertencia", "A por lo menos 6 pies del borde; cuerda de 34 a 39 pulg. de alto; banderas cada 6 pies o menos", "1926.502(f)"],
          ["Monitor de seguridad", "Persona competente; misma superficie; a la vista y al alcance de la voz; sin otras tareas", "1926.502(h)"],
          ["Posicionamiento", "Caída libre de 2 pies máx.; anclaje 2× la carga de impacto o 3,000 lb", "1926.502(e)"],
          ["PFAS", "Anclaje de 5,000 lb (o factor de seguridad 2 por una persona calificada); caída libre de 6 pies máx.; se detiene en 3½ pies", "1926.502(d)"]
        ],
        note: "El módulo 5 profundiza en anclajes y distancia libre de caída del PFAS.",
        narration: "Aquí están los números en un solo lugar. Vas a encontrar la misma tabla en la guía para escoger el sistema.",
        sb: { build: "Bloque de tabla de Rise (o bloque de texto con tabla)." } },

      { type: "sort", id: "m4-sort-pass", title: "¿Pasa o no pasa?",
        prompt: "Vas caminando por Riverside con una cinta métrica. Toca cada hallazgo y luego toca Pasa o No pasa.",
        buckets: [ { id: "pass", label: "Pasa la especificación" }, { id: "fail", label: "No pasa la especificación" } ],
        items: [
          { text: "Riel superior medido a 44 pulg.", bucket: "pass", fb: "Dentro de 39 a 45. Pasa." },
          { text: "Riel superior medido a 37 pulg.", bucket: "fail", fb: "Abajo de 39 pulg. Súbelo." },
          { text: "Fleje de acero puesto como riel intermedio", bucket: "fail", fb: "El fleje nunca es riel superior ni riel intermedio. 1926.502(b)(9)." },
          { text: "Cubierta de triplay, marcada COVER, atornillada en las esquinas, más grande que el hueco", bucket: "pass", fb: "Marcada, asegurada, más grande que el hueco. Pasa." },
          { text: "Red de seguridad 35 pies debajo del trabajo", bucket: "fail", fb: "Nunca a más de 30 pies abajo. 1926.502(c)(1)." },
          { text: "Línea de advertencia a 4 pies del borde del techo", bucket: "fail", fb: "Por lo menos 6 pies. 1926.502(f)(1)(i)." },
          { text: "Riel superior de cable de acero con banderas cada 5 pies", bucket: "pass", fb: "Con banderas a 6 pies o menos. Pasa." },
          { text: "Rodapié de 2 pulg. de alto", bucket: "fail", fb: "Por lo menos 3½ pulg. 1926.502(j)(3)." }
        ],
        narration: "Vas caminando por Riverside con una cinta métrica. ¿Pasa o no pasa?",
        sb: { build: "Arrastrar y soltar en Storyline a 2 destinos, o actividad de clasificación de Rise." } },

      { type: "image", media: "img_safety_net", size: "inline", caption: "Las redes protegen a todos los que están arriba sin que nadie se amarre. Cuélgalas cerca: nunca a más de 30 pies debajo del trabajo." },

      { type: "continue" }
    ]},

    /* ------------------------------------------------------------------ */
    { id: "m4-l5", title: "Tu decisión, para el lunes", minutes: 5, blocks: [
      { type: "video", media: "vid_m4", caption: "Barandales, cubiertas y cómo escoger la protección.",
        watchFor: "Fíjate en cuántas veces un sistema pasivo habría evitado la caída por completo.",
        narration: "Fíjate en cuántas veces un sistema pasivo habría evitado la caída por completo." },

      { type: "reflect", id: "m4-gut", prompt: "Pregúntate: ¿en qué lugar de tu obra se está amarrando la gente donde un barandal o una cubierta funcionaría mejor? Sé honesto. Esto es privado.",
        placeholder: "p. ej., el borde de la losa del nivel 2 donde quitamos el cable para las entregas…",
        narration: "Pregúntate. ¿En qué lugar de tu obra se está amarrando la gente donde un barandal o una cubierta funcionaría mejor? Esto es privado." },

      { type: "download", title: "Guía para escoger el sistema", file: "jobaids/system-selection-guide.html", pdf: "jobaids/pdf/system-selection-guide.pdf",
        desc: "La jerarquía como diagrama de decisión, las especificaciones de cada sistema y cuándo se permite un plan escrito." },

      { type: "callout", variant: "monday", title: "Para el lunes",
        body: "Encuentra un lugar donde la gente dependa del PFAS o de la cinta. Pregunta: ¿lo podemos eliminar, ponerle barandal o taparlo? Si sí, hazlo esta semana. Si no, anota por qué.",
        narration: "Para el lunes. Encuentra un lugar donde la gente dependa del PFAS o de la cinta. Pregunta: ¿lo podemos eliminar, ponerle barandal o taparlo? Si sí, hazlo esta semana." }
    ]}
  ],

  kc: { title: "Repaso de conocimientos: escoger el sistema correcto", questions: [
    { id: "m4-kc1", question: "Trabajo de muro cortina en un borde que ya tiene barandal de cable perimetral. ¿Qué opción está más arriba en la jerarquía?", options: [
      { text: "Dejar el barandal; quitar un tramo a la vez con la cuadrilla amarrada mientras está abierto", correct: true, fb: "La protección pasiva sigue puesta para todos los demás." },
      { text: "Quitar el barandal y amarrar a la cuadrilla", correct: false, fb: "Cumple para la cuadrilla, pero todos los demás se quedan sin protección." },
      { text: "Quitar el barandal y poner un monitor de seguridad", correct: false, fb: "No se permite en el borde de una losa." }],
      explain: "Eliminar, luego proteger (pasivo), luego restringir, luego detener, luego administrativo.", cite: "ANSI/ASSP Z359.2; 1926.501(b)(1)" },
    { id: "m4-kc2", question: "¿Cuándo se puede usar un sistema de monitoreo de seguridad por sí solo, sin línea de advertencia?", options: [
      { text: "En trabajos de techado en un techo de poca pendiente de 50 pies de ancho o menos", correct: true, fb: "Correcto. Es el único uso por sí solo fuera de un plan escrito." },
      { text: "En cualquier borde de losa, si el monitor es una persona competente", correct: false, fb: "En losas no." },
      { text: "En cualquier techo, si la cuadrilla es chica", correct: false, fb: "Importan el ancho del techo y el tipo de trabajo, no el tamaño de la cuadrilla." }],
      explain: "1926.501(b)(10): en techos de poca pendiente de 50 pies de ancho o menos, se permite un sistema de monitoreo de seguridad por sí solo para trabajos de techado.", cite: "1926.501(b)(10)" },
    { id: "m4-kc3", question: "El riel superior de un barandal debe tener…", options: [
      { text: "42 pulgadas, más o menos 3, y aguantar 200 libras", correct: true, fb: "Correcto: de 39 a 45 pulgadas, 200 lb hacia afuera o hacia abajo." },
      { text: "36 pulgadas y aguantar 150 libras", correct: false, fb: "Las 150 lb son del riel intermedio. El riel superior es 42 ± 3 pulg. y 200 lb." },
      { text: "Cualquier altura, siempre que haya rodapié", correct: false, fb: "La altura está especificada: 42 ± 3 pulg." }],
      explain: "Riel superior a 42 pulg. ± 3 pulg. sobre la superficie de trabajo; aguanta 200 lb a menos de 2 pulg. del borde de arriba.", cite: "1926.502(b)(1), (b)(3)" },
    { id: "m4-kc4", question: "¿Quién escribe un plan de protección contra caídas específico para la obra, y quién lo pone en práctica?", options: [
      { text: "Una persona calificada lo escribe; una persona competente lo supervisa en la obra", correct: true, fb: "Correcto, y solo para borde de avance, prefabricados o residencial." },
      { text: "La persona competente lo escribe y lo pone en práctica", correct: false, fb: "Para escribirlo se necesita una persona calificada." },
      { text: "El superintendente lo escribe; el monitor de seguridad lo maneja", correct: false, fb: "La persona calificada lo escribe; la persona competente lo pone en práctica." }],
      explain: "1926.502(k)(1) y (k)(4): lo prepara una persona calificada y se pone en práctica bajo la supervisión de una persona competente.", cite: "1926.502(k)" },
    { id: "m4-kc5", question: "Una cubierta de hueco en la losa del nivel 3 tiene que…", options: [
      { text: "Aguantar el doble de la carga, estar asegurada para que no se mueva y estar marcada HOLE o COVER", correct: true, fb: "Las tres cosas." },
      { text: "Estar pintada de naranja", correct: false, fb: "El código de color es una opción para marcarla, pero también tiene que aguantar 2× y estar asegurada." },
      { text: "Tapar el hueco, de cualquier material", correct: false, fb: "Tiene que cumplir las reglas de carga, fijación y marcado." }],
      explain: "1926.502(i)(2)–(4).", cite: "1926.502(i)" }
  ]}
});
