/* ==========================================================================
   Hotspot scene registry (docs/ladders-stairways/BUILD-SPEC.md §8) — Spanish edition.
   Regions are % of the 1600×900 scene: x,y = top-left corner, w,h = size. Hazard ids are fixed: the exam uses them.
   Voice: Tasha, competent person. "why" = por qué importa, "fix" = qué haces ahorita.
   Art: assets/art/scene-*.svg (Spanish labels baked in).
   ========================================================================== */

COURSE.addScene('stair', {
  src: 'assets/art/scene-stair.svg', w: 1600, h: 900,
  title: 'Escalera 2, 6:40 a. m.',
  alt: 'Corte lateral de la escalera 2 de Riverside, una escalera de bandejas de acero del nivel 2 al nivel 3. Tramo de abajo: bandejas vacías, sin baranda de escalera, soportes en la pared sin pasamanos, y Dee subiendo con postes metálicos al hombro. Descanso intermedio con barandal y secciones de baranda quitadas recargadas en él. Tramo de arriba: bandejas rellenas con madera, una baranda de escalera con riel intermedio, un bulto de postes y una extensión eléctrica tirados en los escalones. Nivel 3: la puerta de la escalera abierta sobre el último escalón, y un trabajador cargando una caja por el borde de un descanso con los soportes del barandal vacíos.',
  hazards: [
    { id: 'pan-unfilled-in-use', x: 16.6, y: 47.2, w: 10.3, h: 31.1, severity: 3,
      label: 'Dee subiendo por bandejas vacías',
      why: 'Todavía no le echan el concreto. Cada bandeja es un borde de acero alrededor de un hueco para tu talón, y ella carga postes y no se ve los pies.',
      fix: 'Para el paso por este tramo. Mándala por la escalera 1, y rellena cada bandeja con madera hasta el borde antes de que alguien la use.',
      cite: '1926.1052(b)(1)' },
    { id: 'stairrail-missing', x: 27.0, y: 50.6, w: 10.0, h: 23.3, severity: 3,
      label: 'Sin baranda de escalera en el lado abierto',
      why: 'Quitaron la baranda para una entrega y está recargada en el descanso. Dieciséis peraltes, un lado abierto y nada que detenga un resbalón.',
      fix: 'Cierra el tramo hasta que regrese la baranda: 36 pulgadas sobre la línea de las narices, con riel intermedio. El que la quita la vuelve a poner.',
      cite: '1926.1052(c)(1)(ii); 1926.1052(c)(3)' },
    { id: 'handrail-missing', x: 7.8, y: 67.8, w: 8.6, h: 12.4, severity: 2,
      label: 'Soportes en la pared, sin pasamanos',
      why: 'Con cuatro peraltes o más va un pasamanos, no solo la baranda del lado abierto. Un soporte es una promesa, no algo de dónde agarrarte.',
      fix: 'Pon el pasamanos a entre 30 y 37 pulgadas, con 3 pulgadas de espacio libre de la pared, antes de reabrir el tramo.',
      cite: '1926.1052(c)(1)(i); 1926.1052(c)(6); 1926.1052(c)(11)' },
    { id: 'landing-edge-open', x: 76.8, y: 8.9, w: 22.9, h: 32.4, severity: 3,
      label: 'Descanso del nivel 3 con un lado abierto',
      why: 'Soportes del barandal vacíos en el borde del descanso, a 14 pies sobre el nivel 2, y alguien caminando por ahí con las manos llenas.',
      fix: 'Retíralo del borde y luego pon barandal en el borde del descanso, según la especificación, antes de que pase alguien más.',
      cite: '1926.1052(c)(12); 1926.502(b)' },
    { id: 'door-swing-landing', x: 64.7, y: 7.8, w: 11.7, h: 32.2, severity: 2,
      label: 'La puerta abre justo sobre el último escalón',
      why: 'Alguien empuja la puerta desde el pasillo y al que va subiendo le pega en el pecho en el último escalón.',
      fix: 'Deja la puerta asegurada abierta, o cerrada y señalizada, y pon una plataforma para que al abrir queden por lo menos 20 pulgadas libres.',
      cite: '1926.1052(a)(4)' },
    { id: 'stair-materials', x: 47.5, y: 42.8, w: 12.8, h: 15.0, severity: 1,
      label: 'Postes y una extensión guardados en los escalones',
      why: 'Una escalera es la salida de alguien. Un bulto de postes y una extensión en los escalones son un tropiezo en la única ruta despejada.',
      fix: 'Pasa los postes al piso, cuelga la extensión por arriba o a lo largo de la pared, y deja la escalera libre para el paso.',
      cite: '1926.1051(a)(3); 1926.1052(a)(6)' }
  ],
  decoys: [
    { id: 'stairrail-good', x: 42.1, y: 42.2, w: 6.0, h: 13.9,
      label: 'Baranda de escalera del tramo de arriba',
      why: 'Riel superior a 36 pulgadas sobre la línea de las narices, con riel intermedio. Esa está bien.' },
    { id: 'pan-wood-filled', x: 42.3, y: 56.1, w: 6.2, h: 7.8,
      label: 'Bandejas rellenas con madera',
      why: 'Madera ajustada hasta el borde de cada bandeja. Así se usa una escalera de bandejas antes de que le echen el concreto.' }
  ]
});

/* Hotspot scene 'ladders' (docs/ladders-stairways/BUILD-SPEC.md §8). Hazard ids are fixed — the exam uses them. Voice: Tasha. */
COURSE.addScene('ladders', {
  src: 'assets/art/scene-ladders.svg', w: 1600, h: 900,
  title: 'Nivel 2, 9:15 a. m.',
  alt: 'Interior del nivel 2 de Riverside durante la tablaroca y las instalaciones en bruto: un entrepiso mecánico con una escalera de extensión en cada extremo, una escalera de tijera frente a la puerta del pasillo 2B, una escalera de extensión de aluminio junto a un tablero de 480 voltios abierto, un trabajador parado en la tapa superior de una escalera de tijera, una escalera de tijera cerrada recargada en una columna, Dee subiendo por una escalera apoyada sobre pedazos de tablaroca con una caja en los brazos, y dos escaleras de tijera al frente.',
  hazards: [
    { id: 'step-top-cap', x: 69.4, y: 29.4, w: 5.6, h: 37.8, severity: 3,
      label: 'Parado en la tapa superior de una escalera de tijera',
      why: 'La tapa no es un peldaño. Ahí arriba sus rodillas no tienen dónde apoyarse, y con estirarse una vez hacia el plafón se voltea toda la escalera.',
      fix: 'Bájalo. Cámbiala por una escalera de tijera más alta o una plataforma rodante, para que trabaje del segundo peldaño de arriba para abajo.',
      cite: '1926.1053(b)(13)' },
    { id: 'ext-short-landing', x: 34.4, y: 35.6, w: 5.9, h: 31.3, severity: 3,
      label: 'La escalera de extensión termina en el borde de la plataforma, sin amarrar',
      why: 'Arriba no hay de dónde agarrarse, así que subirse y bajarse es un salto. Sin amarrar, la punta se puede ir de lado cuando lo hace.',
      fix: 'Vuélvela a armar para que los largueros sobresalgan 3 pies por encima del descanso y amarra la punta. Si no alcanza, asegúrala y pon una agarradera.',
      cite: '1926.1053(b)(1)' },
    { id: 'metal-near-panel', x: 56.6, y: 25, w: 8.9, h: 42.2, severity: 3,
      label: 'Escalera de aluminio junto a un tablero abierto y energizado',
      why: 'El tablero de 480 voltios está sin tapa y la escalera es de metal. Con que se mueva un larguero o una mano, ya hay camino a tierra.',
      fix: 'Para la subida. Aquí usa una escalera de fibra de vidrio, y que los electricistas tapen o desenergicen ese tablero.',
      cite: '1926.1053(b)(12)' },
    { id: 'ladder-doorway', x: 44.5, y: 33.3, w: 9.9, h: 33.9, severity: 2,
      label: 'Escalera de tijera frente a una puerta, sin barricada',
      why: 'Alguien entra por el pasillo 2B con un carrito y esa escalera se cae, con él arriba.',
      fix: 'Cierra la puerta con llave o pon una barricada y un vigía del lado del pasillo antes de que alguien suba.',
      cite: '1926.1053(b)(8)' },
    { id: 'step-folded-leaning', x: 79.4, y: 33.3, w: 6.6, h: 34, severity: 2,
      label: 'Escalera de tijera cerrada recargada en una columna',
      why: 'Una escalera de tijera cerrada no está hecha para recargarse. Las zapatas se resbalan y los peldaños se inclinan bajo sus botas.',
      fix: 'Ábrela completa y traba los separadores, o trae una escalera de extensión armada a 1:4.',
      cite: '1926.1053(b)(4)' },
    { id: 'carry-load', x: 86.9, y: 37.8, w: 4.4, h: 16.1, severity: 2,
      label: 'Dee subiendo con una caja en los brazos',
      why: 'Las dos manos en la caja quiere decir ninguna mano en la escalera. Si pisa mal un peldaño, no hay nada que la detenga.',
      fix: 'Las manos en la escalera, siempre. Sube la caja con una cuerda de izar, usa un cinturón de herramientas o que alguien se la pase.',
      cite: '1926.1053(b)(21); 1926.1053(b)(22)' },
    { id: 'base-unstable', x: 85.5, y: 62.2, w: 5.8, h: 9.2, severity: 2,
      label: 'Zapatas de la escalera sobre pedazos de tablaroca',
      why: 'Los pedazos de tablaroca son blandos y resbalosos. Se aplastan o se deslizan, y la base se sale cuando ella va a media subida.',
      fix: 'Quita los pedazos y pon las dos zapatas sobre la losa limpia, nivelada y firme. Mantén despejada el área de la base.',
      cite: '1926.1053(b)(6); 1926.1053(b)(9)' },
    { id: 'broken-rung', x: 61.9, y: 66.7, w: 6.25, h: 31.6, severity: 2,
      label: 'Peldaño rajado, escalera todavía en uso',
      why: 'Un peldaño que ya se rompió te está diciendo lo que el resto de la escalera opina de la carga. Y él está parado justo arriba.',
      fix: 'Bájalo, ponle la etiqueta "No usar" y retírala de servicio hoy mismo. Avísale a la persona competente.',
      cite: '1926.1053(b)(16)' }
  ],
  decoys: [
    { id: 'ext-good', x: 5.1, y: 33.9, w: 6.8, h: 33,
      label: 'Escalera de extensión de fibra de vidrio en el extremo oeste',
      why: 'Armada a más o menos 1 hacia afuera por cada 4 hacia arriba, los largueros sobresalen 3 pies de la plataforma y la punta está amarrada. Esa está bien.' },
    { id: 'step-good', x: 17.5, y: 68.7, w: 6.3, h: 29,
      label: 'Escalera de tijera, abierta completa',
      why: 'Separadores trabados, zapatas en la losa, él está en un peldaño bajo y de frente a la escalera. No hay nada que corregir.' }
  ]
});
