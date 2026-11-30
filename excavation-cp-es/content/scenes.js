/* ==========================================================================
   Hotspot scene registry (docs/excavation-cp/BUILD-SPEC.md §8). Regions are % of the 1600×900 scene:
   x,y = top-left corner, w,h = size. Hazard ids are fixed — modules and the exam use them.
   Art: excavation-cp/dev/scene-gen (node excavation-cp/dev/scene-gen/build.js).
   Voice: Tasha, newly designated excavation competent person. "why" = why it matters,
   "fix" = what you do about it right now.
   ========================================================================== */

COURSE.addScene('lateral', {
  src: 'assets/art/scene-lateral.svg', w: 1600, h: 900,
  title: 'Lateral pluvial, lote norte, 7:10 a. m.',
  alt: 'Corte de la zanja de 6½ pies para el lateral pluvial en arcilla: dos trabajadores colocando tubo entre paredes verticales sin caja, un montón de material excavado y una pila de tubos en el labio, una grieta en el suelo detrás del borde, agua en el fondo, una excavadora con el cucharón cargado sobre un ayudante, una escalera tirada en el pasto, banderitas de localización y una barricada.',
  hazards: [
    { id: 'unprotected-walls', x: 35, y: 53, w: 18.8, h: 22.5, severity: 3,
      label: 'Dos personas en un corte de 6½ pies con paredes rectas',
      why: 'A más de 5 pies, las paredes necesitan un sistema de protección. Una arcilla que aguantó toda la noche igual se puede venir abajo, y nadie le gana corriendo a una pared.',
      fix: 'Sácalos ya. Haz el talud, apuntala o pon la caja antes de que alguien vuelva a entrar.',
      cite: '1926.652(a)(1)' },
    { id: 'spoil-at-edge', x: 16.4, y: 38.8, w: 20.6, h: 14, severity: 3,
      label: 'Material excavado amontonado justo en el labio',
      why: 'Ese montón le carga peso a la pared que ya está deteniendo más, y los terrones ruedan directo sobre quien esté abajo.',
      fix: 'Que Wes lo retire por lo menos 2 pies del borde, más si el montón es grande, o usa un dispositivo de retención.',
      cite: '1926.651(j)(2)' },
    { id: 'tension-crack', x: 39, y: 46.5, w: 14.5, h: 5, severity: 3,
      label: 'Grieta paralela al borde',
      why: 'Una grieta de tensión detrás del labio es la pared avisándote que se está separando. Es evidencia de un posible derrumbe.',
      fix: 'Todos fuera de ese tramo ya. Mantén el tráfico y las cargas lejos de la grieta, y corrige la protección antes de volver a entrar.',
      cite: '1926.651(k)(2)' },
    { id: 'pipe-rolling', x: 54.5, y: 37, w: 10, h: 15.5, severity: 2,
      label: 'Tubos apilados en el borde, sin calzas',
      why: 'Un golpe y un tramo de tubo rueda adentro. Es pesado, es redondo y está justo encima de la cuadrilla.',
      fix: 'Retira la pila por lo menos 2 pies y cálzala o ponle estacas para que no pueda rodar.',
      cite: '1926.651(j)(2)' },
    { id: 'under-bucket', x: 71.5, y: 40.5, w: 6.5, h: 35, severity: 3,
      label: 'Ayudante parado debajo de un cucharón cargado',
      why: 'Un cucharón lleno son cientos de libras de tierra y acero. Se revienta una manguera o se resbala una mano y le cae encima.',
      fix: 'Para el giro. Nadie debajo del cucharón, nunca. Acuerden una señal con Wes y un lugar donde quedarse fuera de alcance.',
      cite: '1926.651(e)' },
    { id: 'water-pooling', x: 10.3, y: 64, w: 21.5, h: 14, severity: 2,
      label: 'Agua en el fondo, filtrándose de la pared',
      why: 'El agua ablanda el pie de la pared y puede cambiar cómo se comporta el suelo. Un suelo que filtra agua es tipo C.',
      fix: 'Sácala con la bomba y con alguien vigilándola, vuelve a clasificar el suelo y ajusta la protección antes de seguir trabajando.',
      cite: '1926.651(h)(1)' },
    { id: 'no-egress', x: 3.5, y: 41, w: 12.8, h: 6.3, severity: 2,
      label: 'La única escalera está tirada en el pasto',
      why: 'A partir de 4 pies de profundidad necesitas una salida a no más de 25 pies de recorrido lateral. En un derrumbe, cada segundo cuenta.',
      fix: 'Pon una escalera en la zanja cerca de la cuadrilla, que sobresalga 3 pies del borde, y agrega más para que nadie quede a más de 25 pies.',
      cite: '1926.651(c)(2)' }
  ],
  decoys: [
    { id: 'locate-marks-ok', x: 0, y: 47.3, w: 8, h: 5.5, label: 'Banderitas y pintura de localización recientes',
      why: 'Las marcas son recientes y las banderitas están paradas. Así se ve una localización vigente.' },
    { id: 'cones-ok', x: 93, y: 45.5, w: 7, h: 7, label: 'Conos y barricada al final del corte',
      why: 'La gente a pie no pasa por el extremo abierto. Bien.' }
  ]
});

COURSE.addScene('lateral-rain', {
  src: 'assets/art/scene-lateral-rain.svg', w: 1600, h: 900,
  title: 'Lateral pluvial, la mañana después de la tormenta',
  alt: 'El mismo lateral pluvial después de una noche de lluvia: Tasha en el borde con la bitácora de inspección, el material excavado escurrido hacia el labio, una grieta ancha detrás del borde, un pedazo de pared caído en el fondo, la caja de zanja inclinada con un hueco en su esquina superior, agua estancada en la caja, un abombamiento en la pared más allá de la caja, una escalera en la caja y una bomba funcionando.',
  hazards: [
    { id: 'sloughing-face', x: 10.5, y: 54, w: 15.5, h: 21.5, severity: 3,
      label: 'Se cayó un bloque de la pared',
      why: 'El desprendimiento es el suelo mostrándote que se está moviendo. Donde se cayó un pedazo, pueden seguir más.',
      fix: 'Nadie en ese tramo. Recórtalo o extiende la protección sobre él, y luego vuelve a inspeccionar.',
      cite: '1926.651(k)(2)' },
    { id: 'crack-widened', x: 39.2, y: 46.5, w: 13.8, h: 5, severity: 3,
      label: 'La grieta de ayer está más ancha y llena de agua',
      why: 'La lluvia se metió en la grieta durante la noche. Esa pared pesa más y está más débil que a la hora de salida.',
      fix: 'Nadie entra hasta que inspecciones todo el tramo y corrijas la protección. Mantén las cargas lejos de la grieta.',
      cite: '1926.651(k)(1)' },
    { id: 'water-in-box', x: 33, y: 70, w: 31, h: 6, severity: 2,
      label: 'Agua estancada en la caja',
      why: 'Con agua acumulada no se trabaja ahí adentro hasta controlarla, y puede socavar la caja por abajo.',
      fix: 'Sácala con la bomba y con alguien vigilándola, revisa debajo de los bordes de la caja si se fue suelo y luego decide.',
      cite: '1926.651(h)(1)' },
    { id: 'bulging-wall', x: 71.5, y: 56, w: 11, h: 17, severity: 3,
      label: 'Pared abombada más allá del final de la caja',
      why: 'Un abombamiento es una pared a punto de fallar. Está justo donde la cuadrilla sale por el extremo abierto de la caja.',
      fix: 'Saca a todos de esa área. Extiende la caja o haz el talud antes de que alguien trabaje cerca.',
      cite: '1926.651(k)(2)' },
    { id: 'spoil-slid', x: 12.5, y: 45.5, w: 19, h: 7.3, severity: 2,
      label: 'Material excavado escurrido hacia el borde',
      why: 'El material mojado se extendió hacia el labio durante la noche. Ya está a menos de 2 pies y se están cayendo terrones.',
      fix: 'Retíralo por lo menos 2 pies del borde antes de empezar, y tumba lo que esté suelto en la cara.',
      cite: '1926.651(j)(2)' },
    { id: 'box-shifted', x: 31.5, y: 51.7, w: 26, h: 8, severity: 3,
      label: 'Caja inclinada, con un hueco abierto arriba',
      why: 'La caja se movió durante la noche. Un hueco detrás del panel deja que el suelo la empuje y le caiga a quien vaya saliendo.',
      fix: 'Nadie en la caja. Vuelve a colocarla o rellena según los datos del fabricante, y vuelve a inspeccionar antes de entrar.',
      cite: '1926.652(g)(1)(ii)' }
  ],
  decoys: [
    { id: 'ladder-ok', x: 59.5, y: 42, w: 4.5, h: 27, label: 'Escalera dentro de la caja, 3 pies arriba del borde',
      why: 'La escalera está dentro del área protegida y sobresale del punto de llegada. Así va.' },
    { id: 'pump-running-ok', x: 89.5, y: 45.5, w: 8.5, h: 7, label: 'Bomba funcionando, descarga dirigida lejos',
      why: 'La bomba está funcionando y la descarga va lejos de la zanja, no de regreso. Que alguien la vigile.' }
  ]
});

COURSE.addScene('street', {
  src: 'assets/art/scene-street.svg', w: 1600, h: 900,
  title: 'Conexión en Riverside Avenue, sábado 8:20 a. m.',
  alt: 'Corte de la zanja sanitaria de 11 pies bajo Riverside Avenue: una caja de zanja de 8 pies con 3 pies de arena vertical encima y un hueco detrás, un trabajador en la caja, Nina colocando tubo más allá del extremo abierto de la caja, una línea de gas amarilla expuesta y colgando en la pared del fondo, asfalto volado sobre un hueco al final del corte, un camión de volteo cargado estacionado en el labio, un banderero en el carril sin chaleco, una escalera en la caja y marcas amarillas de gas en el pavimento.',
  hazards: [
    { id: 'box-too-short', x: 50, y: 44.5, w: 11.8, h: 7, severity: 3,
      label: 'Caja 3 pies abajo del nivel del suelo, pared vertical encima',
      why: 'Una caja de 8 pies en un corte de 11 pies deja 3 pies de arena recta encima de la cuadrilla. Esa arena se viene por arriba.',
      fix: 'Haz el talud del suelo arriba de la caja según el Apéndice B, con la caja por lo menos 18 pulgadas arriba del corte vertical, o apila cajas o usa una más alta.',
      cite: '1926.652(c)(2); App. B' },
    { id: 'gap-behind-box', x: 34.5, y: 43, w: 15, h: 10.5, severity: 3,
      label: 'Hueco abierto detrás del panel de la caja',
      why: 'La arena ya está corriendo hacia el hueco. La pared puede moverse hacia ahí y empujar o voltear la caja.',
      fix: 'Rellena el hueco o pon la caja pegada a las paredes, como lo piden los datos del fabricante.',
      cite: '1926.652(g)(1)(ii)' },
    { id: 'worker-outside-box', x: 70.5, y: 57.8, w: 6.4, h: 20.2, severity: 3,
      label: 'Nina colocando tubo más allá del extremo abierto de la caja',
      why: 'La caja solo protege lo que está adentro. Dos pasos fuera del extremo y está en un corte de 11 pies sin protección.',
      fix: 'Regrésala adentro. Avanza la caja o pon una segunda antes de que el tubo pase del extremo.',
      cite: '1926.652(a)(1); 1926.652(g)(1)(iii)' },
    { id: 'undermined-pavement', x: 12, y: 40.8, w: 10.5, h: 15.5, severity: 2,
      label: 'Asfalto volado sobre un hueco',
      why: 'La base se lavó debajo del pavimento. Esa losa cae a la zanja sin avisar.',
      fix: 'Corta con sierra y quita la parte volada, o sopórtala, antes de que alguien trabaje debajo.',
      cite: '1926.651(i)(3)' },
    { id: 'gas-line-unsupported', x: 77, y: 47.5, w: 23, h: 10, severity: 3,
      label: 'Línea principal de gas expuesta y colgando, sin nada abajo',
      why: 'El suelo sostenía esa línea. Ahora está colgada de sus juntas, y si se rompe hay gas en la zanja.',
      fix: 'Sopórtala o cuélgala con eslingas según lo que pida la compañía de gas, y mantén el cucharón y la cuadrilla lejos hasta que quede asegurada.',
      cite: '1926.651(b)(4)' },
    { id: 'no-hivis-traffic', x: 11, y: 21.5, w: 6.8, h: 16.5, severity: 2,
      label: 'Banderero junto al tráfico vivo, sin chaleco',
      why: 'Los conductores tienen que verlo a tiempo. Sin alta visibilidad es una figura gris en una calle gris.',
      fix: 'Chaleco de alta visibilidad puesto antes de volver al carril. Hay que traer repuestos en cada camioneta.',
      cite: '1926.651(d)' },
    { id: 'truck-at-edge', x: 37, y: 21, w: 23, h: 20.5, severity: 3,
      label: 'Camión de volteo cargado estacionado en el labio',
      why: 'Toneladas de camión y tierra justo en el borde cargan la pared que está sobre la cuadrilla, y el chofer no ve el borde.',
      fix: 'Retíralo por lo menos 2 pies, más si la carga lo requiere. Usa topes o un señalero cuando se eche en reversa.',
      cite: '1926.651(f); 1926.651(j)(2)' }
  ],
  decoys: [
    { id: 'ladder-in-box-ok', x: 61.8, y: 30, w: 4.5, h: 47, label: 'Escalera dentro de la caja, sobresale del nivel del suelo',
      why: 'Está dentro de la caja y por lo menos 3 pies arriba del punto de llegada. Esa es la salida.' },
    { id: 'paint-marks-ok', x: 82, y: 32.5, w: 17.5, h: 5.5, label: 'Marcas amarillas de gas en el pavimento',
      why: 'La línea de gas está marcada y las marcas son recientes. Buena localización.' }
  ]
});

COURSE.addScene('pit', {
  src: 'assets/art/scene-pit.svg', w: 1600, h: 900,
  title: 'Excavación del foso del elevador, 10:40 a. m.',
  alt: 'Corte del foso del elevador de 8 pies en arena y relleno: un generador en el borde izquierdo con el escape entrando al foso, una cara izquierda empinada con la arena desmoronándose y agua filtrándose en su parte baja, un trabajador cargando una caja por un pasillo de tablones en el borde de atrás, una rampa con travesaños en la cara de atrás, un trabajador rastrillando en el talud derecho justo encima de un compañero arrodillado, la base de una grúa torre en el borde derecho con suelo excavado debajo de su zapata, y un montón de material excavado bien retirado.',
  hazards: [
    { id: 'slope-too-steep', x: 21, y: 43.2, w: 7.5, h: 14.5, severity: 3,
      label: 'Cara izquierda demasiado empinada para arena',
      why: 'La arena y el relleno viejo son tipo C: 1½ a 1, unos 34 grados. Esta cara está más cerca de 1 a 1, y ya se está desmoronando.',
      fix: 'Mantén a la gente lejos de esa cara y tiéndela a 1½:1, o pon apuntalamiento o un escudo.',
      cite: '1926.652(b)(1); App. B Table B-1' },
    { id: 'generator-exhaust', x: 4, y: 29, w: 20.5, h: 14, severity: 3,
      label: 'Escape del generador entrando al foso',
      why: 'El escape pesa más de lo que crees y se acumula en un hoyo. El monóxido de carbono no avisa.',
      fix: 'Aleja el generador y ponlo a favor del viento, prueba el aire antes de que alguien entre y sigue probando mientras trabajan.',
      cite: '1926.651(g)(1)' },
    { id: 'edge-no-barrier', x: 29.5, y: 25, w: 25.5, h: 17, severity: 2,
      label: 'Pasillo junto a una caída de 8 pies, sin barrera',
      why: 'Va viendo la caja que trae en las manos, no el borde. Un mal paso y son 8 pies para abajo.',
      fix: 'Retira el pasillo, o pon barandal o barricadas a lo largo del borde.',
      cite: '1926.501(b)(7); 1926.651(l)' },
    { id: 'worker-on-face-above', x: 56.5, y: 38, w: 13, h: 33, severity: 3,
      label: 'Rastrillando en el talud justo encima de un compañero',
      why: 'Cualquier cosa que suelte, o él mismo, se resbala directo sobre el hombre arrodillado al pie.',
      fix: 'Para a uno de los dos. Nadie trabaja en la cara encima de otra persona, a menos que la de abajo esté protegida.',
      cite: '1926.652(f)' },
    { id: 'seepage-face', x: 26.5, y: 58.5, w: 11, h: 13, severity: 3,
      label: 'Agua filtrándose de la cara',
      why: 'El agua que se filtra libremente de la cara la hace tipo C, y está lavando el pie de un talud que ya está demasiado empinado.',
      fix: 'Aleja a la gente de esa cara, controla el agua y vuelve a revisar la clasificación y el talud.',
      cite: '1926.651(h)(1); App. A' },
    { id: 'footing-undermined', x: 78.5, y: 36, w: 15.5, h: 15.5, severity: 3,
      label: 'Zapata de la base de la grúa socavada en el borde',
      why: 'Alguien emparejó la parte de arriba y escarbó debajo de la zapata. Esa base carga una grúa torre.',
      fix: 'Deja de escarbar ahí. Consigue un apuntalamiento o recalce diseñado, o la aprobación de un PE, antes de sacar más suelo.',
      cite: '1926.651(i)(2)' }
  ],
  decoys: [
    { id: 'ramp-ok', x: 37.5, y: 42.5, w: 13, h: 26, label: 'Rampa con travesaños para entrar y salir',
      why: 'Una rampa con travesaños por la cara de atrás le da a la cuadrilla una forma segura de entrar y salir.' },
    { id: 'spoil-set-back-ok', x: 66, y: 29, w: 12.5, h: 8, label: 'Material excavado bien retirado',
      why: 'El montón está bien retirado del borde. Eso es lo que queremos en todos lados.' }
  ]
});
