/* ==========================================================================
   Módulo 7 — Líneas eléctricas: la regla de 10 pies y más allá (25 min · Rise + Storyline)
   Voz: Tasha (supervisora de MEWP en la obra), primera persona, de colega a colega.
   Datos (docs/aerial-lifts-mewp/FACTS-VERIFIED.md §5): 1926.416(a)(1) no trabajar tan cerca
   como para hacer contacto salvo que esté desenergizada y aterrizada o protegida eficazmente;
   1926.416(a)(3) averiguar dónde están las líneas, poner letreros, avisar a los trabajadores.
   1926.416 no fija distancia: la hoja informativa de OSHA sobre plataformas elevadoras y la
   Hazard Alert 3842 = tratar las líneas como energizadas, al menos a 10 pies (líneas hasta 50 kV).
   Más de 50 kV: regla de equipo relacionado 1926.600(a)(6) = 10 pies + 0.4 pulg. por kV arriba de
   50 kV (o el doble del largo del aislador), nunca menos de 10 pies. La Tabla A de la Subparte CC
   no aplica (1926.1400(c)(5)).
   Distancias calculadas con 10 pies + 0.4 pulg. × (kV − 50), redondeadas HACIA ARRIBA a la pulgada:
   69 kV → 7.6 pulg. → 10 pies 8 pulg. · 115 kV → 26 pulg. → 12 pies 2 pulg. · 138 kV → 35.2 pulg. →
   13 pies 0 pulg. · 230 kV → 72 pulg. → 16 pies 0 pulg. · 345 kV → 118 pulg. → 19 pies 10 pulg.
   ========================================================================== */
COURSE.addModule({
  id: 'm7', num: 7, title: 'Líneas eléctricas: la regla de 10 pies y más allá', minutes: 25,
  build: 'Rise + Storyline',
  tagline: 'Diez pies es el mínimo, no la meta.',
  hero: 'img_m7_hero',
  objectives: [
    'Identificar las líneas aéreas antes de instalarte y tratar cada línea como energizada hasta que la compañía de luz confirme otra cosa.',
    'Mantener toda la máquina, la carga y lo que tengas en las manos al menos a 10 pies de líneas de hasta 50 kV, y más lejos con voltajes más altos.',
    'Responder a un contacto con una línea: quédate arriba, mantén a todos lejos, llama a la compañía de luz y al 911.'
  ],
  citations: ['29 CFR 1926.416(a)(1)', '29 CFR 1926.416(a)(3)', 'OSHA Aerial Lifts fact sheet', 'OSHA Hazard Alert 3842 (scissor lifts)',
              '29 CFR 1926.600(a)(6) (related equipment rule, lines over 50 kV)', '29 CFR 1926.1400(c)(5) (Subpart CC excludes aerial lifts)'],
  jobAids: [{ title: 'Tarjeta de distancia a líneas eléctricas', file: 'jobaids/power-line-clearance-card.html', pdf: 'jobaids/pdf/power-line-clearance-card.pdf',
              desc: 'Tarjeta de bolsillo: distancia mínima según el voltaje, la revisión antes de instalarte y qué hacer si la máquina toca una línea.' }],

  lessons: [
    /* ------------------------------------------------------------------ */
    { id: 'm7-l1', title: 'Decide primero: la línea del norte', minutes: 6, blocks: [
      { type: 'hero', kicker: 'Módulo 7 · Líneas eléctricas', title: 'La regla de 10 pies y más allá',
        text: `A la línea de River Road no le importa qué tan buen operador seas. Primero toma una decisión.`,
        media: 'img_m7_hero',
        narration: `Módulo siete. Líneas eléctricas. Hay una línea de trece mil voltios en River Road, como a treinta pies de nuestra fachada norte. Antes de explicarte nada, toma una decisión.`,
        sb: { visual: 'Foto a sangre completa: líneas de distribución aéreas en postes de madera a lo largo de un camino, equipo al fondo.', search: 'overhead power lines utility pole road construction', build: 'Rise: bloque de encabezado con imagen superpuesta.' } },

      { type: 'quote', speaker: 'nina', mood: 'pushback',
        text: `Si pongo la pluma más cerca del camino, alcanzo toda la esquina sin reacomodar. Nos ahorra una hora.`,
        narration: `Si pongo la pluma más cerca del camino, alcanzo toda la esquina sin reacomodar. Nos ahorra una hora.` },

      { type: 'scenario', id: 'm7-decide', title: 'Decide primero: la instalación de Nina',
        intro: `Fachada norte, 7:20 a. m. Nina quiere la pluma más cerca de River Road. Tú eres la supervisora de MEWP en la obra.`,
        start: 'n0',
        narration: `Eres Tasha. Nina quiere instalarse más cerca de River Road para que la pluma alcance toda la esquina. La línea está energizada. ¿Qué le dices?`,
        sb: { visual: 'Storyline: ilustración del estacionamiento norte, elevador de pluma, poste con tres conductores; avatares de Nina y Vic.', search: 'boom lift near power lines; utility pole', build: 'Storyline: ramificación de 2 niveles, 3 finales en capas. Variable M7_Decide (buena/regular/mala). Botón Repetir.' },
        nodes: {
          n0: { speaker: 'nina',
            text: `“La línea está a treinta pies de la pared. La punta de la pluma solo tiene que llegar como a ocho pies de ella en el extremo de la esquina. Vamos con cuidado.”`,
            choices: [
              { text: `No. Mantenemos toda la máquina y el vidrio al menos a 10 pies de esa línea. Busquemos una instalación que alcance sin acercarnos.`, next: 'n1', tone: 'good',
                fb: `Buena decisión. Ocho pies está dentro del mínimo para una línea de hasta 50 kV. "Con cuidado" no es una distancia.`, cite: 'OSHA Aerial Lifts fact sheet' },
              { text: `Está bien, pero pon un guía y ve despacio.`, next: 'n1b', tone: 'ok',
                fb: `Un guía te ayuda a mantenerte fuera. No hace que ocho pies sea legal. El mínimo sigue aplicando.` },
              { text: `Pregúntale a Vic. Si dice que la línea está muerta, adelante.`, next: 'n1c', tone: 'bad',
                fb: `Vic es el capataz eléctrico, no la compañía de luz. Solo la compañía de luz puede decirte que una línea está desenergizada y aterrizada.` }
            ] },
          n1: { speaker: 'vic',
            text: `Vic se acerca. “Esa es de 13.2 kV. Diez pies es el mínimo, no la meta. El viento mueve esos cables, y la pluma rebota cuando te detienes.” Nina: “¿Entonces cómo alcanzo la esquina?”`,
            choices: [
              { text: `Dos instalaciones: hacemos la esquina desde el lado oeste y luego reacomodamos. Y llamamos a la compañía de luz para cubrir o desenergizar la línea el jueves.`, next: 'endgood', tone: 'good',
                fb: `Reacomodar le gana a estirarse. La compañía de luz es la única que puede proteger o desenergizar la línea.`, cite: '1926.416(a)(1)' },
              { text: `Gira la pluma despacio y detente cuando el guía grite.`, next: 'endok', tone: 'ok',
                fb: `Mejor que nada, pero estás planeando trabajar en la orilla de la zona. Planea la instalación para que no puedas llegar ahí.` }
            ] },
          n1b: { speaker: 'vic',
            text: `Vic escucha. “Un guía está muy bien. Ocho pies siguen siendo ocho pies. Un día con ráfagas esos conductores se columpian, y no vas a ver venir el arco.”`,
            choices: [
              { text: `Tienes razón. Nos instalamos para que el punto más cercano de la máquina quede al menos a 10 pies, y con guía.`, next: 'endgood', tone: 'good',
                fb: `Buena corrección. Primero la distancia, luego el guía.`, cite: 'OSHA Aerial Lifts fact sheet' },
              { text: `Nos arriesgamos. Es una sola esquina.`, next: 'endbad', tone: 'bad',
                fb: `"Una sola esquina" es como pasan los contactos.` }
            ] },
          n1c: { speaker: 'vic',
            text: `Vic niega con la cabeza. “Esa línea no es mía. Es de la compañía de luz. Si no nos dicen por escrito que está desenergizada y aterrizada, está viva.”`,
            choices: [
              { text: `Entonces la tratamos como energizada y nos quedamos al menos a 10 pies. Hoy llamo a la compañía de luz.`, next: 'endgood', tone: 'good',
                fb: `Correcto. Toda línea está energizada hasta que la compañía de luz confirme otra cosa.`, cite: '1926.416(a)(3)' },
              { text: `Seguro está bien. Son nada más líneas de distribución.`, next: 'endbad', tone: 'bad',
                fb: `Las líneas de distribución matan gente cada año. Con 13.2 kV no hace falta tocarla para que salte un arco.` }
            ] },
          endgood: { end: true, outcome: 'good', title: 'Dos instalaciones, nadie cerca de la línea',
            text: `Pierdes como cuarenta minutos en la instalación extra. Nadie entra a la zona, y la compañía de luz viene el jueves a cubrir la línea para el último claro. Ese es el intercambio, siempre.`, cite: '1926.416(a)(1)' },
          endok: { end: true, outcome: 'ok', title: 'Legal en el papel, cerca en la práctica',
            text: `El guía detiene a Nina dos veces como a 11 pies. Nadie salió lastimado, pero el plan dependía de atrapar errores. Instálate para que la máquina no pueda alcanzar la zona.`, cite: 'OSHA Aerial Lifts fact sheet' },
          endbad: { end: true, outcome: 'bad', title: 'Dentro de la zona',
            text: `Una ráfaga columpia los conductores y la pluma rebota cuando Nina se detiene. Esta vez nadie tocó nada. La próxima no vas a tener aviso. Vuelve a intentarlo.`, cite: '1926.416(a)(1)' }
        } },

      { type: 'callout', variant: 'receipt', title: 'El comprobante', cite: '1926.416(a)(1); OSHA Aerial Lifts fact sheet',
        body: `Nadie trabaja tan cerca como para tocar una línea salvo que esté desenergizada y aterrizada, o protegida eficazmente. La guía de OSHA para plataformas elevadoras pone el mínimo en 10 pies para líneas de hasta 50 kV.`,
        narration: `Aquí está el comprobante. Nadie trabaja tan cerca como para tocar una línea, salvo que esté desenergizada y aterrizada, o protegida eficazmente. La guía de OSHA para plataformas elevadoras pone el mínimo en diez pies para líneas de hasta cincuenta mil voltios.` },

      { type: 'continue', label: 'Qué tan lejos es suficiente' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm7-l2', title: 'Distancias mínimas de acercamiento', minutes: 10, blocks: [
      { type: 'text', heading: 'Encuentra la línea antes de escoger el lugar',
        body: [`Antes de instalarte, mira arriba. Pregúntale al contratista general o a la compañía de luz qué hay arriba y qué voltaje lleva. Pon letreros y avísale a la cuadrilla.`,
               `Trata toda línea como energizada hasta que la compañía de luz te diga otra cosa. <cite>1926.416(a)(3)</cite>`],
        narration: `Encuentra la línea antes de escoger el lugar. Mira arriba antes de instalarte. Pregunta qué hay arriba y qué voltaje lleva. Pon los letreros y avísale a la cuadrilla. Y trata toda línea como energizada hasta que la compañía de luz te diga otra cosa.` },

      { type: 'table', title: 'Distancia mínima a líneas aéreas energizadas',
        headers: ['Voltaje de la línea', 'Mantente al menos a', 'Cómo'],
        rows: [
          ['Hasta 50 kV (casi toda la distribución, incl. nuestra de 13.2 kV)', '<b>10 pies</b>', 'Guía de OSHA para plataformas elevadoras'],
          ['69 kV', '10 pies 8 pulg.', '10 pies + 0.4 pulg. por kV arriba de 50'],
          ['115 kV', '12 pies 2 pulg.', '10 pies + 0.4 pulg. por kV arriba de 50'],
          ['138 kV', '13 pies 0 pulg.', '10 pies + 0.4 pulg. por kV arriba de 50'],
          ['230 kV', '16 pies 0 pulg.', '10 pies + 0.4 pulg. por kV arriba de 50'],
          ['345 kV', '19 pies 10 pulg.', '10 pies + 0.4 pulg. por kV arriba de 50']
        ],
        note: `Arriba de 50 kV se usa el método de la regla de equipo relacionado <cite>1926.600(a)(6)</cite>, redondeado hacia arriba. ¿No sabes el voltaje? Pídeselo por escrito a la compañía de luz. Mientras tanto, quédate más lejos.`,
        narration: `Aquí está la tabla. Hasta cincuenta mil voltios, que cubre casi todas las líneas de distribución, incluida la nuestra, son diez pies. Arriba de eso, suma cuatro décimas de pulgada por cada mil voltios arriba de cincuenta. ¿No sabes el voltaje? Pídeselo a la compañía de luz, por escrito. Mientras no lo tengas, quédate más lejos.`,
        sb: { visual: 'Tabla sencilla; primera fila resaltada.', search: 'n/a', build: 'Rise: bloque de tabla (o texto con tabla). Valores calculados con 10 pies + 0.4 pulg. × (kV − 50), redondeados hacia arriba a la siguiente pulgada.' } },

      { type: 'labeled', src: 'assets/art/m7-clearance.svg',
        alt: 'Elevador de pluma junto a un poste con tres conductores. Una zona punteada se extiende 10 pies alrededor de los conductores; la plataforma se queda a 12 pies del conductor más cercano mientras un guía en el piso vigila y unos conos marcan el área.',
        markers: [
          { x: 75, y: 4, title: 'La zona', body: `10 pies en todas direcciones desde los conductores: arriba, abajo y a los lados. Nada tuyo entra ahí.` },
          { x: 75, y: 18, title: 'Conductores', body: `Desnudos, energizados, y se mueven. El viento y el calor hacen que las líneas se columpien y se cuelguen. Deja espacio para eso.` },
          { x: 57, y: 38, title: 'El punto más cercano', body: `Mide desde la parte más cercana de la máquina, la carga o lo que tengas en las manos, no desde el operador.` },
          { x: 51, y: 72, title: 'Guía', body: `Un solo trabajo: vigilar el espacio y detenerte. Señales acordadas antes de subir.` },
          { x: 75, y: 52, title: 'Letreros y voltaje', body: `Conoce el voltaje antes de instalarte. Pon letreros. Avísale a todos los que trabajan cerca. <cite>1926.416(a)(3)</cite>` }
        ],
        narration: `Toca cada marcador. La zona rodea por completo a los conductores. Mides desde el punto más cercano de lo que manejas o sostienes. Y el guía tiene un solo trabajo: vigilar ese espacio.`,
        sb: { visual: 'SVG propio assets/art/m7-clearance.svg con 5 marcadores.', search: 'boom lift near power lines diagram', build: 'Rise: gráfico etiquetado, 5 marcadores. Alternativa en Storyline: zonas con capas al pasar el cursor.' } },

      { type: 'cards', title: '¿Mito o verdad de campo?', mode: 'myth',
        cards: [
          { front: `"La plataforma tiene llantas de hule, así que estamos aislados."`, back: `Las llantas no te protegen. La corriente pasa por la máquina y por cualquiera que la toque.`, verdict: 'myth' },
          { front: `"Lo único que importa es la punta de la pluma."`, back: `Cuenta toda la máquina: pluma, plataforma, carga, el montante de aluminio que estás cargando. Mide desde lo más cercano.`, verdict: 'myth' },
          { front: `"Las líneas se mueven, así que deja más que el mínimo."`, back: `Sí. El viento, el calor y el propio rebote de la pluma cierran el espacio. Planea tu instalación con espacio de sobra.`, verdict: 'truth' },
          { front: `"Esas cubiertas en la línea quieren decir que está aislada."`, back: `Las mangueras y cubiertas de línea solo protegen cuando la compañía de luz las instaló para tu trabajo. Trátala como desnuda.`, verdict: 'myth', cite: '1926.416(a)(1)' }
        ],
        narration: `Cuatro cosas que vas a oír en la obra. Voltea cada una. ¿Mito, o verdad de campo?`,
        sb: { visual: 'Cuatro tarjetas que se voltean con sellos de mito/verdad.', search: 'n/a', build: 'Rise: tarjetas, 4 tarjetas.' } },

      { type: 'sort', id: 'm7-sort-setups', title: '¿Instalación segura o no?',
        prompt: `Nuestra línea es de 13.2 kV. Clasifica cada instalación.`,
        buckets: [{ id: 'ok', label: 'Lista para trabajar', hint: 'Todo se queda a 10 pies o más' }, { id: 'no', label: 'Para y vuelve a planear', hint: 'Algo se acerca demasiado' }],
        items: [
          { text: `La punta de la pluma se queda a 14 pies del conductor más cercano, guía en el piso con señales acordadas`, bucket: 'ok', fb: `Distancia más un guía. Ese es el plan.` },
          { text: `La plataforma a 11 pies, pero Nina levanta un montante de aluminio de 12 pies hacia la línea`, bucket: 'no', fb: `El montante cuenta. Su punta ya está muy dentro de los 10 pies.` },
          { text: `Plataforma de tijera manejada debajo de la línea con 9 pies entre el barandal y los cables`, bucket: 'no', fb: `Las plataformas de tijera también cuentan. Nueve pies está dentro del mínimo.` },
          { text: `La compañía de luz confirma por escrito que la línea estará desenergizada y aterrizada para el trabajo del jueves`, bucket: 'ok', fb: `Desenergizada y aterrizada por la compañía de luz es la mejor solución que hay.` },
          { text: `Plataforma a 12 pies en una tarde con ráfagas, con las líneas columpiándose a la vista`, bucket: 'no', fb: `El espacio se está moviendo. Para hasta que baje el viento o aléjate más.` },
          { text: `Vic dice que "no cree" que la línea siga viva`, bucket: 'no', fb: `Solo la compañía de luz puede decir eso, por escrito.` }
        ],
        narration: `Clasifica estas. Lista para trabajar, o para y vuelve a planear. Fíjate en las cosas que se acercan además de la plataforma.`,
        sb: { visual: 'Seis tarjetas de instalación, dos contenedores con íconos de palomita y alto.', search: 'boom lift power line', build: 'Storyline: arrastrar y soltar, 6 elementos, 2 zonas, capa de retroalimentación por elemento. Alternativa en Rise: actividad de clasificación.' } },

      { type: 'callout', variant: 'field-check', title: 'Revisión en campo', input: true,
        body: `Piensa en tu obra actual. ¿Dónde está la línea aérea más cercana a un lugar donde se podría instalar una plataforma? ¿Sabes su voltaje? Anótalo.`,
        narration: `Piensa en tu obra actual. ¿Dónde está la línea aérea más cercana a cualquier lugar donde se podría instalar una plataforma? ¿De verdad sabes su voltaje? Anótalo.` },

      { type: 'continue', label: 'Si de todos modos pasa' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm7-l3', title: 'Si hay contacto', minutes: 9, blocks: [
      { type: 'quote', speaker: 'vic', mood: 'serious',
        text: `Si esa pluma toca la línea, la máquina y el suelo alrededor quedan energizados. El primero que corre a ayudar es el siguiente en caer.`,
        narration: `Si esa pluma toca la línea, la máquina y el suelo alrededor quedan energizados. El primero que corre a ayudar es el siguiente en caer.` },

      { type: 'process', title: 'Si la máquina toca una línea',
        steps: [
          { title: 'Quédate arriba', body: `Si estás en la plataforma, quédate ahí. No toques nada de metal y no intentes bajarte trepando.` },
          { title: 'Mantén a todos lejos', body: `Grítalo. Nadie toca la máquina ni a quien esté en ella. El suelo alrededor también puede estar energizado.` },
          { title: 'Llama a la compañía de luz y al 911', body: `Solo la compañía de luz puede desenergizar la línea. Diles el poste o el lugar y que hay una máquina en contacto.` },
          { title: 'Espera la autorización', body: `No te muevas hasta que la compañía de luz confirme que la línea está desenergizada. Una línea puede volver a energizarse sola.` },
          { title: 'Solo si el fuego te obliga a bajar', body: `Salta lejos, con los pies juntos, sin tocar nunca la máquina y el suelo al mismo tiempo. Aléjate arrastrando los pies en pasos cortos. (Guía de las compañías de luz.)` }
        ],
        narration: `Si la máquina toca una línea. Uno: si estás en la plataforma, quédate ahí. Dos: mantén a todos lejos, y que nadie toque la máquina. Tres: llama a la compañía de luz y al nueve uno uno. Cuatro: espera hasta que la compañía de luz diga que está muerta. Cinco: solo si el fuego te obliga a bajar, salta lejos con los pies juntos y aléjate arrastrando los pies.`,
        sb: { visual: 'Cinco pasos con íconos: persona en la plataforma, mano de alto, teléfono, reloj, salto.', search: 'electrical safety icons', build: 'Rise: bloque de proceso, 5 pasos. El paso 5 marcado como guía de las compañías de luz (no es regla de OSHA).' } },

      { type: 'callout', variant: 'warning', title: 'Nunca corras a ayudar',
        body: `El instinto es agarrarlo. No lo hagas. Mantente tú y mantén a todos lejos hasta que la compañía de luz diga que la línea está muerta.`,
        narration: `Tu instinto va a ser agarrarlo. No lo hagas. Mantente tú y mantén a todos lejos hasta que la compañía de luz diga que la línea está muerta.` },

      { type: 'video', media: 'vid_m7',
        caption: `Plataformas elevadoras y líneas eléctricas aéreas. (video en inglés)`,
        watchFor: `Fíjate qué tan cerca se ve "cerca" desde la plataforma, y cuántas partes de la máquina, además de la plataforma, pueden alcanzar la línea.`,
        narration: `Mira este. Fíjate qué tan cerca se ve de verdad lo cerca desde la plataforma, y cuántas partes de la máquina, además de la plataforma, pueden alcanzar una línea.`,
        sb: { visual: 'Video de YouTube insertado con imagen de portada.', search: 'n/a (web video)', build: 'Rise: Multimedia > Insertar. Alternativa en Storyline: objeto web.' } },

      { type: 'mcq', id: 'm7-contact-mcq',
        question: `La pluma de Ray roza la línea de River Road. Él está en la plataforma, sin lesiones. Dee corre hacia los controles de tierra. ¿Qué gritas?`,
        options: [
          { text: `"¡Dee, alto! Nadie toca la máquina. Ray, quédate donde estás." Luego llamas a la compañía de luz y al 911.`, correct: true, fb: `Correcto. Mantén a todos lejos y a Ray en la plataforma hasta que la compañía de luz desenergice la línea.` },
          { text: `"¡Dee, bájalo con los controles de tierra!"`, correct: false, fb: `Tocar los controles de tierra pone a Dee en el camino de la corriente.` },
          { text: `"¡Ray, bájate por la pluma!"`, correct: false, fb: `Bajarse trepando es tocar la máquina y el suelo. Quédate arriba.` }
        ],
        explain: `Quédate arriba, mantén a los demás lejos, llama a la compañía de luz. Nadie toca una máquina energizada.`, cite: '1926.416(a)(1)',
        narration: `La pluma de Ray roza la línea. Él está en la plataforma, sin lesiones. Dee corre hacia los controles de tierra. ¿Qué gritas?` },

      { type: 'checklist', id: 'm7-presetup', title: 'Antes de instalarte cerca de una línea',
        items: [
          'Mira arriba y camina toda el área de giro y alcance',
          'Pide el voltaje a la compañía de luz o al contratista general, por escrito si es de más de 50 kV',
          'Marca una línea de 10 pies (más con voltajes altos) en el suelo o con conos',
          'Planea la instalación para que la máquina y la carga no alcancen la zona',
          'Asigna un guía con señales acordadas',
          'Revisa el viento: las líneas y las plumas se mueven',
          'Llama pronto a la compañía de luz si necesitas cubrir o desenergizar la línea'
        ],
        narration: `Esta es la revisión que hago antes de que cualquier plataforma se instale cerca de una línea. Siete puntos. Toma cinco minutos.` },

      { type: 'download', title: 'Tarjeta de distancia a líneas eléctricas',
        desc: `Tarjeta de bolsillo: distancia mínima según el voltaje, la revisión antes de instalarte y qué hacer si hay contacto.`,
        file: 'jobaids/power-line-clearance-card.html', pdf: 'jobaids/pdf/power-line-clearance-card.pdf',
        narration: `Aquí está la tarjeta de bolsillo. Distancias por voltaje de un lado, qué hacer si hay contacto del otro.` },

      { type: 'callout', variant: 'monday', title: 'Para el lunes',
        body: `Recorre cada lugar donde trabaja una plataforma en tu obra y mira arriba. Marca cualquier línea que una pluma pueda alcanzar, averigua su voltaje y pon la tarjeta en la caja del manual de cada plataforma.`,
        narration: `Esto es para el lunes. Recorre cada lugar donde trabaja una plataforma en tu obra y mira arriba. Marca cualquier línea que una pluma pueda alcanzar, averigua el voltaje y pon esta tarjeta en la caja del manual de cada plataforma.` }
    ] }
  ],

  kc: { title: 'Repaso de conocimientos: líneas eléctricas', questions: [
    { question: `La línea de River Road es de 13.2 kV. ¿Cuál es la distancia mínima entre ella y cualquier parte del elevador de pluma, la carga o las herramientas?`,
      options: [
        { text: `10 pies`, correct: true, fb: `Correcto. 10 pies para líneas de hasta 50 kV.` },
        { text: `6 pies`, correct: false, fb: `Demasiado cerca. El mínimo es 10 pies.` },
        { text: `3 pies, si un guía está vigilando`, correct: false, fb: `Un guía no reduce la distancia.` }
      ],
      explain: `Trata las líneas como energizadas y mantente al menos a 10 pies (líneas de hasta 50 kV).`, cite: 'OSHA Aerial Lifts fact sheet; 1926.416(a)(1)' },
    { question: `Una línea de transmisión es de 115 kV. Con 10 pies más 0.4 pulgadas por kV arriba de 50 kV, ¿cuál es la distancia mínima?`,
      options: [
        { text: `Unos 12 pies 2 pulgadas`, correct: true, fb: `Correcto: 65 × 0.4 pulg. = 26 pulg., más 10 pies.` },
        { text: `10 pies`, correct: false, fb: `10 pies es para líneas de hasta 50 kV.` },
        { text: `Unos 15 pies`, correct: false, fb: `Revisa la cuenta: 65 kV de más × 0.4 pulg. = 26 pulg.` }
      ],
      explain: `10 pies + 0.4 pulg. × (115 − 50) = 10 pies + 26 pulg. = 12 pies 2 pulg.`, cite: '1926.600(a)(6)' },
    { question: `¿Quién te puede decir que es seguro trabajar cerca de una línea aérea porque está desenergizada?`,
      options: [
        { text: `La compañía de luz dueña de la línea, después de desenergizarla y aterrizarla`, correct: true, fb: `Sí. Que te lo confirmen.` },
        { text: `El capataz eléctrico de la obra`, correct: false, fb: `La línea no es de Vic. Es de la compañía de luz.` },
        { text: `Cualquiera, si la línea no zumba`, correct: false, fb: `Una línea callada puede estar totalmente energizada.` }
      ],
      explain: `Trata toda línea como energizada hasta que la compañía de luz confirme que está desenergizada y aterrizada.`, cite: '1926.416(a)(1)' },
    { question: `Una pluma toca una línea. El operador en la plataforma no está lesionado. ¿Qué debe hacer el operador?`,
      options: [
        { text: `Quedarse en la plataforma, avisar a los demás que se alejen y esperar a que la compañía de luz desenergice la línea`, correct: true, fb: `Correcto. Quédate arriba, mantén a todos lejos.` },
        { text: `Bajarse por la pluma lo más rápido posible`, correct: false, fb: `Eso pone al operador en el camino de la corriente.` },
        { text: `Pedirle a un compañero que use los controles de tierra para bajar la plataforma`, correct: false, fb: `Ese compañero estaría tocando una máquina energizada.` }
      ],
      explain: `Nadie toca una máquina energizada. Quédate arriba salvo que el fuego te obligue a salir.`, cite: '1926.416(a)(1)' }
  ] }
});
