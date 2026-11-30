/* ==========================================================================
   Module 8 — Cave-in rescue, pressure and stop work (35 min · Storyline)
   Spanish edition. Objectives: respond to a cave-in without creating a second
   victim; plan the emergency response before digging; hold the line under
   schedule pressure and "we've never had a cave-in"; use stop-work authority.
   Facts (docs/excavation-cp/BUILD-SPEC.md §7, verified Nov 2026):
   1926.650(b) competent person = identifies existing and predictable hazards AND
   has authorization to take prompt corrective measures; 1926.651(k)(2) remove
   exposed employees on evidence of a possible cave-in; 1926.651(g)(2)(i) rescue
   equipment where hazardous atmospheres exist or may develop, attended when in use;
   1926.651(c)(2) egress within 25 ft at 4 ft+; 1926.652(a)(1) protection at 5 ft+.
   NIOSH: one cubic yard of dirt can weigh more than 3,000 lb.
   No unverified rescuer-death statistics are used.
   ========================================================================== */
COURSE.addModule({
  id: 'm8', num: 8, title: 'Rescate en derrumbes, presión y parar el trabajo', minutes: 35,
  build: 'Storyline',
  tagline: 'La segunda víctima de un derrumbe casi siempre es la que se metió a ayudar.',
  objectives: [
    'Responder a un derrumbe en los primeros cinco minutos sin crear una segunda víctima.',
    'Planear la respuesta de emergencia a un derrumbe antes de que alguien entre a la zanja.',
    'Contestar la presión del calendario y el "nunca hemos tenido un derrumbe" con palabras que funcionan.',
    'Usar la autoridad para parar el trabajo y sacar a los trabajadores cuando el suelo muestra señales de falla.'
  ],
  citations: ['29 CFR 1926.650(b)', '29 CFR 1926.651(k)(2)', '29 CFR 1926.651(g)(2)', '29 CFR 1926.651(c)(2)',
              '29 CFR 1926.652(a)(1)', '29 CFR 1926.652(g)(1)(iii)', 'NIOSH Science Bulletin: Preventing Trenching Fatalities (2019)'],
  jobAids: [
    { title: 'Plan de emergencia para derrumbes', file: 'jobaids/cave-in-emergency-plan.html', pdf: 'jobaids/pdf/cave-in-emergency-plan.pdf',
      desc: 'Una página por excavación: quién llama, qué dice, quién recibe a los rescatistas, qué se queda apagado. Incluye lleno el ejemplo de la conexión de Riverside.' },
    { title: 'Guiones para parar el trabajo', file: 'jobaids/stop-work-scripts.html', pdf: 'jobaids/pdf/stop-work-scripts.pdf',
      desc: 'Respuestas palabra por palabra para la presión del calendario, el "nunca hemos tenido un derrumbe" y el "es nada más un minuto".' }
  ],
  lessons: [

    /* ------------------------------------------------------------------ */
    { id: 'm8-l1', title: 'Los primeros cinco minutos de un derrumbe', minutes: 13, blocks: [
      { type: 'hero', kicker: 'Módulo 8 · Rescate, presión, parar el trabajo', title: 'Los primeros cinco minutos',
        text: `Un derrumbe convierte a gente buena en una segunda víctima. Tu trabajo es que sea solo una.`,
        narration: `Este módulo trata del peor día y de las conversaciones que te evitan tenerlo. Empezamos con el peor día. Una pared se viene abajo. Lo que haces en los primeros cinco minutos decide si hay una víctima o dos.`,
        sb: { visual: 'Foto de banner: zanja en la calle con caja de zanja, cuadrilla con todo su EPP parada lejos del borde, a nivel del suelo.', search: 'trench box street utility construction', build: 'Rise: Banner (imagen con texto superpuesto) como apertura del módulo.' } },

      { type: 'quote', speaker: 'tasha', mood: 'serious',
        text: `Todo el instinto te dice que te metas a escarbar. Ese instinto es lo que convierte un derrumbe en dos.`,
        narration: `Te digo lo más difícil de una vez. Todo tu instinto te dice que te metas a escarbar con las manos. Ese instinto es justo lo que convierte un derrumbe en dos. La pared que se acaba de caer tiene una vecina, y ahora esa también está suelta.` },

      { type: 'mcq', id: 'm8-first-move',
        question: `Decide primero. La pared en el extremo abierto de la caja se desliza. El compañero de Nina está sepultado hasta la cintura. Nina ya va bajando por la escalera hacia él. ¿Qué haces primero?`,
        options: [
          { text: `Gritas "¡Todos afuera!", paras la excavadora y todo lo que vibra, y haces que Nina se regrese por la escalera.`, correct: true, fb: `Sí. Primero congela la escena. El suelo que acaba de fallar está junto a suelo que todavía no ha fallado.` },
          { text: `Agarras palas y metes a dos personas para sacarlo rápido.`, correct: false, fb: `Ese es el instinto que crea una segunda víctima. Los rescatistas sin protección se meten al mismo hoyo inestable.` },
          { text: `Le dices a Wes que meta el cucharón y le quite la tierra de encima.`, correct: false, fb: `Un cucharón no ve un cuerpo debajo de la tierra, y la vibración de la máquina en el borde puede tumbar la siguiente pared.` },
          { text: `Llamas al 911 y esperas a los bomberos en la camioneta.`, correct: false, fb: `Llama al 911, claro. Pero alguien tiene que congelar la escena y mantener a la gente afuera ahorita mismo.` }
        ],
        explain: `Para la escena, mantén afuera a la gente sin entrenamiento, llama al 911 y apoya al trabajador sepultado desde un lugar protegido.`,
        cite: '1926.651(k)(2)',
        narration: `Decide primero, antes de que enseñemos nada. La pared se desliza en el extremo abierto de la caja. El compañero de Nina está sepultado hasta la cintura, y Nina ya va bajando por la escalera. ¿Qué haces primero?`,
        sb: { visual: 'Imagen fija: zanja en la calle, caja, tierra desplomada en el extremo abierto, Nina en la escalera, Tasha a nivel del suelo con radio.', search: 'trench box ladder', build: 'Storyline: pregunta de escoger una, 1 intento, capas de retroalimentación por opción.' } },

      { type: 'text', heading: 'Tú diriges esta',
        body: [`Sábado del fin de semana de la conexión, Riverside Avenue, 11 pies de profundidad, caja de zanja en su lugar. Andre, el compañero de Nina, se pasó del extremo abierto de la caja para agarrar una conexión.`,
               `Toma las decisiones. El reloj corre con cada una.`],
        narration: `Tú eres Tasha. Es el fin de semana de la conexión en Riverside Avenue. Once pies de profundidad, la caja en su lugar. El compañero de Nina se pasó del extremo abierto de la caja para agarrar una pieza. La pared se viene abajo. Cada decisión cuesta tiempo, y algunas cuestan más que tiempo.` },

      { type: 'scenario', id: 'm8-rescue', title: 'Escenario contra reloj: derrumbe en la conexión',
        intro: `Riverside Avenue, 10:40 a. m. Andre está parcialmente sepultado en el extremo abierto de la caja. Cada decisión cuesta tiempo. Fíjate en el reloj.`,
        clock: { label: 'Minutos desde el derrumbe', unit: 'min', limit: 15, warnAt: 6 },
        start: 'n0',
        narration: `Diez y cuarenta de la mañana. La pared en el extremo abierto de la caja se acaba de deslizar. Andre está sepultado hasta la cintura, consciente, gritando. El reloj empieza ahora.`,
        sb: { visual: 'Escena de Storyline: corte en la calle, caja de zanja, tierra desplomada en el extremo abierto, Andre (hasta la cintura, sin lesiones visibles), Nina en la escalera, Wes en la cabina de la excavadora, bandereros en el cierre de carril. Gráfico de reloj arriba a la derecha.', search: 'trench box street sewer construction; excavator', build: 'Storyline: variable numérica Clock (min) que suma +time en cada decisión; Clock>=6 estado ámbar, >=15 rojo. Finales en capas separadas con Repetir. Registrar SecondVictim (V/F).' },
        nodes: {
          n0: { speaker: 'nina',
            text: `“¡Andre!” Nina va a media escalera dentro de la caja, rumbo al extremo abierto. Wes tiene el cucharón arriba. La compactadora del otro carril sigue golpeando.`,
            choices: [
              { text: `“¡Nina, para! Súbete por la escalera. Wes, baja el cucharón y apágala. Apaguen esa compactadora.” Todos se congelan.`, next: 'n1', tone: 'good', time: 1,
                fb: `Congela la escena. La cara junto al deslave ahora está suelta, y la vibración es lo último que necesita.` },
              { text: `Dejas que Nina vaya. Es la que está más cerca, y está dentro de la caja.`, next: 'second', tone: 'bad', time: 1,
                fb: `La caja protege a quien se queda dentro de ella. Andre está fuera del extremo abierto, y para allá va Nina.` },
              { text: `Le dices a Wes que gire y le quite la tierra de encima a Andre con el cucharón.`, next: 'bucket', tone: 'bad', time: 1,
                fb: `Un cucharón no ve a una persona debajo de la tierra, y una máquina en el borde le pone carga y vibración a una pared que ya falló.` }
            ] },
          second: { speaker: 'nina',
            text: `Nina se baja de la punta de la caja para escarbar con las manos. Otra plancha de la cara se desprende y le atrapa las piernas. Ahora hay dos personas atrapadas.`,
            choices: [
              { text: `Congelas todo ya: todos fuera del hoyo, equipo apagado, llamas al 911 por un rescate en zanja con dos víctimas.`, next: 'n1late', tone: 'ok', time: 3,
                fb: `Evitaste que fueran tres. Dos víctimas es lo que casi siempre deja meterse a ayudar.` }
            ] },
          bucket: { speaker: 'wes',
            text: `Wes acerca las orugas al borde despacio y empieza a girar. El labio del corte se raja bajo las orugas y cae más tierra alrededor de Andre.`,
            choices: [
              { text: `“¡Para! Baja el cucharón y retírate del borde.” Luego apagas la compactadora y llamas al 911.`, next: 'n1late', tone: 'ok', time: 3,
                fb: `Buena reacción. Excavar con máquina cerca de un trabajador sepultado lo deciden rescatistas entrenados, no una cuadrilla en pánico.` }
            ] },
          n1: { speaker: 'tasha',
            text: `Minuto 1. La obra está quieta. Nina está arriba, temblando. Andre está hablando. ¿Quién llama y qué dice?`,
            choices: [
              { text: `Marco llama al 911: "Derrumbe en zanja, un trabajador sepultado hasta la cintura, 11 pies de profundidad, Riverside Avenue en la obra del edificio médico, cierre de carril en el lado este." Alguien va al cierre de carril a recibirlos.`, next: 'n2', tone: 'good', time: 1,
                fb: `"Derrumbe en zanja" pone en marcha al equipo correcto. La profundidad, el lugar y el punto de entrada ahorran minutos.` },
              { text: `Marco llama al 911: "Hay alguien herido en la obra."`, next: 'n2slow', tone: 'ok', time: 3,
                fb: `El despachador le tiene que sacar cada detalle. Di "derrumbe en zanja", la profundidad y exactamente por dónde llegar.` },
              { text: `Llamas primero a la oficina para que decidan cómo reportarlo.`, next: 'n2slow', tone: 'bad', time: 5,
                fb: `Primero el 911, siempre. La oficina se puede enterar un minuto después.` }
            ] },
          n2: { speaker: 'nina',
            text: `Minuto 2. Nina: "¡No nos podemos quedar aquí parados!" Andre está sepultado hasta la cintura y respira con dificultad. Ray y dos ayudantes están agarrando palas.`,
            choices: [
              { text: `"Suelten las palas. Nadie pasa de la caja." Cuenta a la gente: ¿quién está dónde? Luego habla con Andre desde dentro de la caja, sin salir de sus paredes.`, next: 'n3', tone: 'good', time: 2,
                fb: `Ten a todos contados y mantén afuera a los que quieren rescatarlo. Hablarle a Andre lo tranquiliza y te dice que está respirando.` },
              { text: `Dejas que Ray y los ayudantes escarben, pero les dices que tengan cuidado.`, next: 'second', tone: 'bad', time: 1,
                fb: `"Tengan cuidado" no detiene una pared. Ahora están parados en el mismo lugar sin protección donde estaba Andre.` }
            ] },
          n2slow: { speaker: 'nina',
            text: `Minuto 4. Por fin el despachador tiene la dirección. Ray y dos ayudantes están agarrando palas.`,
            choices: [
              { text: `"Suelten las palas. Nadie pasa de la caja." Cuenta a la gente y luego habla con Andre desde detrás de las paredes de la caja.`, next: 'n3', tone: 'good', time: 2,
                fb: `La decisión correcta, unos minutos más tarde de lo que pudo ser.` },
              { text: `Dejas que escarben. Cada segundo cuenta.`, next: 'second', tone: 'bad', time: 1,
                fb: `Cada segundo cuenta, y también cada persona que metes al hoyo.` }
            ] },
          n1late: { speaker: 'tasha',
            text: `Minuto 5. Todo está apagado. Marco está con el 911: "derrumbe en zanja". Tienes que evitar que esto empeore.`,
            choices: [
              { text: `Cuentas a la gente, mantienes a todos fuera del hoyo y lejos de los bordes, y mandas a alguien al cierre de carril a recibir a los rescatistas.`, next: 'n3late', tone: 'good', time: 2,
                fb: `Ahora tú controlas la escena, no la escena a ti.` }
            ] },
          n3: { speaker: 'tasha',
            text: `Minuto 4. Todos están contados. Andre está hablando. ¿Qué le preparas al equipo de rescate antes de que llegue?`,
            choices: [
              { text: `Mantienes el material excavado, el camión y la excavadora lejos del borde. Despejas un paso desde el cierre de carril. Tienes listos la profundidad, el tipo de suelo, el tamaño de la caja y la hora del deslave.`, next: 'n4', tone: 'good', time: 2,
                fb: `Los rescatistas llegan a una escena estable y tranquila, con los datos que necesitan. Eso es lo más importante que puede hacer una cuadrilla.` },
              { text: `Levantas la caja con la excavadora para que los rescatistas tengan espacio.`, next: 'boxmove', tone: 'bad', time: 2,
                fb: `Mover la caja altera las paredes alrededor de un trabajador sepultado. Deja el sistema de protección exactamente donde está.` }
            ] },
          boxmove: { speaker: 'wes',
            text: `Mientras sube la caja, la pared de enfrente suelta una capa de tierra. Ahora Andre está sepultado hasta el pecho, y el equipo de rescate va a tener que estabilizar un hoyo más grande.`,
            choices: [
              { text: `La vuelves a bajar y apagas la máquina. Esperas al equipo de rescate.`, next: 'endbox', tone: 'ok', time: 4,
                fb: `Nadie más quedó sepultado. Pero el rescate ahora es más lento y más difícil.` }
            ] },
          n3late: { speaker: 'tasha',
            text: `Minuto 8. La escena está tranquila. ¿Qué tienes listo para el equipo de rescate?`,
            choices: [
              { text: `Equipo y material excavado lejos del borde, un paso desde el cierre de carril, y la profundidad, el tipo de suelo, el tamaño de la caja y la hora del deslave.`, next: 'endlate', tone: 'good', time: 2,
                fb: `Buena entrega. Esta se perdió en los primeros minutos.` }
            ] },
          n4: { speaker: 'marco',
            text: `Minuto 8. La unidad de bomberos y el equipo de rescate en zanjas llegan al cierre de carril. El jefe de batallón pregunta: "¿Qué tenemos?"`,
            choices: [
              { text: `"Un trabajador, Andre, sepultado hasta la cintura en el extremo abierto del lado este de la caja, consciente. Once pies de profundidad, arena tipo C y relleno, agua a unos nueve pies. Se derrumbó a las 10:40. Todos los demás están contados. El equipo está apagado."`, next: 'endgood', tone: 'good', time: 1,
                fb: `Claro, corto y con todo lo que necesitan para planear el rescate. Después te haces a un lado y los dejas trabajar.` },
              { text: `"Está allá abajo. Apúrense."`, next: 'endok', tone: 'ok', time: 3,
                fb: `Lo van a sacar, pero se tardaron tres minutos en averiguar lo que tú ya sabías.` }
            ] },
          endgood: { end: true, outcome: 'good', title: 'Una víctima, una escena tranquila, un rescate rápido',
            text: `Nadie más se metió. La máquina y la compactadora se pararon. El 911 oyó "derrumbe en zanja" en el primer minuto, y el equipo de rescate llegó a una escena estable con los datos. Andre se va al hospital, y luego se va a su casa. Así debe verse la respuesta a un derrumbe.`, cite: '1926.651(k)(2)' },
          endok: { end: true, outcome: 'ok', title: 'Escena segura, entrega lenta',
            text: `Mantuviste una sola víctima, y eso es lo más importante que hiciste en todo el día. La entrega costó tiempo. La próxima vez ten la profundidad, el suelo, el tamaño de la caja y la hora del deslave listos para decirlos de corrido.`, cite: '1926.651(k)(2)' },
          endlate: { end: true, outcome: 'ok', title: 'Andre salió. Los primeros minutos se escaparon.',
            text: `El equipo de rescate sacó a Andre. Pero el arranque fue un desorden: alguien o algo fue hacia el hoyo antes de congelar la escena. "Todos afuera, máquinas apagadas" tienen que ser tus primeras palabras.`, cite: '1926.651(k)(2)' },
          endbox: { end: true, outcome: 'bad', title: 'Se movió el sistema de protección',
            text: `Levantar la caja alrededor de un trabajador sepultado le echó otra pared encima. Nunca muevas el sistema de protección durante un rescate. Congela la escena y deja que el equipo de rescate en zanjas la estabilice.`, cite: '1926.652(g)(1)(iii)' }
        } },

      { type: 'callout', variant: 'tip', title: 'Lo que tuvo en común la mejor respuesta',
        body: [`"Todos afuera, máquinas apagadas" en los primeros diez segundos. Al 911 se le dijo "derrumbe en zanja" con la profundidad y el lugar.`,
               `Gente contada. Nadie pasó de la caja. Una escena tranquila y los datos listos para el equipo de rescate.`],
        narration: `Fíjate en la respuesta que salió bien. Nada heroico. Todos afuera y máquinas apagadas en los primeros diez segundos. Una llamada al nueve once con las palabras "derrumbe en zanja", la profundidad y el lugar. Gente contada. Nadie pasó de la caja. Una escena tranquila esperando a la gente entrenada para sacarlo.` },

      { type: 'process', title: 'Los primeros cinco minutos',
        steps: [
          { title: '1. Congela la escena', body: `"Todos afuera, nadie entra." Para la excavadora, la compactadora, los camiones, todo lo que haga temblar el suelo.` },
          { title: '2. Llama al 911', body: `Di "derrumbe en zanja". Da el número de sepultados, la profundidad, la dirección y el punto exacto de entrada. Manda a alguien a recibir a los rescatistas.` },
          { title: '3. Cuenta a la gente', body: `¿Quién estaba en el hoyo? ¿Quién está afuera? Todos los demás salen de la zanja por la escalera, dentro del área protegida.` },
          { title: '4. Haz contacto, desde la protección', body: `Háblale al trabajador sepultado desde dentro de la caja o desde arriba. No te salgas de la protección para alcanzarlo.` },
          { title: '5. Prepárate para el equipo de rescate', body: `Material excavado, equipo y camiones lejos del borde. Ten listos la profundidad, el tipo de suelo, el sistema de protección y la hora del deslave.` }
        ],
        narration: `Cinco pasos, en orden. Congela la escena. Llama al nueve once y di derrumbe en zanja. Cuenta a la gente y saca a todos los demás por la escalera. Háblale al trabajador sepultado desde un lugar protegido. Y prepara la escena para la gente entrenada para escarbar.`,
        sb: { visual: 'Cinco tarjetas numeradas con íconos: mano de alto, teléfono, conteo de personas, globo de diálogo, tabla con clip.', search: 'stop hand icon; phone icon; clipboard', build: 'Rise: bloque Process, 5 pasos + tarjeta de resumen.' } },

      { type: 'stats',
        items: [
          { value: 'Más de 3,000 lb', label: 'lo que puede pesar una yarda cúbica de tierra, más o menos un carro compacto', source: 'NIOSH Science Bulletin, Preventing Trenching Fatalities (2019)' },
          { value: 'En cualquier momento', label: 'una zanja se puede derrumbar, incluso justo después del primer deslave', source: 'NIOSH Trenching and Excavation Safety' },
          { value: '0', label: 'compañeros sin entrenamiento que deberían meterse al hoyo a escarbar', source: '29 CFR 1926.651(k)(2): sacar a los trabajadores expuestos' }
        ],
        note: `No puedes quitarle un carro de encima a alguien con una pala. Los rescatistas entrenados primero apuntalan el hoyo y luego escarban.`,
        narration: `Por esto falla el instinto de escarbar con las manos. Una yarda cúbica de tierra puede pesar más de tres mil libras. Eso es un carro compacto. Y una zanja que se acaba de derrumbar se puede volver a derrumbar en cualquier momento. Los equipos de rescate entrenados apuntalan el hoyo antes de que nadie escarbe. Tu cuadrilla no tiene ese equipo. Así que tu cuadrilla se queda afuera.`,
        sb: { visual: 'Tres mosaicos de datos; el primero pone un cubo de tierra junto a la silueta de un carro compacto.', search: 'compact car silhouette; soil cube', build: 'Rise: bloque Statement de tres columnas; fuentes en los pies de foto.' } },

      { type: 'continue', label: 'El plan antes del derrumbe' },

      { type: 'text', heading: 'El plan antes de que alguien entre',
        body: [`El rescate empieza antes del primer cucharón. Cada excavación lleva un plan de emergencia corto, y la cuadrilla lo conoce desde la reunión de arranque.`,
               `Quién llama, qué dice, quién recibe a los rescatistas, qué equipo de rescate en zanjas cubre esta dirección y cómo llegan.`],
        narration: `Todo lo que hiciste más rápido en la respuesta buena, lo hiciste más rápido porque estaba planeado. Cada excavación lleva un plan de emergencia corto. Quién llama. Qué dice. Quién recibe a los rescatistas. Qué equipo de rescate en zanjas cubre de verdad esta dirección. Y cómo llegan al hoyo.` },

      { type: 'accordion',
        items: [
          { title: 'Contactos de rescate', body: `El 911 más la dirección de la obra y el punto de entrada, a la vista de la cuadrilla. Los números de Marco y de Jordan. En la reunión de arranque se nombra quién llama.` },
          { title: 'Equipo de rescate en zanjas más cercano', body: `No todos los departamentos de bomberos hacen rescate técnico en zanjas. Antes del trabajo, llama a la línea que no es de emergencia: quién responde en esta dirección y cuánto tarda.` },
          { title: 'Acceso para los rescatistas', body: `Un paso libre desde la calle o el portón hasta la excavación. Una persona nombrada para recibirlos. Camiones y material excavado fuera de ese paso.` },
          { title: 'Equipo de rescate para aire peligroso', body: `Donde existe o se puede formar una atmósfera peligrosa, el equipo de rescate, como aparatos de respiración, arnés y cuerda o una camilla canasta, está listo en la excavación y atendido cuando se usa. <cite>1926.651(g)(2)(i)</cite>` },
          { title: 'Lista de apagado', body: `Lo que se apaga cuando alguien grita "derrumbe": excavadora, compactadora, bailarina, bombas del otro lado, el tráfico en el carril cerrado.` }
        ],
        narration: `Abre cada una. Contactos. El equipo de rescate en zanjas que de verdad cubre tu dirección. Acceso para los rescatistas. Equipo de rescate donde el aire puede ser peligroso. Y la lista de apagado: todo lo que se apaga en el segundo en que alguien grita derrumbe.`,
        sb: { visual: 'Acordeón con íconos: teléfono, camión de bomberos, camino, aparato de respiración, interruptor de corriente.', search: 'fire rescue truck; gas detector', build: 'Rise: bloque Accordion (5 elementos). Refleja la ayuda de trabajo del plan de emergencia para derrumbes.' } },

      { type: 'cards', title: '¿Mito o verdad de campo?', mode: 'myth',
        cards: [
          { front: `"Si nada más le llega a la cintura, lo podemos sacar con palas."`, back: `La tierra alrededor de un trabajador sepultado pesa mucho y está apretada, y la pared junto al deslave está suelta. Los que escarban sin entrenamiento se meten al mismo hoyo. Congela la escena y pide rescate en zanjas.`, verdict: 'myth', cite: '1926.651(k)(2)' },
          { front: `"Con la excavadora lo sacamos más rápido."`, back: `Un cucharón no ve a una persona debajo de la tierra, y una máquina en el borde carga y sacude una pared que acaba de fallar. Las máquinas se quedan paradas hasta que decidan los rescatistas entrenados.`, verdict: 'myth' },
          { front: `"Dentro de la caja es el lugar más seguro para hablarle."`, back: `Cierto, si él está junto a la caja. La caja protege a quien se queda dentro de sus paredes. Pasando el extremo abierto, no protege a nadie.`, verdict: 'truth', cite: '1926.652(g)(1)(iii)' },
          { front: `"El 911 sabe dónde estamos."`, back: `El despacho sabe una dirección. No sabe cuál cierre de carril, cuál punta de la zanja, ni que es un derrumbe, a menos que tú lo digas. Manda a alguien a recibirlos.`, verdict: 'myth' }
        ],
        narration: `Voltea cada tarjeta. Primero decide, mito o verdad de campo, y luego revisa.`,
        sb: { visual: 'Tarjetas que se voltean: frase al frente, sello de MITO / VERDAD DE CAMPO atrás.', search: 'firefighter trench rescue', build: 'Rise: cuadrícula de Flashcards (4 tarjetas) con la etiqueta del veredicto atrás.' } },

      { type: 'callout', variant: 'field-check', title: 'Revisión en campo',
        body: `Para la excavación que tienes abierta ahorita: ¿quién responde a un derrumbe en zanja en esa dirección y cuánto tarda en llegar?`,
        input: true,
        narration: `Piensa en la excavación que tienes abierta ahorita. Si se derrumbara en este minuto, ¿quién llega? ¿Hacen rescate en zanjas? ¿Cuánto tardan en estar parados junto a tu hoyo? Si no lo sabes, esa es tu primera llamada de esta semana.` },

      { type: 'continue', label: 'Conversaciones con la cuadrilla' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm8-l2', title: 'Conversaciones con la cuadrilla', minutes: 12, blocks: [
      { type: 'text', heading: 'Casi todos los derrumbes empiezan con una conversación',
        body: [`"Vamos atrasados." "Nunca hemos tenido un derrumbe." "Es nada más un minuto."`,
               `Vas a oír las tres este mes. Aquí van dos, y tú escoges qué decir.`],
        narration: `Casi todos los derrumbes empiezan mucho antes de que se mueva la pared. Empiezan con una conversación. Vamos atrasados. Nunca hemos tenido un derrumbe. Es nada más un minuto. Vas a oír cada una de esas este mes. Vamos a practicar dos.` },

      { type: 'dialogue', title: 'Viernes, 3:30 p. m.: la ventana del permiso',
        lines: [
          { speaker: 'marco', text: `La ciudad nos dio un solo fin de semana para el cierre de carril. Si la conexión no queda lista el domingo en la noche, la siguiente ventana es en seis semanas.` },
          { speaker: 'marco', text: `La segunda caja de zanja está atorada en un camión en otro condado. ¿Podemos hacer los últimos 20 pies con una sola caja y hacer talud en lo demás?` },
          { speaker: 'tasha', text: `Un talud en tipo C a 11 pies necesita unos 37 pies de ancho arriba. Tenemos un carril.` },
          { speaker: 'marco', text: `Pues hazlo funcionar. Tú eres la persona competente.` }
        ],
        narration: `Viernes en la tarde. Marco tiene un problema real: un solo fin de semana de la ciudad, y la segunda caja está atorada en un camión. Escucha cómo lo plantea.`,
        sb: { visual: 'Diálogo: Marco y Tasha en la oficina móvil de la obra con el plano de la calle en la mesa.', search: 'construction superintendent site trailer plans', build: 'Rise: diálogo como diapositiva de Storyline con poses de personajes; el botón Siguiente muestra cada línea.' } },

      { type: 'scenario', id: 'm8-talk-pressure', title: 'Tu turno: la ventana del permiso',
        intro: `Marco: "Pues hazlo funcionar. Tú eres la persona competente." ¿Qué le dices?`,
        start: 'n0',
        narration: `Marco está esperando. Escoge qué le dices.`,
        sb: { visual: 'Storyline: avatar de Marco (preocupado), tres opciones en globos de diálogo; capas de respuesta.', search: 'n/a (character avatars)', build: 'Storyline: conversación con ramificaciones, 2 decisiones, termina en capas de resultado.' },
        nodes: {
          n0: { speaker: 'marco',
            text: `"Pues hazlo funcionar. Tú eres la persona competente."`,
            choices: [
              { text: `"Lo soy, y por eso no voy a meter a nadie en 11 pies de tipo C sin un sistema que sirva. Esto sí sirve: ponemos los primeros 20 pies con nuestra caja, y yo llamo a la renta para pedir una segunda caja o puntales hidráulicos con datos tabulados para 11 pies."`, next: 'n1', tone: 'good',
                fb: `Le dijiste que no al plan inseguro y que sí al calendario, en la misma frase. Con ese argumento Marco puede trabajar.` },
              { text: `"Está bien. Hacemos talud en lo que se pueda y nos apuramos."`, next: 'endbad', tone: 'bad',
                fb: `"Lo que se pueda" en un carril de 24 pies es una pared vertical con un talud arriba. Apurarse no ayuda cuando la pared se viene.` },
              { text: `"Ese no es mi problema. Háblale a Jordan."`, next: 'n1weak', tone: 'ok',
                fb: `Jordan puede ayudar, pero acabas de regalar la autoridad que te dio el trabajo, y Marco sigue sin plan.` }
            ] },
          n1weak: { speaker: 'marco',
            text: `"Jordan está en otra obra hasta el lunes. Necesito una respuesta ya."`,
            choices: [
              { text: `"Entonces esta es mi respuesta: nadie pasa de la caja. Ponemos lo que cubre la caja y hoy en la noche consigo apuntalamiento para 11 pies."`, next: 'n1', tone: 'good',
                fb: `De vuelta en el camino. La próxima vez empieza con el plan.` }
            ] },
          n1: { speaker: 'marco',
            text: `"¿Y si para el sábado no llega nada?"`,
            choices: [
              { text: `"Entonces paramos donde termina la caja, y yo misma hablo con la ciudad. Un derrumbe cierra esta calle mucho más de seis semanas."`, next: 'endgood', tone: 'good',
                fb: `Nombraste el verdadero riesgo para el calendario. Un derrumbe trae una investigación, una calle cerrada y una cuadrilla vacía.`, cite: '1926.652(a)(1)' },
              { text: `"Entonces lo hablamos el sábado."`, next: 'endok', tone: 'ok',
                fb: `El sábado en la mañana, con el carril cerrado, es el peor momento para empezar esa conversación.` }
            ] },
          endgood: { end: true, outcome: 'good', title: 'Ningún hoyo inseguro, y un plan',
            text: `Marco hace dos llamadas. La renta tiene una caja con datos tabulados para 12 pies en tipo C, en la obra a las 6 a. m. del sábado. La presión no se fue. Se dirigió a una solución.`, cite: '1926.652(c)(2)' },
          endok: { end: true, outcome: 'ok', title: 'El no correcto, sin fecha límite',
            text: `Mantuviste la regla, pero dejaste la decisión más difícil para el peor momento. Decide ahora dónde se para, mientras todavía hay tiempo de conseguir otra caja.` },
          endbad: { end: true, outcome: 'bad', title: 'Talud en el papel, vertical en la calle',
            text: `En tipo C, a 11 pies de profundidad, necesitas 1½:1 hasta abajo, unos 37 pies de ancho arriba. En un carril, estarías parado junto a una pared casi vertical. Cualquiera que pase de la caja necesita un sistema de protección.`, cite: '1926.652(b)(1)' }
        } },

      { type: 'dialogue', title: 'Reunión del lunes: "nunca nos ha pasado"',
        lines: [
          { speaker: 'ray', text: `Veintiocho años. Nunca hemos tenido un derrumbe. Ni una vez.` },
          { speaker: 'ray', text: `Este lateral tiene cinco pies y medio en arcilla buena. La caja tarda una hora en ponerse. Entramos y salimos en dos.` },
          { speaker: 'dee', text: `Entonces, ¿necesitamos la caja o no?` }
        ],
        narration: `Reunión de arranque del lunes. Ray lo dice como siempre, y Dee está viendo qué haces tú con eso.`,
        sb: { visual: 'Diálogo: reunión junto al lateral pluvial, Ray con los brazos cruzados, Dee mirando a Tasha.', search: 'construction crew morning huddle', build: 'Rise: diálogo / diapositiva de Storyline, Siguiente muestra las líneas.' } },

      { type: 'scenario', id: 'm8-talk-never', title: 'Tu turno: "nunca hemos tenido un derrumbe"',
        intro: `Dee hizo la pregunta en voz alta. Todos te están mirando.`,
        start: 'n0',
        narration: `Dee lo preguntó en voz alta. Toda la cuadrilla te está mirando. Escoge qué dices.`,
        sb: { visual: 'Storyline: Ray (resistencia), Dee (preocupada), tres opciones en globos de diálogo.', search: 'n/a (character avatars)', build: 'Storyline: conversación con ramificaciones, 2 decisiones, capas de resultado.' },
        nodes: {
          n0: { speaker: 'ray',
            text: `"Veintiocho años y nunca nos ha pasado."`,
            choices: [
              { text: `"Ray, tú llevas haciendo esto más tiempo del que yo tengo de vida, y gracias a ti nadie se ha lastimado. A cinco pies y medio necesitamos protección, así que usemos tu hora: Wes pone la caja mientras tú acomodas el tubo."`, next: 'n1', tone: 'good',
                fb: `Respetaste su historial y aun así mantuviste la regla. Darle a Ray un trabajo en la solución hace que el plan también sea suyo.`, cite: '1926.652(a)(1)' },
              { text: `"La regla son cinco pies. Fin de la discusión."`, next: 'n1cold', tone: 'ok',
                fb: `Correcto, y Ray oye "la nueva persona competente cree que soy un imprudente". Ganas esta y pierdes la próxima, la que no te va a contar.` },
              { text: `"Ray tiene razón, es arcilla buena. Nada más apúrense."`, next: 'endbad', tone: 'bad',
                fb: `Dee acaba de aprender que la regla es lo que diga el que tiene más antigüedad.` }
            ] },
          n1cold: { speaker: 'ray',
            text: `Ray se encoge de hombros. "Tú mandas, jefa." Pone la caja, y lo hace despacio.`,
            choices: [
              { text: `Después de la reunión, buscas a Ray a solas: "Necesito tus ojos en esta tierra más que los de nadie. Dime qué ves."`, next: 'endok', tone: 'good',
                fb: `Buena reparación. La regla se mantuvo; ahora la relación también tiene una oportunidad.` }
            ] },
          n1: { speaker: 'ray',
            text: `"Está bien. Pero es arcilla buena." Dee sigue escuchando.`,
            choices: [
              { text: `"Puede ser. Pero en el lado norte está excavado en relleno viejo, y la compactadora ha estado trabajando toda la mañana. Les voy a enseñar a los dos cómo lo reviso."`, next: 'endgood', tone: 'good',
                fb: `Convertiste la discusión en una lección: el suelo previamente removido y la vibración bajan la arcilla del tipo A.` },
              { text: `"No importa. La caja va."`, next: 'endok', tone: 'ok',
                fb: `Cierto, y una oportunidad perdida de enseñarle a Dee por qué.` }
            ] },
          endgood: { end: true, outcome: 'good', title: 'La regla se mantuvo, la cuadrilla está de acuerdo',
            text: `La caja está puesta a las 7:40. Ray le cuenta a Dee de la arcilla que "nunca se mueve" en una obra del 2009. "Nunca nos ha pasado" es un historial. No es un sistema de protección.`, cite: '1926.652(a)(1)' },
          endok: { end: true, outcome: 'ok', title: 'La regla se mantuvo',
            text: `La caja se puso, y eso es lo que más importa. Cómo lo dijiste decide si Ray te avisa la próxima vez que algo se vea mal.` },
          endbad: { end: true, outcome: 'bad', title: 'El historial se vuelve la regla',
            text: `Dee se mete a cinco pies y medio de zanja sin protección. Todas las cuadrillas que tuvieron un derrumbe nunca habían tenido uno, hasta que lo tuvieron. A 5 pies o más, la protección es obligatoria, a menos que sea roca estable.`, cite: '1926.652(a)(1)' }
        } },

      { type: 'callout', variant: 'tip', title: 'Lo que funcionó en las dos conversaciones',
        body: `Primero respeto. Luego la regla, dicha claramente. Luego una solución que mantenga el trabajo avanzando, y un papel en ella para quien está poniendo resistencia.`,
        narration: `¿Qué funcionó en las dos conversaciones? Primero respeto. Luego la regla, dicha claramente. Luego una solución que mantenga el trabajo avanzando y, si se puede, un papel en esa solución para quien está poniendo resistencia.` },

      { type: 'toolbox', id: 'm8-toolbox', title: 'Arma tu charla de seguridad: cinco minutos antes de que alguien entre',
        stories: [
          { id: 'wes', label: `Wes y la arcilla buena`, text: `Hace quince años Wes vio cómo una zanja de siete pies en "arcilla buena" se vino abajo con un hombre adentro. Sobrevivió porque los bomberos escarbaron mucho tiempo. Wes dice que nadie vio una grieta antes.` },
          { id: 'andre', label: `Andre en el extremo abierto`, text: `El fin de semana de la conexión, Andre se pasó del extremo abierto de la caja por una pieza. La pared le cayó hasta la cintura. Llegó a su casa porque nadie más se metió a sacarlo.` },
          { id: 'ray', label: `El minuto de Ray`, text: `Ray se salió de la caja para agarrar una pieza, "nada más un minuto". Segundos después de que se volvió a meter, la pared contra la que estaba parado se deslizó. Nadie se lastimó. Fue suerte.` }
        ],
        hazards: [
          { id: 'outside', label: 'Fuera de la protección', text: `La caja o el apuntalamiento solo te protegen adentro. Pasando el extremo abierto, arriba de la caja o en el hueco de atrás, estás en una zanja sin protección.` },
          { id: 'edge', label: 'Lo que está en el borde', text: `Material excavado, tubo y máquinas se quedan por lo menos a 2 pies del borde, o detrás de un retén. El peso en el labio empuja la pared hacia adentro.` },
          { id: 'signs', label: 'Señales de que el suelo se mueve', text: `Grietas, abombamiento, desprendimiento, agua que se filtra, tierra que se cae de la cara. Si lo ves, te sales y me llamas. Sin discusión.` },
          { id: 'rescue', label: 'Si se derrumba', text: `Nadie se mete a sacar a nadie. Máquinas apagadas, todos afuera, llama al 911 y di "derrumbe en zanja". El equipo de rescate es el que escarba.` }
        ],
        commitments: [
          { id: 'c1', label: 'Quédate dentro de la protección', text: `A partir de hoy: nadie trabaja pasando la punta de la caja ni arriba de ella. Si el trabajo está allá, primero movemos la caja o extendemos la protección.` },
          { id: 'c2', label: 'Afuera a la primera señal', text: `A partir de hoy: quien vea una grieta, un abombamiento o agua saliendo por la pared dice "afuera" y todos se salen. Yo te respaldo siempre.` },
          { id: 'c3', label: 'Congela, no escarbes', text: `A partir de hoy: si algo se derrumba, máquinas apagadas, todos afuera, 911. Nadie se mete.` },
          { id: 'c4', label: 'Borde despejado', text: `A partir de hoy: material excavado, tubo y máquinas se quedan a 2 pies de cada borde. Si ves algo más cerca, muévelo o llámame.` }
        ],
        narration: `Arma tu propia charla de cinco minutos. Escoge una historia, un peligro y un compromiso, y la herramienta la escribe. Léela en voz alta una vez antes de darla en la reunión de arranque.`,
        sb: { visual: 'Tres columnas de botones de opción; el guion aparece en una tabla con clip con botón para copiar.', search: 'toolbox talk construction crew trench', build: 'Storyline: tres grupos de escoger una → variables de texto Story, Hazard, Commitment; la capa del guion las concatena. Alternativa en Rise: descargar plantilla.' } },

      { type: 'continue', label: 'El casi accidente de Ray' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm8-l3', title: 'El casi accidente de Ray y parar el trabajo', minutes: 10, blocks: [
      { type: 'text', heading: 'Ray pidió contar esta',
        body: `Todo el curso has visto a Ray presionar: "la arcilla aguanta", tubo fuera de la caja, sin caja a cinco pies y medio. Este es el miércoles después de la lluvia, en sus palabras.`,
        narration: `Desde el módulo uno has visto a Ray presionar. La arcilla aguanta. Tubo fuera de la caja. Sin caja a cinco pies y medio. Este es el miércoles después de la lluvia. Ray pidió contarlo él mismo.` },

      { type: 'story', id: 'm8-ray-story', speaker: 'ray',
        chapters: [
          { title: 'Miércoles, 9:15 a. m.', icon: 'hardhat',
            text: `Lateral pluvial, la caja está puesta. Nina está poniendo tubo adentro. Necesito un cople, y la cubeta de piezas está justo pasando el extremo abierto de la caja.` },
          { title: 'Nada más un minuto', icon: 'clock',
            text: `Me salgo pasando la punta. Lo he hecho mil veces. Agarro el cople, me volteo, me vuelvo a meter a la caja.`,
            choice: { question: `¿Dónde se debió haber parado esto?`,
              options: [
                { text: `Antes del turno: las piezas acomodadas dentro de la caja, y nadie trabaja pasando sus puntas.`, best: true, fb: `Sí. Pon el material donde está la protección, y el "nada más un minuto" nunca pasa.` },
                { text: `Cuando Ray se salió, alguien debió decir "sal de ahí".`, fb: `También sí. Cualquiera de la cuadrilla lo puede decir, y la persona competente lo respalda.` },
                { text: `No había que pararlo. Fue rápido.`, fb: `Rápido es apostar a que la pared escoja otro minuto.` }
              ] } },
          { title: 'La pared', icon: 'alert',
            text: `Llevo como dos segundos de vuelta en la caja cuando la cara contra la que estaba parado se suelta. Se desliza justo donde estaban mis botas. Nina lo vio. Nadie se lastimó. Lo digo claro: fue suerte, nada más.` },
          { title: 'Nunca nos había pasado', icon: 'count',
            text: `Veintiocho años sin un derrumbe. Lo decía como si fuera habilidad. No lo era. Nunca me había caído uno encima. Eso es diferente.` },
          { title: 'Lo que hago ahora', icon: 'check',
            text: `Las piezas van en la caja. Nadie pasa de las puntas, y yo primero. Y cuando Tasha dice "afuera", estamos afuera, y yo soy el primero en subir la escalera.` }
        ],
        narration: `Escucha a Ray contarlo. Cuando te llegue la pregunta, decide dónde lo habrías parado tú.`,
        sb: { visual: 'Tarjetas de capítulo con íconos; ilustración del capítulo 3: tierra desplomada en el extremo abierto de la caja, Ray dentro de la caja, Nina mirando, nadie lastimado.', search: 'trench box open end pipe laying', build: 'Rise: bloque Process narrado con la voz de Ray; la decisión del capítulo 2 como capa de escoger una en Storyline.' } },

      { type: 'quote', speaker: 'ray', mood: 'serious',
        text: `Cuando Tasha dice "afuera", estamos afuera. Yo soy el primero en subir la escalera.`,
        narration: `Cuando Tasha dice afuera, estamos afuera. Y yo soy el primero en subir la escalera.` },

      { type: 'text', heading: 'Tu autoridad para pararlo',
        body: [`Una persona competente identifica los peligros existentes y previsibles, y tiene la autoridad para tomar medidas correctivas inmediatas para eliminarlos. <cite>1926.650(b)</cite>`,
               `Cuando ves señales de un posible derrumbe, de una protección que falla o de aire peligroso, la cuadrilla sale hasta que se corrija. <cite>1926.651(k)(2)</cite>`],
        narration: `De aquí viene tu autoridad. La norma define a la persona competente como alguien que puede identificar los peligros existentes y previsibles y que tiene la autoridad para tomar medidas correctivas inmediatas. Y cuando ves señales de un derrumbe, de un sistema de protección que falla o de aire peligroso, la cuadrilla sale hasta que se corrija. No es una sugerencia. Es tu trabajo.` },

      { type: 'sort', id: 'm8-stopwork', title: '¿Parar ya o corregir y seguir?',
        prompt: `Toca cada situación y luego toca lo que haces.`,
        buckets: [
          { id: 'stop', label: 'Todos afuera ya', hint: 'Señales de derrumbe, protección que falla, aire peligroso' },
          { id: 'fix', label: 'Corrígelo, el trabajo sigue', hint: 'Problema real, nadie expuesto todavía a un derrumbe' }
        ],
        items: [
          { text: `Se abre una grieta paralela al borde, a 3 pies hacia atrás, después de que pasó el camión de volteo`, bucket: 'stop', fb: `Una grieta de tensión es señal de que la pared se puede estar moviendo. Todos afuera, y luego averiguas.` },
          { text: `Se filtra agua por la cara y el fondo se está poniendo blando`, bucket: 'stop', fb: `El agua que se filtra cambia el suelo y el riesgo. Afuera hasta que esté controlada y se vuelva a clasificar el suelo.` },
          { text: `La caja se movió y hay un hueco nuevo detrás de ella`, bucket: 'stop', fb: `El sistema de protección muestra señales de falla. Afuera hasta que se reacomode y se resuelva el hueco.` },
          { text: `El medidor de gases da alarma de bajo oxígeno en el lado del pozo de visita`, bucket: 'stop', fb: `Atmósfera peligrosa: afuera, ventila y vuelve a medir antes de que alguien regrese.` },
          { text: `El montón de material excavado se va acercando al borde, pero todavía está a 3 pies`, bucket: 'fix', fb: `Pídele a Wes que lo retire ya. Mantenlo por lo menos a 2 pies del borde.` },
          { text: `La escalera en la caja solo sobresale 2 pies arriba del nivel del suelo`, bucket: 'fix', fb: `Cámbiala por una escalera que sobresalga 3 pies arriba del descanso. Nadie sube hasta que esté hecho.` }
        ],
        narration: `No todo es un momento de todos afuera. Algunas cosas se corrigen mientras el trabajo sigue. Clasifica estas.`,
        sb: { visual: 'Seis tarjetas de situación con íconos pequeños de zanja; dos grupos (rojo AFUERA YA, ámbar CORRÍGELO).', search: 'trench crack; gas detector', build: 'Storyline: arrastrar y soltar, 2 zonas de destino, capa de retroalimentación por elemento. Alternativa en Rise: actividad Sorting.' } },

      { type: 'reflect', id: 'm8-gut-stop',
        prompt: `Pregúntate: ¿a quién de tu cuadrilla te costaría más decirle "afuera", y qué le dirías?`,
        placeholder: `Escribe el nombre (solo para ti) y la primera frase que le dirías.`,
        narration: `Pregúntate. Es privado, nadie lo califica. ¿A quién de tu cuadrilla te costaría más decirle "afuera"? Escribe la primera frase que de verdad le dirías.` },

      { type: 'commitment', id: 'm8-commit', title: 'Tu tarjeta de compromiso',
        prompt: `¿Qué vas a decir o hacer diferente la próxima vez que alguien diga "nunca hemos tenido un derrumbe"?`,
        examples: [
          `Nadie trabaja pasando la punta de la caja. Las piezas y el tubo se acomodan adentro.`,
          `Antes del primer cucharón, voy a confirmar qué equipo de rescate en zanjas cubre nuestra dirección.`,
          `Cuando digo "afuera", yo subo la escalera al último y nadie discute hasta que todos estén arriba.`,
          `Voy a contestar el "nunca nos ha pasado" con respeto, la regla y una solución que nos mantenga avanzando.`
        ],
        narration: `Escribe un compromiso. Que sea algo que de verdad vas a hacer, en una zanja real, esta semana.`,
        sb: { visual: 'Lienzo de tarjeta de compromiso con el logo de Upchurch, el texto del participante y la fecha; descarga en PNG.', search: 'n/a (generated card)', build: 'Storyline: entrada de texto → variable Commitment que se muestra en la capa de la tarjeta; la versión LMS ofrece descarga en PNG.' } },

      { type: 'download', title: 'Plan de emergencia para derrumbes',
        desc: `Una página por excavación: quién llama, qué dice, quién recibe a los rescatistas, el equipo de rescate en zanjas, la lista de apagado. Incluye lleno el de la conexión de Riverside.`,
        file: 'jobaids/cave-in-emergency-plan.html', pdf: 'jobaids/pdf/cave-in-emergency-plan.pdf',
        narration: `Este es el plan que lleno para cada excavación. Una página. La segunda página es la conexión de Riverside, ya llena, para que veas cómo se ve bien hecho.` },
      { type: 'download', title: 'Guiones para parar el trabajo',
        desc: `Respuestas palabra por palabra para la presión del calendario, el "nunca hemos tenido un derrumbe" y el "es nada más un minuto".`,
        file: 'jobaids/stop-work-scripts.html', pdf: 'jobaids/pdf/stop-work-scripts.pdf',
        narration: `Y los guiones. Palabra por palabra, para las tres presiones que más vas a oír.` },

      { type: 'callout', variant: 'monday', title: 'Para el lunes',
        body: `Llena el plan de emergencia para derrumbes de una excavación abierta, incluido qué equipo de rescate en zanjas cubre esa dirección. Lee los primeros cinco minutos en voz alta en la reunión de arranque.`,
        narration: `Esto es para tu lunes. Escoge una excavación abierta. Llena el plan de emergencia y averigua qué equipo de rescate en zanjas cubre de verdad esa dirección. Luego lee los primeros cinco minutos en voz alta en la reunión de arranque. Todos los deben saber antes de necesitarlos.` }
    ] }
  ],

  kc: { title: 'Repaso de conocimientos: rescate, presión y parar el trabajo', questions: [
    { question: `Una pared se desliza y sepulta a un tubero hasta la cintura. Dos ayudantes agarran palas. ¿Qué haces primero?`,
      options: [
        { text: `Los detienes, sacas a todos, apagas el equipo y la vibración, y llamas al 911 por un derrumbe en zanja.`, correct: true, fb: `Sí. Mantén una sola víctima y pon en camino a los rescatistas entrenados.` },
        { text: `Dejas que escarben con cuidado mientras alguien llama al 911.`, correct: false, fb: `Los que escarban sin entrenamiento están parados en el mismo hoyo inestable.` },
        { text: `Haces que la excavadora le quite la tierra de encima.`, correct: false, fb: `Las máquinas se quedan apagadas. Un cucharón no ve a una persona sepultada y le pone carga a una pared que ya falló.` }
      ],
      explain: `Congela la escena, mantén a todos afuera, llama al 911 y di "derrumbe en zanja".`, cite: '1926.651(k)(2)' },
    { question: `¿Qué DOS cosas deben estar en el plan de emergencia de una excavación antes de empezar el trabajo? (Selecciona todas las que apliquen.)`, multi: true,
      options: [
        { text: `Qué equipo de rescate en zanjas cubre la dirección, y cómo llegan los rescatistas a la excavación.`, correct: true, fb: `Sí.` },
        { text: `Equipo de rescate listo y atendido donde se podría formar una atmósfera peligrosa.`, correct: true, fb: `Sí. Esa está en la norma.` },
        { text: `Una lista de trabajadores de la cuadrilla entrenados para sacar a mano a un compañero sepultado.`, correct: false, fb: `Escarbar a mano sin entrenamiento crea segundas víctimas. Eso no es un plan.` }
      ],
      explain: `Planea la llamada, los rescatistas, el acceso y el equipo de rescate antes de que alguien entre.`, cite: '1926.651(g)(2)(i)' },
    { question: `Marco: "Perdemos el permiso de la ciudad si no terminamos el domingo. Sáltate la caja en los últimos 20 pies." Tú eres la persona competente. ¿Cuál es la mejor respuesta?`,
      options: [
        { text: `"Nadie pasa de la caja. Así seguimos avanzando: consigo apuntalamiento o una segunda caja aprobada para esta profundidad y este suelo."`, correct: true, fb: `Mantén la regla y ofrece una solución que proteja el calendario.` },
        { text: `"Está bien, pero solo los que tienen experiencia pasan de la caja."`, correct: false, fb: `La experiencia no detiene una pared.` },
        { text: `"Eso no me toca a mí decidirlo."`, correct: false, fb: `La autoridad para tomar medidas correctivas inmediatas es justo lo que te toca.` }
      ],
      explain: `Una persona competente tiene autorización para tomar medidas correctivas inmediatas. Úsala, y trae una solución.`, cite: '1926.650(b)' },
    { question: `Durante el turno ves una grieta de tensión nueva a lo largo del borde, y la caja se movió. ¿Qué exige la norma?`,
      options: [
        { text: `Sacar a los trabajadores expuestos del área peligrosa hasta que las precauciones la hagan segura.`, correct: true, fb: `Sí. Primero afuera, luego se corrige.` },
        { text: `Anotarlo en el registro y volver a revisar a la hora de la comida.`, correct: false, fb: `La evidencia de un posible derrumbe significa afuera ya, no a la hora de la comida.` },
        { text: `Decirle a la cuadrilla que trabaje más rápido y termine el tramo.`, correct: false, fb: `Eso mete a la gente en un hoyo que te está diciendo que se está moviendo.` }
      ],
      explain: `Ante evidencia de un posible derrumbe o de una falla del sistema de protección, se saca a los trabajadores expuestos hasta que sea seguro.`, cite: '1926.651(k)(2)' }
  ] }
});
