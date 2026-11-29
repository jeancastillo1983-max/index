/* ==========================================================================
   Module 9 — Capstone: tie-in weekend on Riverside Avenue (20 min · Storyline)
   One scored branching shift, 10 decisions from the 6:30 huddle to the last pipe.
   A bad call opens a consequence node that makes the next call harder.
   Every choice carries score, area (m3–m8) and cite for the debrief scorecard.
   Max score: 100 (10 decisions × 10). Facts: docs/excavation-cp/BUILD-SPEC.md §7.
   ========================================================================== */
COURSE.addModule({
  id: 'm9', num: 9, title: 'Proyecto final: fin de semana de conexión en Riverside Avenue', minutes: 20,
  build: 'Storyline',
  tagline: 'Un cierre de carril. Un fin de semana. Diez decisiones.',
  kc: false,
  objectives: [
    'Aplicar decisiones sobre servicios públicos, suelo, sistema de protección, medio de salida, material excavado, atmósfera, inspección, golpes por objetos y vehículos, y parar el trabajo, en un solo escenario continuo con presión de tiempo.'
  ],
  citations: ['29 CFR 1926.650(b)', '29 CFR 1926.651(b), (c)(2), (d), (e), (f), (g)(1), (j)(2), (k)', '29 CFR 1926.652(a), (c)(2), (g)', '29 CFR 1926 Subpart P App. A, B, F'],
  jobAids: [{
    title: 'Firma de verificación en campo', file: 'jobaids/field-verification-signoff.html', pdf: 'jobaids/pdf/field-verification-signoff.pdf',
    desc: 'Las ocho tareas que tu gerente de seguridad te ve hacer en una excavación real antes de que te designen.'
  }],

  lessons: [
    /* ------------------------------------------------------------------ */
    { id: 'm9-l1', title: 'El turno', minutes: 14, blocks: [
      { type: 'hero', kicker: 'Módulo 9 · Proyecto final', title: 'Fin de semana de conexión en Riverside Avenue',
        text: 'Sábado. La ciudad nos dio un cierre de carril, solo este fin de semana, para conectar el lateral sanitario al colector a 11 pies de profundidad. Tú eres la persona competente.',
        narration: 'Llegó la hora. Sábado en Riverside Avenue. La ciudad nos dio un cierre de carril, solo este fin de semana, para conectar el lateral sanitario al colector a once pies de profundidad. Si perdemos esta ventana, la siguiente es en seis semanas. Tú eres la persona competente. Nadie te va a decir de qué módulo sale cada pregunta.',
        sb: { visual: 'Foto amplia: trabajo de servicios públicos en la calle con cierre de carril, caja de zanja, excavadora, cuadrilla con todo su equipo de protección y alta visibilidad.', search: 'street sewer trench box lane closure', build: 'Rise: Banner; bloque del proyecto final de Storyline incrustado abajo.' } },

      { type: 'text', heading: 'Cómo funciona',
        body: ['Diez decisiones. Cada una tiene puntaje. Una mala decisión no termina el turno; hace más difícil la siguiente, igual que en un día real.',
               'Al final recibes una tarjeta de resultados con cada decisión, la razón y el respaldo.'],
        narration: 'Diez decisiones. Cada una tiene puntaje. Una mala decisión no termina el turno. Hace más difícil la siguiente, igual que en un día real. Al final recibes una tarjeta de resultados con cada decisión, la razón y la norma que la respalda.' },

      { type: 'charintro', characters: ['tasha', 'ray', 'wes', 'nina', 'marco'] },

      { type: 'scenario', id: 'm9-capstone', title: 'Proyecto final: fin de semana de conexión', scored: true,
        intro: 'Sábado en Riverside Avenue. Tú eres la persona competente. Toma las decisiones.',
        start: 'd1',
        narration: 'Seis y media del sábado. Los conos están puestos, el carril está cerrado, Wes está calentando la excavadora y la cuadrilla te está mirando. Adelante.',
        sb: { visual: 'Reutiliza escenas: scene-street.svg (conexión), scene-lateral-rain.svg (después de la tormenta). Etiqueta con la hora en cada decisión; el puntaje se oculta hasta el resumen final.', search: 'street utility trench; trench box; excavator loading dump truck', build: 'Storyline: una escena, unas 14 diapositivas. Variable numérica CapScore (+ puntaje de la opción). Variables de texto Area_m3..m8 para el resumen. Diapositivas de consecuencia (d1x, d4x, d8x) solo se alcanzan desde opciones ok/bad. La diapositiva de resumen lista cada decisión con puntaje, área y cita.' },
        nodes: {
          d1: { speaker: 'wes', art: 'assets/art/scene-street.svg',
            text: '6:35 a. m. El ticket del 811 está vigente, pero la compañía de gas no ha publicado su respuesta, y la pintura amarilla en el carril está borrada por una semana de tráfico. Wes: "El gas está como por ahí. Yo lo siento con el cucharón."',
            choices: [
              { text: 'Detener la máquina. Pedir la localización del gas y luego hacer un sondeo a mano o con vacío para encontrar la línea exacta antes de que Wes excave cerca.', next: 'd2', tone: 'good', score: 10, area: 'm3', cite: '1926.651(b)(2); 1926.651(b)(3)',
                fb: 'Todos los servicios respondieron, y la ubicación exacta se encontró por un medio seguro antes de que el cucharón se acerque. Media hora ahora salva el fin de semana.' },
              { text: 'Dejar que Wes excave, pero con un observador vigilando la línea.', next: 'd1x', tone: 'ok', score: 3, area: 'm3', cite: '1926.651(b)(3)',
                fb: 'Un observador no puede ver a través de la tierra. La ubicación exacta sale de excavar a mano o por vacío, no de mirar el cucharón.' },
              { text: 'Confiar en Wes. Veintidós años, él siente una línea de gas.', next: 'd1x', tone: 'bad', score: 0, area: 'm3', cite: '1926.651(b)(3)',
                fb: 'Para cuando un cucharón "siente" una línea de gas, ya le pegó.' }
            ] },
          d1x: { speaker: 'tasha', art: 'assets/art/scene-street.svg',
            text: '7:05 a. m. Los dientes del cucharón de Wes agarran un recubrimiento amarillo 2 pies más arriba de lo que marcaba la pintura. La línea aguantó. Todos te están mirando.',
            choices: [
              { text: 'Parar la excavación, alejar a la gente, llamar a la compañía de gas para que revise el recubrimiento y descubrir el resto a mano.', next: 'd2', tone: 'ok', score: 5, area: 'm3', cite: '1926.651(b)(3); 1926.651(b)(4)',
                fb: 'Buena recuperación. Hasta un recubrimiento raspado lo revisa el dueño. Con un sondeo primero se habría evitado.' },
              { text: 'No hubo fuga. Seguir, pero más despacio.', next: 'd2', tone: 'bad', score: 0, area: 'm3', cite: '1926.651(b)(4)',
                fb: 'Un recubrimiento dañado se corroe y falla después. El dueño lo revisa, y las líneas descubiertas se protegen o se sostienen.' }
            ] },

          d2: { speaker: 'ray', art: 'assets/art/scene-street.svg',
            text: '7:40 a. m. El corte muestra 2 pies de asfalto y base, luego relleno viejo y oscuro con pedazos de ladrillo, y arena mojada cerca de los 9 pies. En el carril de al lado pasan camiones. Ray: "Abajo es arcilla. Ponle tipo A."',
            choices: [
              { text: 'Tipo C. Relleno previamente removido, vibración del tráfico, arena granular y agua cerca del fondo. Manda la capa más débil.', next: 'd3', tone: 'good', score: 10, area: 'm5', cite: '1926 Subpart P App. A (b), (c)',
                fb: 'Correcto. El suelo removido y con vibración nunca es tipo A, y la arena mojada es tipo C. Lo confirmarías con una prueba del pulgar en un terrón recién sacado.' },
              { text: 'Tipo B. El relleno es viejo y está bien compactado.', next: 'd3', tone: 'ok', score: 3, area: 'm5', cite: '1926 Subpart P App. A (b)',
                fb: 'Que esté compactado no es la prueba. La arena granular y el agua que se filtra cerca del fondo lo hacen tipo C.' },
              { text: 'Tipo A, como dice Ray.', next: 'd3', tone: 'bad', score: 0, area: 'm5', cite: '1926 Subpart P App. A (b)',
                fb: 'Ningún suelo es tipo A si ya fue removido o si recibe vibración de tráfico pesado.' }
            ] },

          d3: { speaker: 'marco', art: 'assets/art/scene-street.svg',
            text: '8:10 a. m. Son 11 pies hasta el colector, tipo C, con un fondo de 4 pies de ancho. Marco: "¿Qué es lo más rápido? ¿No podemos nada más inclinar las paredes?"',
            choices: [
              { text: 'Inclinarlas a 1½:1 necesita unos 37 pies arriba. El carril mide 12 pies. Usamos la caja de zanja, colocada según los datos tabulados del fabricante conforme excavamos.', next: 'd4', tone: 'good', score: 10, area: 'm6', cite: '1926.652(b)(1); 1926.652(c)(2)',
                fb: 'Cuentas correctas, sistema correcto. 4 + 2 × 11 × 1.5 = 37 pies. Un escudo es la única opción que cabe en la calle.' },
              { text: 'Hacer el talud a 1:1. Así cabe mejor.', next: 'd4', tone: 'bad', score: 0, area: 'm6', cite: 'App. B Table B-1',
                fb: '1:1 es para tipo B. Para tipo C el máximo es 1½:1, y hasta 1:1 necesita 26 pies arriba.' },
              { text: 'Excavar primero y poner la caja cuando lleguemos al colector.', next: 'd4', tone: 'bad', score: 0, area: 'm6', cite: '1926.652(a)(1)',
                fb: 'A partir de 5 pies, la protección se pone conforme excavas. Nadie espera la caja dentro de un hoyo abierto.' }
            ] },

          d4: { speaker: 'nina', art: 'assets/art/scene-street.svg',
            text: '8:45 a. m. Nina lee la placa de datos de la caja que dejó la rentadora: "Profundidad máxima 8 pies, tipo C." La zanja va a tener 11 pies. Hay una caja con capacidad de 14 pies en el patio de Upchurch, a 40 minutos.',
            choices: [
              { text: 'Mandar traer la caja de 14 pies. Wes mantiene el corte poco profundo y nadie entra hasta que esté colocada.', next: 'd5', tone: 'good', score: 10, area: 'm6', cite: '1926.652(c)(2); 1926.652(g)(1)(i)',
                fb: 'Los datos tabulados son el límite. Una caja de 8 pies no aguanta las cargas de 11 pies.' },
              { text: 'Usarla. Tres pies de más no importan por unas horas.', next: 'd4x', tone: 'bad', score: 0, area: 'm6', cite: '1926.652(c)(2)',
                fb: 'Salirse de los datos del fabricante requiere su aprobación específica por escrito. No la tienes.' },
              { text: 'Amontonar más tierra alrededor para que quede más firme.', next: 'd4x', tone: 'bad', score: 0, area: 'm6', cite: '1926.652(g)(1)(i)',
                fb: 'Más carga de tierra cerca del borde lo empeora, no lo mejora.' }
            ] },
          d4x: { speaker: 'tasha', art: 'assets/art/scene-street.svg',
            text: '10:15 a. m. Jordan pasa, lee la placa de datos y te mira. Nina está en la caja.',
            choices: [
              { text: 'Sacar a Nina ahora, traer la caja correcta y reconocer el error con Jordan.', next: 'd5', tone: 'ok', score: 5, area: 'm6', cite: '1926.651(k)(2)',
                fb: 'Buena recuperación. Reconocer el error es parte del trabajo. La próxima vez, lee la placa antes de que alguien entre.' },
              { text: 'Decirle a Jordan que está casi bien.', next: 'd5', tone: 'bad', score: 0, area: 'm6', cite: '1926.652(c)(2)',
                fb: '"Casi bien" no está en los datos tabulados.' }
            ] },

          d5: { speaker: 'nina', art: 'assets/art/scene-street.svg',
            text: '11:00 a. m. Ya hay dos cajas en línea, como 48 pies de zanja. Una sola escalera, en el extremo de la calle. Nina trabaja en el extremo lejano de la segunda caja.',
            choices: [
              { text: 'Poner una segunda escalera dentro de la caja lejana para que nadie esté a más de 25 pies de una salida, con los largueros 3 pies arriba del borde.', next: 'd6', tone: 'good', score: 10, area: 'm4', cite: '1926.651(c)(2); 1926.1053(b)(1)',
                fb: 'Correcto. A partir de 4 pies de profundidad, no más de 25 pies de recorrido lateral hasta el medio de salida.' },
              { text: 'Una escalera basta. Ella puede caminar hasta allá.', next: 'd6', tone: 'bad', score: 0, area: 'm4', cite: '1926.651(c)(2)',
                fb: 'Desde el extremo lejano caminaría más de 40 pies. El límite es 25.' },
              { text: 'Recargar la segunda escalera en la pared de la zanja, por fuera de la caja.', next: 'd6', tone: 'ok', score: 3, area: 'm4', cite: '1926.652(g)(1)(iii)',
                fb: 'Número correcto, lugar equivocado. Subir por fuera de la caja la pone contra una pared sin protección. Las escaleras van dentro de la caja.' }
            ] },

          d6: { speaker: 'wes', art: 'assets/art/scene-street.svg',
            text: '11:40 a. m. Wes está echando el material justo en el labio para que el giro sea corto, y el cucharón pasa por encima de la caja mientras Nina pone la cama del tubo.',
            choices: [
              { text: 'Pararlo. El material va a 2 pies como mínimo o al camión, y él gira lejos de la caja, nunca por encima de la gente.', next: 'd7', tone: 'good', score: 10, area: 'm4', cite: '1926.651(j)(2); 1926.651(e)',
                fb: 'Material en el labio es carga extra y algo que puede rodar adentro. Nadie se queda debajo de una carga que mueve el equipo de excavación.' },
              { text: 'Decirle a Nina que esté pendiente del cucharón.', next: 'd7', tone: 'bad', score: 0, area: 'm4', cite: '1926.651(e)',
                fb: 'Ella está mirando el nivel, no el cucharón. Corrige el giro, no su atención.' },
              { text: 'Pedirle a Wes que deje el material a 1 pie del borde.', next: 'd7', tone: 'ok', score: 3, area: 'm4', cite: '1926.651(j)(2)',
                fb: 'Mejor, pero no alcanza. El mínimo es 2 pies, y el giro sobre la gente sigue ahí.' }
            ] },

          d7: { speaker: 'nina', art: 'assets/art/scene-street.svg',
            text: '12:30 p. m. Es hora de abrir el pozo de visita sanitario activo para la conexión. La cuadrilla va a estar a 11 pies de profundidad junto a un drenaje abierto.',
            choices: [
              { text: 'Probar el aire en el fondo antes de que alguien entre: oxígeno, gases inflamables, H2S y CO. Dejar el medidor encendido y volver a probar mientras el drenaje esté abierto.', next: 'd8', tone: 'good', score: 10, area: 'm4', cite: '1926.651(g)(1)(i); 1926.651(g)(1)(iv)',
                fb: 'Correcto. Más de 4 pies de profundidad y se puede esperar razonablemente una atmósfera peligrosa: primero se prueba. Menos de 19.5 % de oxígeno o más de 20 % del LEL (LFL) es un no.' },
              { text: 'Está abierto al cielo. El aire está bien.', next: 'd8', tone: 'bad', score: 0, area: 'm4', cite: '1926.651(g)(1)(i)',
                fb: 'El gas del drenaje pesa más que el aire y se junta en el fondo. Que esté abierto arriba no lo saca.' },
              { text: 'Probar una vez arriba de la zanja.', next: 'd8', tone: 'ok', score: 3, area: 'm4', cite: '1926.651(g)(1)(i)',
                fb: 'Prueba donde la gente respira: en el fondo, y sigue probando mientras el drenaje esté abierto.' }
            ] },

          d8: { speaker: 'ray', art: 'assets/art/scene-lateral-rain.svg',
            text: '1:50 p. m. Una tormenta eléctrica deja caer media pulgada en 30 minutos. La cuadrilla esperó en las trocas. Ray: "Ya pasó. Sácale el agua y vuelvan a meterse."',
            choices: [
              { text: 'Sacar el agua, y luego yo inspecciono las paredes, los bordes y las cajas antes de que alguien vuelva a entrar.', next: 'd9', tone: 'good', score: 10, area: 'm7', cite: '1926.651(k)(1); 1926.651(h)',
                fb: 'Después de cada lluvia, la persona competente inspecciona antes de volver a entrar. El agua lo cambia todo.' },
              { text: 'Mandarlos adentro. Yo reviso mientras trabajan.', next: 'd8x', tone: 'bad', score: 0, area: 'm7', cite: '1926.651(k)(1)',
                fb: 'La inspección va antes de la exposición, no durante.' }
            ] },
          d8x: { speaker: 'nina', art: 'assets/art/scene-lateral-rain.svg',
            text: '2:20 p. m. Nina grita desde abajo: se está metiendo arena por debajo de la caja lejana y la pared del lado de la calle, arriba de ella, se está colgando.',
            choices: [
              { text: 'Todos afuera ya. Nadie vuelve a entrar hasta que se reinspeccione y se corrija.', next: 'd9', tone: 'ok', score: 5, area: 'm7', cite: '1926.651(k)(2)',
                fb: 'Decisión correcta, pero tarde. Que se salga tierra por debajo de un escudo es señal de derrumbe. La inspección después de la lluvia lo habría detectado.' },
              { text: 'Terminar la junta rápido y luego subir.', next: 'd9', tone: 'bad', score: 0, area: 'm7', cite: '1926.651(k)(2)',
                fb: 'Señales de un posible derrumbe quieren decir afuera, ya.' }
            ] },

          d9: { speaker: 'tasha', art: 'assets/art/scene-street.svg',
            text: '3:10 p. m. Un camión de volteo viene en reversa hacia el borde de la zanja para cargar material. El chofer no ve el borde. Dee está de banderera en el carril sin chaleco.',
            choices: [
              { text: 'Parar el camión. Poner un tope y un señalero en el borde, y que Dee se ponga un chaleco de alta visibilidad antes de volver al carril.', next: 'd10', tone: 'good', score: 10, area: 'm4', cite: '1926.651(f); 1926.651(d)',
                fb: 'Un sistema de advertencia cuando el chofer no ve el borde, y alta visibilidad para todos los que están expuestos al tráfico.' },
              { text: 'Darle señales al camión tú mismo y arreglar lo del chaleco después.', next: 'd10', tone: 'ok', score: 4, area: 'm4', cite: '1926.651(d)',
                fb: 'Las señales son un comienzo. Pero Dee está parada en el tráfico sin chaleco ahora mismo.' },
              { text: 'Wes ve el camión; no pasa nada.', next: 'd10', tone: 'bad', score: 0, area: 'm4', cite: '1926.651(f)',
                fb: 'El que no ve el borde es el chofer. Él es quien necesita el sistema de advertencia.' }
            ] },

          d10: { speaker: 'marco', art: 'assets/art/scene-street.svg',
            text: '4:30 p. m. Último tubo. Nina se sale por el extremo abierto de la caja para colocarlo más rápido. Marco: "Déjala terminar. El permiso se vence mañana a las seis." Ray está parado junto a ti.',
            choices: [
              { text: '"Nina, regrésate a la caja." Luego: "Marco, movemos la caja 8 pies hacia adelante. Veinte minutos. Llegamos a tiempo mañana."', next: 'endgood', tone: 'good', score: 10, area: 'm8', cite: '1926.652(g)(1)(iii); 1926.650(b)',
                fb: 'Paras la exposición y luego le das al jefe una solución y un tiempo. Ray te respalda: "Tiene razón. Una vez vi caerse una pared así."' },
              { text: 'Dejarla terminar. Es un solo tubo.', next: 'endbad', tone: 'bad', score: 0, area: 'm8', cite: '1926.652(g)(1)(iii)',
                fb: 'Un tubo, junto a una pared de 11 pies de suelo tipo C. Ese es justo el lugar donde pasan los derrumbes.' },
              { text: 'Decirle a Nina que se apure.', next: 'endok', tone: 'ok', score: 2, area: 'm8', cite: '1926.652(g)(1)(iii)',
                fb: 'Apurarse fuera de la caja sigue siendo estar fuera de la caja.' }
            ] },

          endgood: { end: true, outcome: 'good', title: 'Conexión terminada. Todos se fueron a casa.',
            text: 'La caja se movió, el último tubo entró a las 5:05 y la calle se abrió el domingo al mediodía. Ray le dijo a Marco: "Ella tenía razón." Revisa tu tarjeta de resultados: cada decisión, la razón y el respaldo.', cite: '1926.650(b)' },
          endok: { end: true, outcome: 'ok', title: 'Terminado. Con suerte.',
            text: 'Nina colocó el tubo y se regresó a la caja. Esta vez no se movió nada. "Apúrate" no es un sistema de protección. Revisa tu tarjeta de resultados para ver las decisiones que te costaron puntos.', cite: '1926.652(a)(1)' },
          endbad: { end: true, outcome: 'bad', title: 'Terminado. Esta vez.',
            text: 'Nina terminó y salió. Unos minutos después, una placa de arena se deslizó de la pared del lado de la calle justo donde ella había estado hincada. Nadie salió herido. Revisa tu tarjeta de resultados y luego vuelve a jugar el turno.', cite: '1926.651(k)(2)' }
        } },

      { type: 'callout', variant: 'note', title: 'Cómo leer tu tarjeta de resultados',
        body: '90 o más: estás pensando como una persona competente en excavaciones. De 70 a 89: sólido, con uno o dos huecos. Menos de 70: vuelve a jugarlo y luego repasa los módulos que marca tu tarjeta.',
        narration: 'Así se lee tu tarjeta de resultados. Noventa o más, estás pensando como una persona competente en excavaciones. De setenta a ochenta y nueve, sólido, con uno o dos huecos. Menos de setenta, vuelve a jugarlo y regresa a los módulos que marca. Para eso está.' },

      { type: 'continue', label: 'Antes de irte' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm9-l2', title: 'Antes de irte', minutes: 6, blocks: [
      { type: 'quote', speaker: 'ray', mood: 'proud',
        text: 'Veintiocho años y nunca tuve un derrumbe. Resulta que eso no es lo mismo que nunca haber estado cerca.',
        narration: 'Ray quería decir la última palabra. Claro que sí.' },

      { type: 'reflect', id: 'm9-reflect',
        prompt: '¿Qué decisión del proyecto final fue la más difícil para ti, y por qué? ¿Qué dirías en voz alta la próxima vez?',
        placeholder: 'La decisión más difícil fue…',
        narration: 'Pregúntate. ¿Qué decisión fue la más difícil para ti, y por qué? ¿Qué dirías en voz alta la próxima vez? Esto queda en privado.' },

      { type: 'commitment', id: 'm9-commitment', title: 'Tu tarjeta de compromiso',
        prompt: '¿Qué es lo único que vas a hacer diferente el lunes?',
        examples: [
          'Nadie entra a una zanja antes de que yo la haya inspeccionado esa mañana.',
          'Hacer un sondeo de cada servicio público en la zona de tolerancia antes de que se acerque el cucharón.',
          'Leer la placa de datos de la caja antes de que entre a la tierra.',
          'Volver a inspeccionar después de cada lluvia, aunque la cuadrilla esté esperando.',
          'Decir "todos fuera del hoyo" en cuanto vea una grieta.'
        ],
        narration: 'Una cosa. No diez. ¿Qué es lo único que vas a hacer diferente el lunes? Escríbelo con tus propias palabras, guarda la tarjeta y ponla donde la vayas a ver.',
        sb: { visual: 'Vista previa de la tarjeta con los colores de la marca, con el texto, el nombre y la fecha del participante; se descarga como PNG.', search: 'n/a', build: 'Storyline: entrada de texto → variable Commitment; la capa de la tarjeta muestra la variable; alternativa en Rise: bloque de entrada de texto + plantilla descargable.' } },

      { type: 'text', heading: 'Lo que sigue: el examen final',
        body: ['40 preguntas sacadas de bancos aleatorios, la mayoría escenarios de Riverside. Apruebas con 80 % y las 8 preguntas críticas correctas. Tienes 3 intentos.',
               'Si fallas una pregunta crítica, el curso vuelve a abrir el módulo correspondiente antes de tu siguiente intento.'],
        narration: 'Lo que sigue es el examen final. Cuarenta preguntas, la mayoría escenarios como estos. Necesitas ochenta por ciento y las ocho preguntas críticas correctas: servicios públicos, medio de salida, prueba del aire, material excavado, protección a partir de cinco pies, diseño por ingeniero en más de veinte pies, inspección diaria y parar el trabajo. Tres intentos. Si no pasas, el curso te regresa al módulo que necesitas antes del siguiente intento.' },

      { type: 'callout', variant: 'warning', title: 'El examen no es la meta',
        body: 'Aprobar te da un certificado de conocimientos. No eres una persona competente designada hasta que tu gerente de seguridad firme la verificación en campo en una excavación real y tu empleador te dé la autoridad. <cite>1926.650(b)</cite>',
        narration: 'Importante. Aprobar el examen te da un certificado por la parte de conocimientos. No eres la persona competente hasta que tu gerente de seguridad te vea hacerlo en una excavación real, firme la verificación en campo, y tu empleador te dé la autoridad para corregir lo que encuentres.' },

      { type: 'checklist', id: 'm9-fieldprep', title: 'Prepárate para tu verificación en campo',
        items: [
          'Confirmar que las localizaciones están vigentes y descubrir una línea a mano o por vacío antes de excavar con máquina cerca',
          'Recorrer una excavación abierta y nombrar los peligros existentes y previsibles: material excavado, equipo, agua, aire',
          'Clasificar el suelo con al menos una prueba visual y una manual, y anotarlo',
          'Escoger un sistema de protección y mostrar de dónde salen los datos del talud, del apuntalamiento o del escudo',
          'Revisar una caja de zanja contra sus datos tabulados: profundidad, tipo de suelo, colocación, huecos',
          'Hacer una inspección diaria antes del trabajo y después de una lluvia; decir cuándo salen los trabajadores',
          'Repasar el plan de emergencia para derrumbes y confirmar contactos y equipo',
          'Tener una conversación para parar el trabajo (puede ser un juego de roles con el gerente de seguridad)'
        ],
        narration: 'Estas son las ocho cosas que tu gerente de seguridad te va a ver hacer. Marca las que podrías hacer mañana. Las que no puedas marcar son las que tienes que practicar esta semana.',
        sb: { visual: 'Lista de verificación con el estilo del formulario de verificación en campo.', search: 'safety manager clipboard trench', build: 'Rise: Checklist; igual a la ayuda de trabajo de firma de verificación en campo.' } },

      { type: 'callout', variant: 'monday', title: 'Para el lunes',
        body: 'Cumple tu compromiso una vez antes de las 10 a. m. Luego agenda tu recorrido de verificación en campo con Jordan, en una excavación real.',
        narration: 'Para el lunes. Haz lo de tu tarjeta de compromiso una vez antes de las diez de la mañana. Luego agenda tu recorrido de verificación en campo con Jordan, en una excavación real. Nos vemos en el examen.' },

      { type: 'download', title: 'Firma de verificación en campo',
        desc: 'Las ocho tareas que firma tu gerente de seguridad antes de que te designen.',
        file: 'jobaids/field-verification-signoff.html', pdf: 'jobaids/pdf/field-verification-signoff.pdf' }
    ] }
  ]
});
