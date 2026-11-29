/* ==========================================================================
   Module 8 — Leading the crew: training, pressure and stop work (35 min · Storyline)
   Objectives: deliver and document training under 1926.503; stop unsafe work
   and hold the line under schedule pressure; run a five-minute toolbox talk.
   The "100 times" thread ends here (Ray's near miss).
   ========================================================================== */
COURSE.addModule({
  id: 'm8', num: 8, title: 'Liderar la cuadrilla: capacitación, presión y parar el trabajo', minutes: 35,
  build: 'Storyline',
  tagline: 'Saberte la regla nunca fue lo difícil. Lo difícil es decirla en voz alta.',
  hero: 'img_m8_hero',
  objectives: [
    'Dar y documentar la capacitación de los trabajadores según la 1926.503, incluida la certificación por escrito y los motivos para volver a capacitar.',
    'Parar el trabajo inseguro y mantenerte firme bajo la presión del calendario.',
    'Dar una charla de seguridad de cinco minutos que cambie lo que hace la gente.'
  ],
  citations: ['29 CFR 1926.503(a)', '29 CFR 1926.503(b)', '29 CFR 1926.503(c)', '29 CFR 1926.32(f)', '29 CFR 1926.501(b)(1)', '29 CFR 1926.501(b)(14)', '29 CFR 1926.502(h)', 'ANSI/ASSP Z359.2', 'ANSI/ASSP Z490.1'],
  jobAids: [
    { title: 'Guiones para parar el trabajo', file: 'jobaids/stop-work-scripts.html', pdf: 'jobaids/pdf/stop-work-scripts.pdf',
      desc: 'El guion de cinco pasos y las respuestas palabra por palabra para la presión del calendario, la presión del orgullo y el “no son tu gente”.' },
    { title: 'Registro de certificación de capacitación', file: 'jobaids/training-certification-record.html', pdf: 'jobaids/pdf/training-certification-record.pdf',
      desc: 'Un registro que cumple con la 1926.503(b), con lista de temas y bitácora de recapacitación.' },
    { title: 'Plantilla de charla de seguridad', file: 'jobaids/toolbox-talk-template.html', pdf: 'jobaids/pdf/toolbox-talk-template.pdf',
      desc: 'Historia, peligro, compromiso, preguntas y hoja de firmas.' }
  ],
  lessons: [

    /* ------------------------------------------------------------------ */
    { id: 'm8-l1', title: 'Ronda 1: Marco y el calendario', minutes: 8, blocks: [
      { type: 'hero', kicker: 'Módulo 8 · Liderar la cuadrilla', title: 'Capacitación, presión y parar el trabajo',
        text: `Tres rondas. Un superintendente con un calendario, un capataz con 28 años en el oficio y un subcontratista que dice que no es asunto tuyo.`,
        media: 'img_m8_hero',
        narration: `Este módulo es la parte difícil. No las reglas. Las reglas ya te las sabes. Esto se trata de qué dices cuando el superintendente está viendo el reloj, cuando el capataz con veintiocho años en el oficio te está viendo a ti, y cuando la cuadrilla de otra compañía te dice que no te metas.`,
        sb: { visual: 'Foto: cuadrilla reunida alrededor de la caja de una camioneta, superintendente con radio.', search: 'construction crew meeting superintendent', build: 'Rise: banner de apertura; simulaciones de diálogo de Storyline incrustadas abajo.' } },

      { type: 'quote', speaker: 'marco', mood: 'pushback',
        text: `El concreto ya viene en camino. El segundo camión llega en diez minutos. Si perdemos este colado, perdemos dos días. El barandal lo ponen después.`,
        narration: `Nueve cuarenta de la mañana. El operador de la bomba quitó el barandal de cable del lado norte para pasar la manguera. Marco quiere colar ya, con barandal o sin barandal.` },

      { type: 'scenario', id: 'm8-round-marco', title: 'Hablar con la cuadrilla, ronda 1: la presión del calendario',
        intro: `Nivel 3, crujía norte. El cable perimetral está abajo para la manguera de la bomba. Vienen tres camiones. Marco no es el malo de la película. Tiene al dueño en el teléfono todos los días.`,
        start: 'r1',
        narration: `Escoge lo que dice Tasha. Acuérdate: Marco no es el malo. Le responde a un dueño que le llama cada mañana. Va a escuchar el argumento correcto.`,
        sb: { visual: 'Simulación de diálogo: Marco (pose de rechazo) en la losa, con la manguera de la bomba cruzando el borde abierto al fondo.', search: 'construction superintendent radio; concrete pump hose deck', build: 'Storyline: simulación de diálogo. Cada respuesta → capa de reacción de Marco (cambio de estado del personaje), luego diapositiva de resultado. Variable R1_Result.' },
        nodes: {
          r1: { speaker: 'marco',
            text: `“Si perdemos este colado, perdemos dos días. El barandal lo ponen después.” Dee y dos ayudantes están a punto de jalar la manguera por el borde abierto.`,
            choices: [
              { text: `“Marco, si alguien se cae por ese borde no perdemos dos días, perdemos la obra por semanas. Dame 15 minutos y dos personas: volvemos a colgar el cable con una puerta para la manguera, y se cuela.”`, next: 'r1b', tone: 'good',
                fb: `Hablaste de calendario, no de reglamento, y llegaste con una solución con tiempo. Ese es el argumento al que Marco le puede decir que sí.` },
              { text: `“Eso es una violación de OSHA, la 1926.501. No lo voy a hacer.”`, next: 'r1law', tone: 'ok',
                fb: `Tienes razón con la regla. Pero un número de citación no es argumento para alguien con tres camiones en camino.` },
              { text: `“Está bien. Todos aléjense del borde.”`, next: 'r1bad', tone: 'bad',
                fb: `“Aléjense” no es protección. La manguera va a donde tiene que ir, y Dee va con ella.` }
            ] },
          r1b: { speaker: 'marco',
            text: `Marco ve los camiones y luego te ve a ti. “Quince. No dieciséis. ¿Y quién va a pagar una sección con puerta?”`,
            choices: [
              { text: `“Tenemos dos secciones de cable de repuesto y una puerta en el descanso del elevador. Ray y yo la movemos ahora mismo. Te aviso cuando esté puesta.”`, next: 'r1good', tone: 'good',
                fb: `Concreto, rápido, y tú te encargas del seguimiento. Marco tiene su colado.` },
              { text: `“Ese no es mi problema. La seguridad es primero.”`, next: 'r1meh', tone: 'ok',
                fb: `Es cierto, y te acaba de costar la buena voluntad que ganaste hace diez segundos.` }
            ] },
          r1law: { speaker: 'marco',
            text: `“Entonces que OSHA venga a colar mi concreto.” Marco agarra el radio y llama al gerente de seguridad. Todos se quedan parados mientras se juntan los camiones.`,
            choices: [
              { text: `Deja el reglamento: “Marco, no quiero parar tu colado. Dame 15 minutos para volver a colgar ese cable con una puerta para la manguera y se cuela.”`, next: 'r1good', tone: 'ok',
                fb: `Lo rescataste. Lo que lo movió fue la solución con tiempo, no la citación.` }
            ] },
          r1good: { end: true, outcome: 'good', title: 'Barandal arriba en 12 minutos, se cuela',
            text: `El cable está de vuelta con una puerta en la manguera. El segundo camión espera cuatro minutos. Marco no dice nada, que viniendo de Marco es un gracias. En el siguiente colado, te pregunta por dónde debe cruzar la manguera antes de que llegue la bomba.`, cite: '1926.501(b)(1)' },
          r1meh: { end: true, outcome: 'ok', title: 'Barandal arriba, relación abajo',
            text: `El barandal vuelve y se cuela. Pero ahora Marco piensa que “seguridad” quiere decir “no”. La próxima vez no te va a llamar primero. Te va a sacar la vuelta. Gana el borde y también la relación.`, cite: '1926.32(f)' },
          r1bad: { end: true, outcome: 'bad', title: 'Dos horas en un borde abierto',
            text: `Se cuela. Dee pasa dos horas jalando manguera a un paso de una caída de 28 pies. No pasa nada, esta vez. Le acabas de enseñar a la cuadrilla que el cable se quita cada vez que el calendario lo pide.`, cite: '1926.501(b)(1)' }
        } },

      { type: 'tabs',
        items: [
          { title: 'Lo que mueve a Marco', body: `El riesgo de una caída para el calendario (la obra se para por semanas). Una solución con tiempo. Los propios requisitos de seguridad del dueño. Que tú te encargues del seguimiento.` },
          { title: 'Lo que no', body: `Números de citación que suenan a reglamento. “La seguridad es primero” sin solución. Sermones frente a la cuadrilla. Decir que no sin decir cómo.` },
          { title: 'Tu autoridad', body: `Como persona competente, tienes autorización para tomar medidas correctivas de inmediato. Esa es la segunda mitad de la definición, y la razón por la que te dieron el puesto. <cite>1926.32(f)</cite>` }
        ],
        narration: `Esto es lo que aprendí de Marco. Se mueve por el riesgo al calendario, por una solución con tiempo, y por alguien que se encargue del seguimiento. No se mueve por números de citación. Y acuérdate: la autoridad para corregirlo es parte de la definición de tu trabajo.`,
        sb: { visual: 'Tres pestañas con íconos: reloj, x, insignia.', search: 'superintendent schedule board', build: 'Rise: bloque Tabs.' } },

      { type: 'continue', label: 'Ronda 2' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm8-l2', title: 'Ronda 2: Ray y el orgullo', minutes: 7, blocks: [
      { type: 'text', heading: 'La presión del orgullo',
        body: [`10:30 a. m. Ray está enganchado al cable del barandal perimetral mientras aploma una columna. Tú lo viste. Dee también.`,
               `Un barandal está hecho para aguantar a alguien que se recarga, no para detener un cuerpo que cae.`],
        narration: `Diez y media. Ray está enganchado al cable del barandal mientras aploma una columna. Lo vimos en el Módulo 5: los barandales no son anclajes. Tú lo viste. Dee también. Y Dee hace lo que hace Ray.` },

      { type: 'quote', speaker: 'ray', mood: 'pushback',
        text: `Yo ya me amarraba antes de que tú nacieras. ¿Me vas a decir cómo hacer mi trabajo?`,
        narration: `Ray lo dice tan fuerte que lo oye toda la losa.` },

      { type: 'scenario', id: 'm8-round-ray', title: 'Hablar con la cuadrilla, ronda 2: la presión del orgullo',
        intro: `Cómo se lo digas decide si Ray cambia por hoy, o para siempre.`,
        start: 'p1',
        narration: `La misma regla, una conversación más difícil. Cómo se lo digas decide si Ray lo corrige mientras lo estás viendo, o para siempre.`,
        sb: { visual: 'Simulación de diálogo: Ray (brazos cruzados) junto a la columna; Dee mirando al fondo.', search: 'veteran construction worker arms crossed', build: 'Storyline: simulación de diálogo con cambios de estado de Ray (rechazo → neutral → orgulloso). Variable R2_Result.' },
        nodes: {
          p1: { speaker: 'ray',
            text: `“Yo ya me amarraba antes de que tú nacieras. ¿Me vas a decir cómo hacer mi trabajo?” La cuadrilla se para a ver.`,
            choices: [
              { text: `Te acercas y hablas bajito: “Ray, a ti ya se te olvidó más de lo que yo sé. Ese cable es para alguien que se recarga, no para un cuerpo que cae. Dee copia todo lo que haces. ¿Me ayudas a enseñarle dónde va la abrazadera de viga?”`, next: 'p2', tone: 'good',
                fb: `En privado, con respeto, concreto, y le diste un papel. El orgullo se volvió enseñanza.` },
              { text: `Frente a la cuadrilla: “Ray, eso es una violación. La próxima vez te levanto un reporte.”`, next: 'ppublic', tone: 'bad',
                fb: `Ahora no puede echarse para atrás sin quedar mal frente a su cuadrilla.` },
              { text: `Lo dejas pasar. Ya se ganó algo de manga ancha, y lo necesitas de tu lado.`, next: 'plet', tone: 'bad',
                fb: `La manga ancha para Ray es una lección para Dee.` }
            ] },
          p2: { speaker: 'ray',
            text: `Ray refunfuña, se desengancha y lleva a Dee a la abrazadera de viga. “Arriba de la cabeza, mija. No en el cable. Y no le digas a Tasha que dije que tenía razón.”`,
            choices: [
              { text: `Le das las gracias después, en privado, y le dices que él es al que la cuadrilla observa.`, next: 'pgood', tone: 'good',
                fb: `El reconocimiento pega más que la corrección.` }
            ] },
          pgood: { end: true, outcome: 'good', title: 'Ray lo enseña',
            text: `Dee escucha la regla de boca de Ray, y eso vale diez veces más que oírla de ti. Mantuviste la regla y mantuviste al capataz.`, cite: '1926.502(d)(23)' },
          ppublic: { end: true, outcome: 'bad', title: 'Cumple mientras lo ves',
            text: `Ray se desengancha y se mueve, despacio, mientras todos miran. Una hora después lo ves otra vez en el cable. La cuadrilla aprendió que la regla solo cuenta cuando la persona competente está viendo.`, cite: '1926.502(d)(23)' },
          plet: { end: true, outcome: 'bad', title: 'Dee lo aprendió de Ray',
            text: `Esa tarde, Dee engancha su eslinga al mismo cable. Cuando le preguntas por qué, dice: “Ray lo hace.” Nadie le dijo lo contrario.`, cite: '1926.502(d)(23)' }
        } },

      { type: 'callout', variant: 'tip', title: 'El respeto es una herramienta, no una habilidad blanda',
        body: `Los mejores trabajadores cuidan a su cuadrilla. Plantea la solución como algo en lo que son buenos, no como algo que hicieron mal. Hazlo en privado y dales el papel de maestros.`,
        narration: `Aquí afuera, el respeto no es una habilidad blanda. Es una herramienta. Los mejores de cualquier cuadrilla cuidan a su gente. Dales ese papel, en privado, y vas a ver lo que pasa.` },

      { type: 'continue', label: 'Ronda 3' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm8-l3', title: 'Ronda 3: “No son tu gente”', minutes: 6, blocks: [
      { type: 'scenario', id: 'm8-round-sub', title: 'Hablar con la cuadrilla, ronda 3: “No son tu gente, no es tu problema.”',
        intro: `Nivel 2. Un trabajador del subcontratista de muro cortina está asomado por una abertura de ventana; el antepecho está a 18 pulgadas del piso y hay 14 pies hasta el suelo. No está amarrado. Tu cuadrilla pasa junto a esa abertura todo el día.`,
        start: 's1',
        narration: `Nivel dos. Un trabajador de muro cortina está asomado por una abertura de ventana. El antepecho está a dieciocho pulgadas del piso y hay catorce pies hasta el suelo. No está amarrado. Su capataz ve que lo estás mirando.`,
        sb: { visual: 'Simulación de diálogo: capataz del subcontratista (avatar genérico de cuadrilla) junto a la abertura de ventana; trabajador asomado.', search: 'curtain wall installation window opening', build: 'Storyline: simulación de diálogo; el capataz del subcontratista usa el personaje genérico de cuadrilla. Variable R3_Result.' },
        nodes: {
          s1: { speaker: 'narrator',
            text: `El capataz del subcontratista se te pone enfrente: “No son tu gente, no es tu problema. Nosotros tenemos nuestro propio programa de seguridad.”`,
            choices: [
              { text: `“Te entiendo. Pero él está expuesto ahora mismo, en mi losa, por donde pasa mi cuadrilla. Dile que se haga para atrás de la abertura. Vamos por tu capataz y por Marco para arreglarlo. Te puedo prestar dos SRL y una abrazadera de viga mientras llegan las tuyas.”`, next: 'sgood', tone: 'good',
                fb: `Primero paras la exposición, luego lo resuelven juntos, y ofreces el equipo. Es difícil discutir con alguien que viene a ayudar.` },
              { text: `Te vas y se lo comentas a Marco a la hora de la comida.`, next: 'slate', tone: 'bad',
                fb: `Tres horas más de un hombre asomado por una abertura de 14 pies.` },
              { text: `“Entonces recojan sus cosas. Se me van de la obra.”`, next: 'sfight', tone: 'ok',
                fb: `Lo paraste, pero convertiste una solución en un pleito.` }
            ] },
          sgood: { end: true, outcome: 'good', title: 'Exposición parada en dos minutos',
            text: `El trabajador se hace para atrás. Su capataz acepta las SRL, un poco apenado. Marco te respalda: el subcontrato de Riverside le da a la persona competente del contratista general (GC) autoridad para parar el trabajo en toda la obra. (Revisa tus propios contratos.)`, cite: '1926.501(b)(14)' },
          slate: { end: true, outcome: 'bad', title: 'La comida era en tres horas',
            text: `Para cuando Marco se entera, el subcontratista ya colocó cuatro paneles más de la misma manera. Los peligros no esperan a la hora de la comida. Si alguien está expuesto, se para ahora.`, cite: '1926.32(f)' },
          sfight: { end: true, outcome: 'ok', title: 'Parado, pero ahora es una guerra',
            text: `Su capataz le llama a su gerente de proyecto, que le llama a Marco, que se pasa una hora en el teléfono. La abertura se protege, tarde. La próxima vez, para la exposición y ofrece la solución en el mismo respiro.`, cite: '1926.501(b)(14)' }
        } },

      { type: 'process', title: 'El guion de cinco pasos para parar el trabajo',
        steps: [
          { title: '1. Para la exposición', body: `“Espérate. Hazte para atrás del borde.” Esto va primero, antes de cualquier plática.` },
          { title: '2. Di lo que ves', body: `Concreto, no general: “Ese cable está abajo y la manguera está justo en el borde.”` },
          { title: '3. Di por qué les importa a ellos', body: `Su cuadrilla, su calendario, su aprendiz que los está viendo: “Dee te copia.”` },
          { title: '4. Ofrece la solución', body: `Con tiempo: “Quince minutos, dos personas, el cable de vuelta con una puerta.”` },
          { title: '5. Dale seguimiento', body: `Regresa, revísalo, da las gracias. Así la próxima vez es más fácil.` }
        ],
        narration: `Cada ronda que acabas de jugar se resumió en los mismos cinco pasos. Para la exposición. Di lo que ves. Di por qué les importa a ellos. Ofrece la solución con tiempo. Dale seguimiento. El orden importa. La exposición se para primero.`,
        sb: { visual: 'Cinco pasos numerados, íconos de señales con la mano.', search: 'stop hand signal construction', build: 'Rise: bloque Process; refleja la ayuda de trabajo de guiones para parar el trabajo.' } },

      { type: 'continue', label: 'La vez número cien' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm8-l4', title: 'La vez número cien', minutes: 7, blocks: [
      { type: 'text', heading: 'El atajo de Ray',
        body: `Desde el Módulo 1 has visto a Ray salirse del barandal de cable en el borde del Nivel 3 para guiar con la mano las cargas de la grúa. Le ha funcionado cien veces. Esta es la reunión de arranque de la mañana siguiente, en palabras de Ray.`,
        narration: `Desde el Módulo 1 has visto a Ray salirse del cable en el borde del Nivel 3 para guiar con la mano las cargas de la grúa. Cien veces, no pasó nada. Esta es la reunión de arranque después de la ciento una. Ray pidió contarla él mismo.` },

      { type: 'story', id: 'm8-ray-story', speaker: 'ray',
        chapters: [
          { title: 'Martes, 2:10 p. m.', icon: 'crane',
            text: `La grúa está bajando paquetes de lámina en el Nivel 3. Me salgo del cable como siempre. Una mano en el paquete, una mano en el cable.` },
          { title: 'Alguien quitó un poste', icon: 'post',
            text: `Llegó una entrega a mediodía. Alguien quitó un poste del barandal en el descanso del elevador para pasar un patín hidráulico. Nadie me avisó. Cuando me recargué, el cable nada más cedió. Dos pies de holgura.`,
            choice: { question: `¿Dónde lo habrías parado tú?`,
              options: [
                { text: `A mediodía: ningún poste se quita sin que la persona competente lo sepa y sin un reemplazo puesto.`, best: true, fb: `Sí. El barandal falló a mediodía. Ray apenas se enteró a las 2:10.` },
                { text: `A las 2:10, cuando Ray se salió del cable.`, fb: `También, y cien veces antes de eso. Las dos oportunidades para parar estaban ahí.` },
                { text: `En ningún lado. Los casi accidentes pasan.`, fb: `Los casi accidentes pasan cuando nadie corrige la costumbre. Este se podía ver venir.` }
              ] } },
          { title: 'La columna', icon: 'column',
            text: `Me agarré de la columna con la mano izquierda. Dee estaba a diez pies. Vio todo. Nadie salió lastimado. Quiero que quede bien claro: nadie salió lastimado por pura suerte.` },
          { title: 'Cien veces', icon: 'count',
            text: `Funcionó cien veces. Nada más tenía que fallar una. Me decía que ya me había ganado ese atajo. No me lo gané. Tuve suerte cien veces.` },
          { title: 'Lo que hago ahora', icon: 'check',
            text: `Cuerdas guía, desde adentro del barandal. Con cada carga. Y Tasha me lo quiso decir desde la primavera. Debí hacerle caso. Así que, mija, hazle caso.` }
        ],
        narration: `Escucha a Ray contarlo. Capítulo por capítulo. Cuando llegue la pregunta, decide dónde lo habrías parado tú.`,
        sb: { visual: 'Tarjetas de capítulo con íconos; ilustración m8-near-miss.svg en el capítulo 3 (cable flojo, mano en la columna, sin lesión visible).', search: 'tower crane load landing deck', build: 'Rise: bloque Process narrado con la voz de Ray; la pregunta del capítulo 2 como capa de selección única en Storyline.' } },

      { type: 'art', src: 'assets/art/m8-near-miss.svg',
        alt: 'Borde de la losa del Nivel 3: el cable perimetral cuelga flojo donde quitaron un poste en el descanso del elevador; Ray se agarra de una columna de acero con una mano; arriba cuelga un paquete de la grúa; Dee mira desde adentro de la losa.',
        caption: `Martes, 2:10 p. m. Un poste que falta, dos pies de holgura, una columna al alcance.` },

      { type: 'text', heading: 'Regresa al Módulo 1',
        body: `En la primavera, Tasha vio a Ray afuera del barandal. Esto es lo que dijo entonces, y lo que pudo haber dicho.`,
        narration: `Ahora regresa al Módulo 1. En la primavera, vi a Ray afuera del barandal. Esto es lo que de verdad dije.` },

      { type: 'dialogue', title: 'Lo que dijo Tasha (primavera)',
        lines: [
          { speaker: 'tasha', text: `Ray, ten cuidado allá afuera.` },
          { speaker: 'ray', text: `Siempre.` }
        ],
        narration: `Ten cuidado allá afuera. Siempre. Eso fue todo. Esa fue toda la conversación. No cambió nada.` },

      { type: 'dialogue', title: 'Lo que Tasha pudo haber dicho',
        lines: [
          { speaker: 'tasha', text: `Ray, espérate un segundo. Vente para adentro del barandal.` },
          { speaker: 'ray', text: `Ya hice esto cien veces.` },
          { speaker: 'tasha', text: `Ya sé. Y Dee te está viendo hacerlo. Ese cable es lo único entre tú y 28 pies, y nadie revisa si quitaron un poste.` },
          { speaker: 'tasha', text: `Guía la carga con una cuerda guía desde adentro. Te consigo una ahora mismo.` },
          { speaker: 'ray', text: `…Ándale pues. Tráeme la cuerda.` }
        ],
        narration: `El mismo momento, cinco líneas. Para la exposición. Respeta lo que sabe. Hazlo por Dee. Ofrece la solución en ese momento. No es magia, y Ray todavía refunfuña. Pero está adentro del barandal.`,
        sb: { visual: 'Burbujas de conversación lado a lado; la primera versión en gris, la segunda a todo color.', search: 'two construction workers talking', build: 'Storyline: diálogo que se revela con clic para avanzar; una capa de comparación muestra las dos versiones.' } },

      { type: 'reflect', id: 'm8-gut-said',
        prompt: `Pregúntate: ¿cuál fue el “ten cuidado allá afuera” que dijiste este año y que debió ser un alto?`,
        placeholder: `El momento, y lo que dirías ahora.`,
        narration: `Pregúntate, en privado. Piensa en una vez este año que dijiste ten cuidado, cuando debiste decir espérate.` },

      { type: 'continue', label: 'Capacitación que se queda' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm8-l5', title: 'Capacitación que se queda', minutes: 7, blocks: [
      { type: 'text', heading: 'Ahora tú eres el instructor',
        body: [`Cada trabajador que pueda estar expuesto a una caída recibe capacitación de una persona competente para reconocer los peligros y los procedimientos para reducirlos. <cite>1926.503(a)</cite>`,
               `Después, se pone por escrito. Si no está en el registro, no pasó.`],
        narration: `Esta es la parte del trabajo que nadie menciona cuando te dan la calcomanía. Ahora tú eres el instructor. Cada trabajador que pueda estar expuesto a una caída necesita capacitación de una persona competente. Y tiene que quedar por escrito.` },

      { type: 'accordion',
        items: [
          { title: 'Qué cubre la capacitación', body: `Los peligros de caída en su área de trabajo; cómo armar, mantener, desarmar e inspeccionar los sistemas que usan; cómo funcionan los barandales, el PFAS, las redes, las líneas de advertencia, los monitores y las zonas de acceso controlado; su papel en un plan de protección contra caídas; el manejo y almacenamiento del equipo; y las normas de la Subparte M. <cite>1926.503(a)(2)</cite>` },
          { title: 'Qué necesita el registro de certificación', body: `El nombre del trabajador u otra identificación, la(s) fecha(s) de la capacitación y la firma de quien dio la capacitación o del empleador. Guarda el más reciente. <cite>1926.503(b)</cite>` },
          { title: 'Cuándo volver a capacitar', body: `Cuando el lugar de trabajo cambia y la capacitación anterior ya no aplica; cuando cambian los sistemas o el equipo; o cuando un trabajador demuestra que no tiene el entendimiento o la habilidad. <cite>1926.503(c)</cite>` }
        ],
        narration: `Tres cosas que tienes que saberte de memoria. Qué cubre la capacitación. Qué necesita el registro por escrito: nombre, fecha, firma. Y los tres motivos para volver a capacitar: cambia el lugar de trabajo, cambia el equipo, o el trabajador te demuestra que no le quedó claro.`,
        sb: { visual: 'Acordeón con íconos: libro, portapapeles, flechas de actualizar.', search: 'safety training construction classroom', build: 'Rise: Accordion (3).' } },

      { type: 'sort', id: 'm8-retrain', title: '¿Volver a capacitar o no?',
        prompt: `Toca cada situación y luego toca dónde va.`,
        buckets: [
          { id: 'retrain', label: 'Volver a capacitar antes de que suba otra vez', hint: '1926.503(c)' },
          { id: 'no', label: 'Por sí solo, no es motivo para volver a capacitar' }
        ],
        items: [
          { text: `El trabajo en el techo cambia de barandales a una línea de advertencia con monitor de seguridad.`, bucket: 'retrain', fb: `Sistema nuevo, reglas nuevas. Hay que volver a capacitar. <cite>1926.503(c)(2)</cite>` },
          { text: `La cuadrilla recibe SRL para borde de avance por primera vez.`, bucket: 'retrain', fb: `Tipo de equipo nuevo. Hay que volver a capacitar. <cite>1926.503(c)(2)</cite>` },
          { text: `Ven a un trabajador enganchado al cable del barandal.`, bucket: 'retrain', fb: `El uso inadecuado demuestra que la capacitación no se quedó. Hay que volver a capacitar. <cite>1926.503(c)(3)</cite>` },
          { text: `Una trabajadora no puede explicar la distancia libre de caída de su punto de anclaje.`, bucket: 'retrain', fb: `Le falta entendimiento. Hay que volver a capacitar. <cite>1926.503(c)(3)</cite>` },
          { text: `La cuadrilla de losa pasa del Nivel 2 al Nivel 3: los mismos bordes, los mismos sistemas.`, bucket: 'no', fb: `Mismos peligros, mismos sistemas. Explícalo en la reunión de arranque; no hace falta volver a capacitar formalmente.` },
          { text: `Han pasado 11 meses desde la capacitación y nada ha cambiado.`, bucket: 'no', fb: `La Subparte M no tiene un plazo por calendario. La política de tu compañía todavía puede pedir un repaso.` }
        ],
        narration: `Clasifica estas. ¿Cuáles quieren decir que el trabajador recibe capacitación otra vez antes de volver a subir, y cuáles no son motivo por sí solas?`,
        sb: { visual: 'Seis tarjetas de situación, dos contenedores.', search: 'construction training', build: 'Storyline: arrastrar y soltar (libre), correcto/incorrecto por elemento con capa de retroalimentación.' } },

      { type: 'checkreview', id: 'm8-record-review', title: 'Revisión del registro de capacitación',
        intro: `Esta es la bitácora de certificación de protección contra caídas de la cuadrilla de concreto de Riverside. Cuatro entradas no aguantarían una revisión. Encuéntralas.`,
        columns: ['Trabajador', 'Fecha(s) de capacitación', 'Temas', 'Capacitado por', 'Firma', 'Notas'],
        rows: [
          { cells: ['Dee R.', '03/04/2026', 'Peligros de caída en Riverside, PFAS, barandales, cubiertas, rescate', 'Tasha G. (persona competente)', 'T. Greene', '—'] },
          { cells: ['Ray K.', '—', 'Repaso de la Subparte M', 'Tasha G. (persona competente)', 'T. Greene', '—'],
            error: { text: `No hay fecha de capacitación. El registro debe mostrar la(s) fecha(s) de la capacitación.`, cite: '1926.503(b)(1)' } },
          { cells: ['Ayudante nuevo (sub de tablaroca)', '05/02/2026', 'Peligros de caída, PFAS', 'Tasha G. (persona competente)', 'T. Greene', '—'],
            error: { text: `No hay nombre ni otra identificación del trabajador. “Ayudante nuevo” puede ser cualquiera.`, cite: '1926.503(b)(1)' } },
          { cells: ['Sam O.', '03/04/2026', 'Peligros de caída en Riverside, PFAS, barandales, cubiertas, rescate', 'Tasha G. (persona competente)', 'T. Greene', '—'] },
          { cells: ['Andre W.', '04/11/2026', 'Vio un video sobre arneses', 'Estudio por su cuenta', '—', '—'],
            error: { text: `No lo capacitó una persona competente, y nadie lo firmó.`, cite: '1926.503(a)(2), (b)(1)' } },
          { cells: ['Marisol P.', '02/15/2026', 'Peligros de caída en Riverside, PFAS, redes, rescate', 'Jordan (gerente de seguridad)', 'J. Ortiz', '—'] },
          { cells: ['Kevin T.', '01/20/2025', 'Peligros de caída, PFAS', 'Tasha G. (persona competente)', 'T. Greene', 'Enganchado al cable del barandal 05/14/2026'],
            error: { text: `Se le vio usando mal el equipo y no hay recapacitación registrada. Necesita volver a capacitarse antes de subir otra vez.`, cite: '1926.503(c)(3)' } }
        ],
        findCount: 4,
        narration: `Esta es la bitácora real de la cuadrilla de concreto. Cuatro de estas entradas no pasarían frente a un inspector. Haz clic en las filas que regresarías.`,
        sb: { visual: 'Tabla de bitácora en un portapapeles; las filas marcadas se resaltan en rojo con una nota adhesiva de retroalimentación.', search: 'clipboard training log', build: 'Storyline: tabla hecha con formas; cada fila es un botón con estado Selected; Submit compara con el conjunto correcto (4 filas) y muestra una capa de retroalimentación por fila.' } },

      { type: 'toolbox', id: 'm8-toolbox', title: 'Arma tu charla de seguridad: cinco minutos que cambian lo que hace la gente',
        stories: [
          { id: 'ray', label: `La vez número cien de Ray`, text: `El martes, Ray se salió del barandal de cable en el Nivel 3 como lo había hecho cien veces. Alguien había quitado un poste a mediodía. El cable cedió dos pies y Ray se agarró de la columna. Nadie salió lastimado, y fue pura suerte.` },
          { id: 'luis', label: `La eslinga de Luis`, text: `Luis estaba amarrado, con una eslinga de 6 pies y el anclaje a sus pies, en un mezzanine de 12 pies. Hizo todo lo que creía correcto y aun así pegó contra la losa, porque la eslinga necesitaba más espacio que la altura que tenía.` },
          { id: 'dee', label: `Dee colgando`, text: `Cuando Dee se cayó por el borde, su SRL la detuvo. Ahí empezó a correr el reloj. La plataforma elevadora estaba lista porque alguien la revisó a las 6:45. Esa revisión salvó casi todo el rescate.` }
        ],
        hazards: [
          { id: 'posts', label: 'Postes de barandal quitados y bordes abiertos', text: `El barandal se quita para una manguera, una entrega o un patín hidráulico, y nadie lo vuelve a poner. Cada vez que se quita un barandal, la persona competente lo sabe y se pone un reemplazo antes de que alguien trabaje ahí.` },
          { id: 'holes', label: 'Huecos y cubiertas', text: `Una cubierta que no está asegurada ni marcada con HUECO o CUBIERTA es solo un pedazo de triplay esperando que alguien lo patee. Si mueves una cubierta, la vuelves a poner y la aseguras.` },
          { id: 'anchors', label: 'Anclajes y distancia libre de caída', text: `Los puntos de anclaje a la altura de los pies duplican tu caída libre y te pueden mandar al piso de abajo. Anclajes arriba de la cabeza y SRL, y pídeme las cuentas de la distancia libre si no estás seguro.` },
          { id: 'rescue', label: 'Listos para el rescate', text: `Si te quedas colgando, tenemos minutos. La plataforma elevadora, las llaves, el equipo de rescate y la gente se revisan cada mañana antes de que alguien se acerque a un borde.` }
        ],
        commitments: [
          { id: 'c1', label: 'Ningún barandal se quita sin la persona competente', text: `A partir de hoy: ningún poste ni cable de barandal se quita a menos que yo lo sepa y haya un reemplazo puesto antes de que alguien trabaje ahí.` },
          { id: 'c2', label: 'Cubiertas aseguradas y marcadas', text: `A partir de hoy: cada cubierta se asegura y se marca en el momento en que se coloca. Si ves una que no lo esté, arréglala o llámame.` },
          { id: 'c3', label: 'Solo anclajes arriba de la cabeza', text: `A partir de hoy: solo anclajes arriba de la cabeza o SRL. Nadie se amarra a la altura de los pies sin que yo revise la distancia libre de caída.` },
          { id: 'c4', label: 'Revisión de rescate en la reunión', text: `A partir de hoy: cada reunión de arranque termina con la revisión de rescate: plataforma, llaves, equipo, nombres.` }
        ],
        narration: `La última herramienta de este módulo. Cinco minutos, tres partes: una historia, un peligro, un compromiso. Escoge uno de cada uno y la herramienta escribe la charla. Léela en voz alta una vez antes de darla.`,
        sb: { visual: 'Tres columnas de botones de opción; el guion aparece en un portapapeles con botón para copiar.', search: 'toolbox talk construction crew', build: 'Storyline: tres grupos de selección única → variables de texto Story, Hazard, Commitment; la capa del guion las une con las referencias. Alternativa en Rise: descargar la plantilla.' } },

      { type: 'download', title: 'Guiones para parar el trabajo',
        desc: `Respuestas palabra por palabra para la presión del calendario, la presión del orgullo y el “no son tu gente”.`,
        file: 'jobaids/stop-work-scripts.html', pdf: 'jobaids/pdf/stop-work-scripts.pdf' },
      { type: 'download', title: 'Registro de certificación de capacitación',
        desc: `Un registro que cumple con la 1926.503(b), con lista de temas y bitácora de recapacitación.`,
        file: 'jobaids/training-certification-record.html', pdf: 'jobaids/pdf/training-certification-record.pdf' },
      { type: 'download', title: 'Plantilla de charla de seguridad',
        desc: `Historia, peligro, compromiso, preguntas y hoja de firmas.`,
        file: 'jobaids/toolbox-talk-template.html', pdf: 'jobaids/pdf/toolbox-talk-template.pdf' },

      { type: 'video', media: 'vid_m8',
        caption: `Cómo dirigir una pausa de seguridad o una charla de seguridad (video en inglés).`,
        watchFor: `Fíjate cómo empieza el líder. ¿Con una historia o con una regla? ¿Cuál recordaría tu cuadrilla?`,
        narration: `Fíjate cómo empieza esta charla. ¿Historia o regla? Pregúntate cuál recordaría tu cuadrilla todavía el viernes.`,
        sb: { visual: 'Video de YouTube incrustado con imagen de portada.', search: 'n/a (web video)', build: 'Rise: Multimedia > Embed.' } },

      { type: 'callout', variant: 'monday', title: 'Para el lunes',
        body: `Da una charla de cinco minutos armada con una historia real de tu obra. Revisa que los registros de capacitación de tu cuadrilla tengan nombre, fecha y firma. Corrige la primera falla que encuentres.`,
        narration: `Para el lunes. Una charla de cinco minutos, armada con una historia real de tu obra. Luego saca los registros de capacitación de tu cuadrilla y revisa que tengan nombre, fecha y firma. Corrige la primera falla.` }
    ] }
  ],

  kc: { title: 'Repaso de conocimientos: liderar la cuadrilla', questions: [
    { question: `Marco quiere colar con el cable perimetral abajo por la manguera de la bomba. ¿Qué respuesta tiene más probabilidad de proteger el borde y salvar el colado?`,
      options: [
        { text: `“Dame 15 minutos y dos personas para volver a colgarlo con una puerta para la manguera, y luego se cuela.”`, correct: true, fb: `Una solución con tiempo es un argumento al que Marco le puede decir que sí.` },
        { text: `“Es una violación de la 1926.501. No lo voy a hacer.”`, correct: false, fb: `La regla es correcta, el argumento es débil. Detiene la obra sin resolver nada.` },
        { text: `“Está bien, pero que todos se alejen del borde.”`, correct: false, fb: `Alejarse no es un sistema. El borde sigue abierto.` }
      ],
      explain: `Para la exposición y luego ofrece una solución con tiempo. Tienes la autoridad para corregirlo.`, cite: '1926.32(f)' },
    { question: `¿Qué hace que un registro de certificación de capacitación en protección contra caídas no cumpla?`,
      options: [
        { text: `Tiene el nombre y la fecha del trabajador, pero no tiene la firma del instructor ni del empleador.`, correct: true, fb: `Correcto. El nombre, la fecha y la firma son obligatorios.` },
        { text: `Indica a la persona competente como instructor.`, correct: false, fb: `Eso es lo correcto. La capacitación la debe dar una persona competente.` },
        { text: `Es la certificación más reciente de ese trabajador.`, correct: false, fb: `La certificación más reciente es la que se guarda.` }
      ],
      explain: `La certificación por escrito muestra el nombre o la identificación, la(s) fecha(s) y la firma del instructor o del empleador.`, cite: '1926.503(b)' },
    { question: `¿Cuál de estos es motivo para volver a capacitar? (Selecciona todas las que apliquen.)`, multi: true,
      options: [
        { text: `En el techo, la cuadrilla cambia de barandales a un sistema de líneas de advertencia.`, correct: true, fb: `Cambio de sistemas.` },
        { text: `Ven a un trabajador amarrado al cable de un barandal.`, correct: true, fb: `Uso inadecuado.` },
        { text: `La cuadrilla sube un piso con los mismos sistemas.`, correct: false, fb: `Mismos peligros y sistemas: explícalo, no es motivo para volver a capacitar.` },
        { text: `Llegan SRL nuevas para borde de avance.`, correct: true, fb: `Cambio de equipo.` }
      ],
      explain: `Vuelve a capacitar cuando cambia el lugar de trabajo, cuando cambian los sistemas o el equipo, o cuando el conocimiento o el uso no son adecuados.`, cite: '1926.503(c)' },
    { question: `Un trabajador de un subcontratista está asomado por una abertura en la pared sin estar amarrado. Su capataz dice: “No son tu gente.” ¿Qué haces primero?`,
      options: [
        { text: `Haces que el trabajador se aleje de la abertura ya, y luego traes a su capataz y al superintendente para arreglarlo.`, correct: true, fb: `Primero paras la exposición, después lo resuelves.` },
        { text: `Se lo dices al superintendente al final del día.`, correct: false, fb: `Horas de exposición mientras esperas.` },
        { text: `Nada. Su programa de seguridad es responsabilidad de ellos.`, correct: false, fb: `Tu cuadrilla pasa junto a esa abertura, y el peligro está en tu obra.` }
      ],
      explain: `La persona competente actúa de inmediato ante los peligros en el área de trabajo.`, cite: '1926.32(f); 1926.501(b)(14)' }
  ] }
});
