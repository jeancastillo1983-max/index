/* ==========================================================================
   Hotspot scene registry (BUILD-SPEC §8). Regions are % of the 1600×900 scene:
   x,y = top-left corner, w,h = size. Hazard ids are fixed — the exam uses them.
   Voice: Tasha, newly designated competent person. "why" = why it matters,
   "fix" = what you do about it right now.
   ========================================================================== */

COURSE.addScene('deck', {
  src: 'assets/art/scene-deck.svg', w: 1600, h: 900,
  title: 'Colado de la losa del Nivel 3, 7:40 a. m.',
  alt: 'La losa del Nivel 3 de Riverside durante un colado de concreto: la manguera de la bomba pasa sobre el borde oeste, un paquete de varilla bajado por la grúa, Ray afuera del barandal de cable, mallas de varilla, huecos y cubiertas en el piso, un hueco de escalera con barandal de madera y una cuadrilla de deck metálico en el borde de avance de la siguiente crujía.',
  hazards: [
    { id: 'pump-hose-rail-removed', x: 21, y: 37, w: 9, h: 17, severity: 3,
      label: 'Quitaron el barandal para la manguera de la bomba y nunca lo volvieron a poner',
      why: 'Bajaron los cables para que entrara la pluma. Ahora hay un borde abierto justo donde la cuadrilla camina de espaldas jalando la manguera.',
      fix: 'Baja solo el tramo que necesitas, arma un barandal corto alrededor de la manguera o pon a la cuadrilla de la manguera con PFAS. Los cables se reponen antes de que se vaya la bomba.',
      cite: '1926.501(b)(1); 1926.502(b)' },
    { id: 'ray-outside-rail', x: 10.5, y: 51, w: 7.5, h: 19.5, severity: 3,
      label: 'Ray afuera del barandal de cable, guiando una carga',
      why: 'Está del lado equivocado de lo único que lo separa de una caída de 28 pies. “Lo he hecho cien veces” es justo como pasa la ciento una.',
      fix: 'Mételo adentro del barandal y que guíe con un cabo guía (tagline). Si de verdad alguien tiene que estar afuera, primero se amarra a un anclaje certificado.',
      cite: '1926.501(b)(1); 1926.502(d)(15)' },
    { id: 'deck-edge-open', x: 0.5, y: 73, w: 14, h: 22, severity: 3,
      label: 'Borde de losa abierto: cables en el piso',
      why: 'Los postes están parados pero los cables están tirados en la losa. A diez pies de distancia parece protegido. No lo está.',
      fix: 'Para el trabajo en esa crujía, vuelve a colgar los cables superior e intermedio, ténsalos y ponles banderolas; luego vuelve a abrir el área.',
      cite: '1926.501(b)(1); 1926.502(b)(1)' },
    { id: 'rebar-foot-tieoff', x: 25.2, y: 68.5, w: 7.8, h: 18, severity: 3,
      label: 'Amarrado a la varilla a la altura de sus pies',
      why: 'La varilla no es un anclaje certificado, y amarrarte a los pies le suma tu propia estatura a la caída libre: unos 11 pies, no 6.',
      fix: 'Pásalo a un anclaje aprobado a la altura del anillo D o más arriba, o a una SRL para borde de avance certificada para amarre a nivel de los pies.',
      cite: '1926.502(d)(15); 1926.502(d)(16)(iii)' },
    { id: 'floor-hole-open', x: 44, y: 83.5, w: 8.5, h: 7.8, severity: 3,
      label: 'Hueco de ducto sin cubrir',
      why: 'Un hueco de 3 por 2 en una malla de varilla. Aquí todos andan mirando el alambre de amarre, no el hueco.',
      fix: 'Cúbrelo ya: que aguante el doble de la carga, asegurado para que no se deslice y marcado “HOLE” o “COVER” (HUECO / CUBIERTA). O ponle barandal.',
      cite: '1926.501(b)(4)(i); 1926.502(i)' },
    { id: 'cover-unmarked', x: 61.3, y: 66.5, w: 9.2, h: 7.8, severity: 2,
      label: 'Cubierta suelta y sin marcar',
      why: 'Un triplay que ya se resbaló de su hueco. Sin topes, sin marca. Para la hora de la comida alguien la va a agarrar de base para la bomba.',
      fix: 'Vuelve a ponerla sobre todo el hueco, atorníllala o ponle topes, y píntale “HOLE” o “COVER” (HUECO / CUBIERTA).',
      cite: '1926.502(i)(3); 1926.502(i)(4)' },
    { id: 'leading-edge-unprotected', x: 64.5, y: 29, w: 21.5, h: 13.5, severity: 3,
      label: 'Cuadrilla de deck en el borde de avance, sin protección',
      why: 'Deck recién puesto, borde abierto, a 28 pies de altura. Poner deck es montaje de acero, así que la Subparte R pone sus reglas, pero nadie trabaja expuesto.',
      fix: 'Para y pregunta cuál es su plan: límites de la zona de colocación de deck controlada, PFAS con SRL o redes. Llama a la persona competente del montador.',
      cite: '1926.760(a)(1); 1926.760(c) (Subpart R)' }
  ],
  decoys: [
    { id: 'rail-good', x: 72.8, y: 50, w: 15.2, h: 15.5, label: 'Barandal del hueco de escalera',
      why: 'Riel superior, riel intermedio y rodapié en cada lado abierto. Así se ve cuando está bien. Aquí no hay nada que arreglar.' },
    { id: 'cover-good', x: 81, y: 89.8, w: 9.4, h: 7.5, label: 'Cubierta marcada y con topes',
      why: 'Marcada “HOLE” (HUECO), atornillada y más grande que el hueco. Déjala como está y dale las gracias a quien la puso.' }
  ]
});

COURSE.addScene('roof', {
  src: 'assets/art/scene-roof.svg', w: 1600, h: 900,
  title: 'Techo de Riverside, 10:15 a. m.',
  alt: 'Techo de poca pendiente de TPO en Riverside: el desembarque de un montacargas de material en el borde oeste, una línea de advertencia que pasa demasiado cerca del borde al frente, dos tragaluces (uno con malla), una escotilla de techo abierta, unidades de techo, un pretil bajo en el lado este y techadores trabajando.',
  hazards: [
    { id: 'hoist-gap', x: 19, y: 32, w: 12.5, h: 17.4, severity: 3,
      label: 'Desembarque del montacargas: sin barandal y un trabajador estirándose hacia afuera',
      why: 'Quitaron el barandal para cargar el montacargas y él se está asomando más allá del borde para jalar un rollo. Son cuatro pisos de caída.',
      fix: 'Ponle una puerta al desembarque (cadena o puerta abatible) o pon a quien lo trabaje con PFAS a un anclaje certificado.',
      cite: '1926.501(b)(3); 1926.501(b)(10)' },
    { id: 'worker-outside-line', x: 18.3, y: 49.5, w: 6, h: 18, severity: 3,
      label: 'Trabajador entre la línea de advertencia y el borde',
      why: 'Una línea de advertencia solo sirve si te quedas adentro. Allá afuera no tiene nada de protección.',
      fix: 'Mételo. Quien tenga que trabajar entre la línea y el borde necesita barandal, redes, PFAS o un monitor de seguridad.',
      cite: '1926.501(b)(10); 1926.502(f)(3)' },
    { id: 'warning-line-close', x: 2, y: 68, w: 17, h: 31, severity: 2,
      label: 'Línea de advertencia demasiado cerca del borde',
      why: 'Al frente la línea se mete hasta unos dos pies del borde. Te puedes tropezar con ella y aun así caerte del techo.',
      fix: 'Vuelve a ponerla a 6 pies del borde como mínimo, con la cuerda a entre 34 y 39 pulgadas de alto y banderolas cada 6 pies.',
      cite: '1926.502(f)(1)(i); 1926.502(f)(2)' },
    { id: 'skylight-open', x: 37, y: 58, w: 10.8, h: 12, severity: 3,
      label: 'Tragaluz sin malla ni cubierta',
      why: 'Los tragaluces son huecos. El domo no va a aguantar a un hombre que se le recarga de espaldas mientras desenrolla membrana.',
      fix: 'Ponle malla, cúbrelo o ponle barandal antes de que alguien trabaje cerca. Trata cada tragaluz como un hueco en el techo.',
      cite: '1926.501(b)(4)(i); 1926.502(i)' },
    { id: 'roof-hatch-open', x: 70.8, y: 69.8, w: 8.6, h: 16, severity: 2,
      label: 'Escotilla de techo abierta, sin barandal',
      why: 'La tapa arriba, el hueco sin protección y un señor con una caja va caminando de espaldas hacia allá.',
      fix: 'Ciérrala cuando no se use, o ponle un barandal de escotilla o un barandal temporal alrededor.',
      cite: '1926.501(b)(4)(i)' },
    { id: 'parapet-low', x: 88.8, y: 45, w: 9, h: 19.5, severity: 3,
      label: 'Asomándose sobre el pretil de 24 pulgadas',
      why: 'Un pretil de 24 pulgadas te llega a la rodilla. Es un borde para tropezarse, no un barandal. Y él se está asomando por encima.',
      fix: 'Trata el lado este como borde desprotegido: barandal a 42 pulgadas, o PFAS. Para ver hacia abajo, hazlo desde un lugar donde estés amarrado.',
      cite: '1926.501(b)(10); 1926.502(b)(1)' }
  ],
  decoys: [
    { id: 'skylight-screened', x: 56.5, y: 49.8, w: 11.5, h: 10, label: 'Tragaluz con malla',
      why: 'Una malla de acero sobre el domo, bien sujeta. Ese sí está protegido.' },
    { id: 'inside-line-ok', x: 51.5, y: 74.5, w: 7.5, h: 18.5, label: 'Techador adentro de la línea de advertencia',
      why: 'Está soldando costuras bien adentro de una línea de advertencia bien puesta. En un techo de poca pendiente, haciendo trabajo de techado, eso cumple sin arnés.' }
  ]
});

COURSE.addScene('shaft', {
  src: 'assets/art/scene-shaft.svg', w: 1600, h: 900,
  title: 'Interior del Nivel 2, 1:30 p. m.',
  alt: 'Interior del Nivel 2 de Riverside: una abertura en la pared exterior con el antepecho bajo, la puerta del cubo del elevador con la barricada tumbada, el hueco de la Escalera 1 con solo cinta de precaución, el hueco de la Escalera 2 sin el barandal del lado cercano, cubiertas en el piso y un trabajador parado sobre una cubeta.',
  hazards: [
    { id: 'elevator-shaft-open', x: 36.4, y: 24.5, w: 13.2, h: 31, severity: 3,
      label: 'Puerta del cubo del elevador abierta, barricada en el piso',
      why: 'La barricada está tirada en el piso y un carrito va rodando hacia una puerta que cae directo al foso.',
      fix: 'Vuelve a poner la barricada y fíjala para que no la puedan tumbar, con riel superior a 42 pulgadas y riel intermedio. Luego averigua quién la movió.',
      cite: '1926.501(b)(14); 1926.502(b)' },
    { id: 'stair-caution-tape', x: 11.5, y: 59, w: 24, h: 21.5, severity: 3,
      label: 'Escalera 1 “protegida” con cinta de precaución',
      why: 'La cinta es un aviso, no un barandal. No va a detener a un señor que carga tablaroca y no se ve los pies.',
      fix: 'Cambia la cinta por un barandal de verdad: riel superior a 42 pulgadas que aguante 200 libras, riel intermedio y rodapié.',
      cite: '1926.501(b)(4)(i); 1926.502(b)(3)' },
    { id: 'stair-open', x: 60, y: 66.5, w: 22, h: 11.5, severity: 3,
      label: 'Escalera 2: quitaron el barandal del lado cercano',
      why: 'Tres lados con barandal, un lado abierto de par en par y los rieles tirados en el piso. Ese lado da al pasillo principal.',
      fix: 'Vuelve a poner el barandal ya. Si el material tiene que entrar por ahí, usa una puerta removible y ciérrala al pasar.',
      cite: '1926.501(b)(4)(i); 1926.502(b)' },
    { id: 'wall-opening-low', x: 6.4, y: 23, w: 18.5, h: 25, severity: 3,
      label: 'Abertura en la pared con antepecho de 12 pulgadas',
      why: 'El antepecho está a menos de 39 pulgadas y afuera hay 14 pies hasta el suelo. Y él se está asomando para medirla.',
      fix: 'Barandal a lo ancho de la abertura (riel superior a 42 pulgadas y riel intermedio) hasta que se instale la ventana, o PFAS.',
      cite: '1926.501(b)(14)' },
    { id: 'cover-displaced', x: 42, y: 85, w: 12.2, h: 9.5, severity: 3,
      label: 'Cubierta movida de su hueco a patadas',
      why: 'La cubierta está al lado del hueco que debería tapar, y el que viene carga una caja directo hacia allá.',
      fix: 'Vuelve a ponerla, fíjala para que no la muevan a patadas y márcala “COVER” (CUBIERTA). De paso revisa las demás.',
      cite: '1926.502(i)(3); 1926.502(i)(4)' },
    { id: 'bucket-ladder', x: 90.8, y: 45, w: 5.8, h: 26.5, severity: 1,
      label: 'Parado sobre una cubeta para alcanzar el tubo conduit',
      why: 'A esa altura no es una exposición de la Subparte M, pero sigue siendo una caída. Las escaleras y escaleras de tijera son de la Subparte X.',
      fix: 'Consíguele una escalera de tijera o una plataforma rodante. Nota de alcance: las reglas de escaleras están en la Subparte X.',
      cite: '1926.1053 (Subpart X scope note)' }
  ],
  decoys: [
    { id: 'stair-rail-good', x: 62.5, y: 48.5, w: 20.5, h: 9.5, label: 'Escalera 2: barandal del lado lejano',
      why: 'Riel superior, riel intermedio y rodapié, con postes firmes. Este lado está bien. El problema es el lado cercano.' },
    { id: 'cover-secured', x: 72.4, y: 87.5, w: 10.9, h: 8, label: 'Cubierta fija y marcada',
      why: 'Marcada “COVER” (CUBIERTA), fija en las esquinas y más grande que el hueco. Buena cubierta.' }
  ]
});

/* ---- "Tomorrow" variants: same views, next morning ---- */
COURSE.addScene('deck-tomorrow', {
  src: 'assets/art/scene-deck-tomorrow.svg', w: 1600, h: 900,
  title: 'Losa del Nivel 3, a la mañana siguiente',
  alt: 'La misma losa del Nivel 3 un día después: el colado ya está hecho, el hueco en el barandal que dejó la bomba sigue abierto, una grúa está bajando paquetes de deck donde desengancharon los cables, la cuadrilla de deck se movió a un nuevo borde de avance y un plomero quitó una cimbra de hueco (blockout) y dejó la cubierta afuera.',
  hazards: [
    { id: 'dt-rail-not-replaced', x: 21, y: 37, w: 9, h: 17, severity: 3,
      label: 'El hueco de la manguera de la bomba sigue abierto',
      why: 'La bomba se fue ayer. Los cables no volvieron a su lugar. Nadie se hace “dueño” de un hueco cuando la cuadrilla que lo abrió ya se fue.',
      fix: 'El que abre el barandal lo cierra. Inclúyelo en la lista de verificación del colado y recórrelo antes de que se vaya la cuadrilla.',
      cite: '1926.501(b)(1)' },
    { id: 'dt-landing-zone-open', x: 3.5, y: 48, w: 17, h: 22, severity: 3,
      label: 'Cables desenganchados para que baje la grúa',
      why: 'La entrega de hoy necesitaba el borde abierto, así que bajaron los cables y un trabajador se está estirando para alcanzar la carga.',
      fix: 'Planea los desembarques: una plataforma de recepción con puerta, o PFAS a un anclaje certificado para quienes trabajen en el borde abierto.',
      cite: '1926.501(b)(1); 1926.502(d)(15)' },
    { id: 'dt-new-leading-edge', x: 66, y: 26, w: 22, h: 12, severity: 3,
      label: 'El borde de avance se movió',
      why: 'La cuadrilla de deck está una crujía más afuera. El plan de ayer cubría el borde de ayer.',
      fix: 'Vuelve a revisar la protección de la cuadrilla de deck cada vez que se mueva el borde. Pregunta, no supongas.',
      cite: '1926.760(a)(1); 1926.760(c)' },
    { id: 'dt-blockout-stripped', x: 64, y: 72.5, w: 11.3, h: 10.5, severity: 3,
      label: 'Quitaron la cimbra del hueco y la cubierta quedó a un lado',
      why: 'El plomero sacó la cimbra de una camisa, hizo a un lado la cubierta para trabajar y se fue por material.',
      fix: 'Las cubiertas se reponen en cuanto te alejas. Avísale al capataz de ese oficio y luego revisa cada hueco de la losa.',
      cite: '1926.501(b)(4)(i); 1926.502(i)(3)' },
    { id: 'dt-chase-still-open', x: 44, y: 83.5, w: 8.5, h: 7.8, severity: 3,
      label: 'El hueco de ducto de ayer sigue abierto',
      why: 'Colaron el concreto alrededor. Nadie lo tapó. El mismo hueco, otro día.',
      fix: 'Cubre, asegura, marca. Luego pregunta por qué el recorrido diario no lo detectó.',
      cite: '1926.501(b)(4)(i)' }
  ],
  decoys: [
    { id: 'dt-rail-fixed', x: 0.5, y: 73, w: 14, h: 22, label: 'Barandal del frente izquierdo vuelto a colgar',
      why: 'El borde abierto de ayer ya se arregló: los dos cables están de vuelta, tensados y con banderolas.' },
    { id: 'dt-cover-good', x: 81, y: 89.8, w: 9.4, h: 7.5, label: 'Cubierta marcada y con topes',
      why: 'Sigue marcada y sigue fija. Bien.' }
  ]
});

COURSE.addScene('roof-tomorrow', {
  src: 'assets/art/scene-roof-tomorrow.svg', w: 1600, h: 900,
  title: 'Techo de Riverside, a la mañana siguiente',
  alt: 'El mismo techo un día después: el techado se movió a la esquina noroeste, más allá de la línea de advertencia vieja; quitaron la malla del tragaluz para hacer los tapajuntas; una grúa está colocando una nueva unidad de techo cerca del pretil bajo del lado este, y la escotilla está cerrada.',
  hazards: [
    { id: 'rt-line-not-moved', x: 21.5, y: 36, w: 12, h: 23, severity: 3,
      label: 'El trabajo se movió, la línea de advertencia no',
      why: 'La cuadrilla está techando la esquina noroeste. La línea de advertencia sigue donde estaba el trabajo de ayer.',
      fix: 'Mueve la línea con el trabajo, a 6 pies como mínimo de cada borde alrededor del área de trabajo.',
      cite: '1926.502(f)(1)' },
    { id: 'rt-screen-removed', x: 56.5, y: 50, w: 12.5, h: 15, severity: 3,
      label: 'Quitaron la malla del tragaluz para los tapajuntas',
      why: 'La cuadrilla de tapajuntas necesita quitar la malla para trabajar. Ahora es un hueco abierto y están hincados justo al lado.',
      fix: 'PFAS para la cuadrilla de tapajuntas mientras la malla esté fuera, o una cubierta temporal. La malla se repone en el mismo turno.',
      cite: '1926.501(b)(4)(i)' },
    { id: 'rt-rtu-landing', x: 86.5, y: 47, w: 11.5, h: 26, severity: 3,
      label: 'Colocando una unidad de techo junto al pretil bajo',
      why: 'La grúa está bajando una unidad cerca del pretil de 24 pulgadas y el del cabo guía se está asomando por encima.',
      fix: 'Planea el izaje: barandal o PFAS en ese borde, cabo guía desde un lugar seguro y nadie entre la carga y el borde.',
      cite: '1926.501(b)(10); 1926.502(b)(1)' },
    { id: 'rt-skylight-still-open', x: 37, y: 58, w: 10.8, h: 12, severity: 3,
      label: 'El tragaluz de ayer sigue sin protección',
      why: 'Nadie le puso malla. Un peligro que viste ayer y no arreglaste es el casi accidente de hoy.',
      fix: 'Ponle malla o cúbrelo hoy. Anótalo en la hoja del recorrido hasta que quede cerrado.',
      cite: '1926.501(b)(4)(i)' }
  ],
  decoys: [
    { id: 'rt-hatch-closed', x: 70.8, y: 72, w: 8.6, h: 12, label: 'Escotilla cerrada',
      why: 'Tapa abajo, con el seguro puesto. Esa sí se arregló.' }
  ]
});
