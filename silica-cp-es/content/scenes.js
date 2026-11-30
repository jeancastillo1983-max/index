/* ==========================================================================
   Hotspot scenes (docs/silica-cp/BUILD-SPEC.md §8). Regions are % of the 1600×900 scene:
   x,y = top-left corner, w,h = size. Hazard ids are fixed — the exam uses them.
   Voice: Tasha, the designated silica competent person. "why" = why it matters,
   "fix" = what you do about it right now. Art: assets/art/scene-*.svg (silica-cp/dev/scene-gen).
   ========================================================================== */

COURSE.addScene('level1', {
  src: 'assets/art/scene-level1.svg', w: 1600, h: 900,
  title: 'Losa del Nivel 1, 9:20 a. m.',
  alt: 'El Nivel 1 de Riverside, ya cerrado: Sal opera una sierra de empuje con la manguera de agua tirada y desconectada, un taladro sacanúcleos perfora en húmedo, un trabajador se sacude el polvo del pantalón con aire comprimido, un electricista en una escalera de tijera trabaja en un tablero entre el polvo que flota, Dee barre en seco, un trabajador con una esmeriladora con cubierta conectada a una aspiradora común de bolsa que suelta polvo, otro esmerila con un extractor HEPA y respirador puesto, y un trabajador corta la losa en seco con una sierra portátil. Un extractor de aire está apagado bajo las ventanas cerradas mientras la neblina de polvo se acumula bajo el techo.',
  hazards: [
    { id: 'dry-cut-saw', x: 71, y: 75.5, w: 15.5, h: 22, severity: 3,
      label: 'Corte en seco con sierra portátil, bajo techo, sin respirador',
      why: 'No hay agua en el disco, así que cada pasada levanta una nube. Bajo techo, la Tabla 1 pide agua continua al disco Y un respirador APF 10, sin importar cuánto dure el turno.',
      fix: 'Para el corte. Conecta el agua, pon extracción de aire y que traiga un respirador APF 10 con prueba de ajuste antes de volver a empezar.',
      cite: '1926.1153(c)(1) Table 1 (ii)' },
    { id: 'water-off', x: 1, y: 52, w: 23, h: 15.5, severity: 3,
      label: 'Sierra de empuje trabajando con la manguera de agua desconectada',
      why: 'El respirador de Sal está bien, pero la manguera está tirada en el piso. Con el disco en seco ya se salió de la Tabla 1, y el polvo se va a todos lados, no nada más a él.',
      fix: 'Apaga la sierra, vuelve a conectar el agua, revisa que de verdad llegue al disco con suficiente flujo para bajar el polvo, y luego arranca otra vez.',
      cite: '1926.1153(c)(1) Table 1 (iv); 1926.1153(c)(2)(ii)' },
    { id: 'dry-sweep', x: 9, y: 75, w: 17, h: 24, severity: 2,
      label: 'Dee barriendo en seco el polvo de la losa con una escoba',
      why: 'La escoba en seco vuelve a levantar el polvo asentado, justo a la altura de la cara de Dee. La limpieza muchas veces es el trabajo con más polvo del día.',
      fix: 'Cambia la escoba por una aspiradora HEPA, o moja el piso y barre en húmedo. Enséñale a Dee cómo, y ponlo en el plan.',
      cite: '1926.1153(f)(1)' },
    { id: 'vac-wrong-filter', x: 40, y: 76.5, w: 10, h: 20, severity: 2,
      label: 'Cubierta de esmeriladora conectada a una aspiradora común (shop vac) de bolsa',
      why: 'La cubierta está bien; la aspiradora no. No tiene filtro del 99 %, ni limpieza del filtro, y el escape está soltando polvo fino otra vez. Eso no es un arreglo de la Tabla 1.',
      fix: 'Cámbiala por un extractor de polvo de 25 cfm por pulgada de disco, filtro del 99 %, con ciclón o limpieza del filtro. Revisa el flujo de aire.',
      cite: '1926.1153(c)(1) Table 1 (xii)' },
    { id: 'bystander-downwind', x: 82, y: 33.5, w: 7.5, h: 30, severity: 3,
      label: 'Electricista trabajando en el polvo de otra cuadrilla',
      why: 'No está cortando nada, así que nadie lo toma en cuenta. Pero está parado donde llega el polvo del corte en seco. Restringir el acceso mantiene fuera del polvo a quien no está haciendo la tarea.',
      fix: 'Muévelo a él o mueve el trabajo. Marca un área restringida alrededor de las tareas con polvo y organiza a los oficios para que nadie trabaje donde le llega el polvo.',
      cite: '1926.1153(g)(1)(iv)' },
    { id: 'compressed-air', x: 57, y: 44, w: 12.2, h: 16.5, severity: 2,
      label: 'Sacudiéndose el polvo de la ropa con aire comprimido',
      why: 'El aire comprimido convierte el polvo de su pantalón en una nube a la altura de la respiración. Solo se permite con ventilación de captura, o cuando nada más funciona.',
      fix: 'Cierra la boquilla. Usa una aspiradora HEPA en la ropa y las superficies, o limpia con trapo húmedo. El compresor es para las herramientas.',
      cite: '1926.1153(f)(2)' },
    { id: 'no-exhaust', x: 27, y: 28.5, w: 11.5, h: 15, severity: 2,
      label: 'Extractor de aire apagado, neblina de polvo acumulándose bajo el techo',
      why: 'Ventanas cerradas, extractor desconectado, ducto suelto. Bajo techo, si el polvo visible se sigue acumulando, la extracción no está haciendo su trabajo.',
      fix: 'Conéctalo, saca el ducto por una ventana lejos de las tomas de aire de la clínica, y espera a que se despeje la neblina antes de darlo por bueno.',
      cite: '1926.1153(c)(2)(i)' }
  ],
  decoys: [
    { id: 'wet-core-ok', x: 39, y: 33.5, w: 15.5, h: 27.5, label: 'Taladro sacanúcleos perforando en húmedo',
      why: 'Agua en la broca, lodo contenido. El taladro sacanúcleos montado en base con agua integrada es un renglón de la Tabla 1 que no pide respirador. Nada que corregir.' },
    { id: 'respirator-ok', x: 51.5, y: 80, w: 8.6, h: 18, label: 'Esmerilando con cubierta y con respirador puesto',
      why: 'Cubierta en el disco, conectada a un extractor de verdad, respirador de media cara puesto. Bajo techo y más de 4 horas, eso es justo lo que pide la Tabla 1.' },
    { id: 'hepa-vac-ok', x: 61.5, y: 80.5, w: 7, h: 17, label: 'Extractor de polvo HEPA',
      why: 'Extractor con especificaciones: filtro HEPA, 25 cfm o más por pulgada de disco y botón de limpieza del filtro. Esta es la aspiradora que debió haber sido la shop vac.' }
  ]
});

COURSE.addScene('clinic', {
  src: 'assets/art/scene-clinic.svg', w: 1600, h: 900,
  title: 'Al lado: rejuntado de la clínica, 10:40 a. m.',
  alt: 'La clínica de ladrillo abierta junto a Riverside: un albañil esmerila juntas de mortero sin cubierta, dentro de una gran nube de polvo que se mete por una toma de aire del muro, cruza la entrada de la clínica y cae sobre un carro estacionado; un segundo albañil esmerila con cubierta conectada a una aspiradora HEPA, con un respirador purificador de aire motorizado (PAPR) con careta.',
  hazards: [
    { id: 'grinder-no-shroud', x: 11.9, y: 46, w: 12.5, h: 30.5, severity: 3,
      label: 'Esmeriladora de rejuntado sin cubierta y sin respirador',
      why: 'Quitar mortero es de los trabajos con más polvo que hay. La Tabla 1 pide cubierta y colector de polvo en la esmeriladora, y además respirador aunque el turno sea corto.',
      fix: 'Para. Cubierta más un colector de 25 cfm por pulgada de disco, filtro del 99 % y ciclón o limpieza del filtro. APF 10 hasta 4 horas, APF 25 por más de 4.',
      cite: '1926.1153(c)(1) Table 1 (xi)' },
    { id: 'intake-near', x: 28.8, y: 25.6, w: 11.3, h: 16.7, severity: 3,
      label: 'Polvo metiéndose en la toma de aire de la clínica',
      why: 'Esa rejilla le da aire a consultorios llenos de pacientes. Lo que pongamos enfrente termina adentro.',
      fix: 'Pide a mantenimiento que cierre o tape la toma mientras trabajamos este muro, o programa esta sección fuera de horario. Escríbelo en el plan.',
      cite: 'Owner requirement; good practice' },
    { id: 'patients-walkway', x: 71.9, y: 27.8, w: 23.8, h: 50, severity: 2,
      label: 'Entrada y banqueta de la clínica en el polvo, sin barrera',
      why: 'Pacientes y personal de la clínica pasan justo por nuestro polvo para llegar a la puerta. Nadie restringió el área ni los mandó por otro lado.',
      fix: 'Pon barricadas y letreros en la zona de trabajo, acuerda con el dueño mandar a la gente por otra puerta, y mantén el polvo en la herramienta.',
      cite: 'Owner requirement; multi-employer site' },
    { id: 'dust-on-cars', x: 34.7, y: 83.9, w: 20.6, h: 15, severity: 1,
      label: 'Polvo cayendo sobre los carros del estacionamiento',
      why: 'Si el polvo cae a 40 pies de distancia, se está escapando de la herramienta. Si llega a los carros, en el camino llegó a los pulmones de alguien.',
      fix: 'Trátalo como un control que falló: primero arregla la captura en la herramienta. Luego limpia con aspiradora HEPA o métodos húmedos, no con sopladora.',
      cite: '1926.1153(c)(1) Table 1 (xi)' }
  ],
  decoys: [
    { id: 'apf25-ok', x: 49.7, y: 46, w: 8.1, h: 30.5, label: 'Albañil con respirador purificador de aire motorizado (PAPR)',
      why: 'PAPR holgado con careta, con APF 25. Para rejuntado de más de 4 horas, eso es lo que pide la Tabla 1.' },
    { id: 'shroud-vac-ok', x: 60, y: 48.3, w: 11.3, h: 27.8, label: 'Cubierta y colector de polvo HEPA',
      why: 'Esmeriladora con cubierta en un colector con especificaciones. De esta no sale ninguna nube. Este es el arreglo que debería tener el otro albañil.' }
  ]
});
