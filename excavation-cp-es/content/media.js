/* Images and videos for this course (docs/excavation-cp/BUILD-SPEC.md §9).
   Spanish edition: vid_m0, vid_m5 and vid_m6 swapped for the same channel's Spanish-language version
   (verified with the YouTube oEmbed endpoint on Nov 29 2026). The rest are English-only and say so in the title;
   list in dev/videos-english.txt. Posters that fail the PPE rule are branded title cards
   (node excavation-cp-es/dev/title-cards.js).
   Fotos: dominio público (NIOSH) y CC BY 2.0 (MTA) de Wikimedia Commons, revisadas por EPP y recortadas (las mismas del curso en inglés). */
COURSE.addMedia({
  vid_m0: { type: 'video', youtube: 'Ym5UIJArWbs', title: 'Seguridad en Zanjas', channel: 'NAHBTV (National Association of Home Builders)',
            poster: 'assets/video/Ym5UIJArWbs.jpg', url: 'https://www.youtube.com/watch?v=Ym5UIJArWbs', duration: '7:46',
            why: 'Un resumen en palabras sencillas de los peligros que cubre este curso: derrumbes, salidas, material excavado y equipo.' },
  vid_m1: { type: 'video', youtube: 'uLs1_8yohb8', title: 'Derrumbe de zanja: un inspector de Oregon OSHA lo grabó en video (video en inglés)', channel: 'Oregon OSHA',
            poster: 'assets/video/uLs1_8yohb8.jpg', url: 'https://www.youtube.com/watch?v=uLs1_8yohb8', duration: '1:31',
            why: 'Qué tan rápido se viene abajo una pared, sin ningún aviso que le diera tiempo a quien estuviera en la zanja.' },
  vid_m4: { type: 'video', youtube: '29lCiaj3OIk', title: 'Seguridad en zanjas y excavaciones (video en inglés)', channel: 'NAHBTV (National Association of Home Builders)',
            poster: 'assets/video/29lCiaj3OIk.jpg', url: 'https://www.youtube.com/watch?v=29lCiaj3OIk', duration: '4:12',
            why: 'Salidas, material excavado retirado del borde y protección dentro de una caja de zanja en una obra real.' },
  vid_m5: { type: 'video', youtube: 'xU__8cJ4dEY', title: 'Excavaciones en la Construcción: Clasificación del Suelo', channel: 'U.S. Department of Labor (OSHA)',
            poster: 'assets/video/xU__8cJ4dEY.jpg', url: 'https://www.youtube.com/watch?v=xU__8cJ4dEY', duration: '14:00',
            why: 'OSHA explica las pruebas visuales y manuales del suelo y los tipos A, B y C.' },
  vid_m6: { type: 'video', youtube: 'oRrnNUws7_k', title: 'Excavaciones en la Construcción: Excavaciones', channel: 'U.S. Department of Labor (OSHA)',
            poster: 'assets/video/oRrnNUws7_k.jpg', url: 'https://www.youtube.com/watch?v=oRrnNUws7_k', duration: '11:59',
            why: 'OSHA sobre los sistemas de protección: cuándo se exigen y cómo se comparan el talud, el apuntalamiento y los escudos.' },
  vid_m6_box: { type: 'video', youtube: '5hKiTVu_r7k', title: 'Ensamblaje: escudo de zanja estándar con separadores de 8 pies (video en inglés)', channel: 'NAXSA (North American Excavation Shoring Association)',
            poster: 'assets/video/5hKiTVu_r7k.jpg', url: 'https://www.youtube.com/watch?v=5hKiTVu_r7k', duration: '4:08',
            why: 'Cómo se arma y se coloca un escudo: nadie adentro mientras se levanta o se mueve.' },
  img_m3_hero: { type: 'image', src: 'assets/img/m3-hero-excavator-street.jpg', alt: 'Una excavadora excava para colocar una caja de zanja en una obra en la ciudad, con el material excavado amontonado junto a la excavación.',
            credit: 'Foto: MTA Capital Construction Mega Projects / Wikimedia Commons (recortada)', license: 'CC BY 2.0',
            source: 'https://commons.wikimedia.org/wiki/File:Excavation_for_a_trench_box_west_of_Queens_Boulevard._(CQ033,_08-16-2018)_(44048208672).jpg' },
  img_m4_hero: { type: 'image', src: 'assets/img/m4-hero-ladder-spoil.jpg', alt: 'Una caja de zanja colocada en el suelo con una escalera de extensión y un montón de material excavado, en una clase de seguridad en zanjas.',
            credit: 'Foto: National Institute for Occupational Safety and Health (NIOSH) / Wikimedia Commons', license: 'Dominio público (obra del gobierno de EE. UU.)',
            source: 'https://commons.wikimedia.org/wiki/File:Trench_safety_-_ladder2_(9247869859).jpg' },
  img_m6_hero: { type: 'image', src: 'assets/img/m6-hero-box-lowered.jpg', alt: 'Una retroexcavadora baja una caja de zanja de acero dentro de una zanja con cadenas.',
            credit: 'Foto: National Institute for Occupational Safety and Health (NIOSH) / Wikimedia Commons', license: 'Dominio público (obra del gobierno de EE. UU.)',
            source: 'https://commons.wikimedia.org/wiki/File:Trench_safety_-_backhoe_lowering_trench_box_into_trench_(9247884221).jpg' },
  img_box_rigged: { type: 'image', src: 'assets/img/box-rigged-lift.jpg', alt: 'Una caja de zanja amarrada con cadenas en sus puntos de izaje, levantada por el cucharón de una excavadora.',
            credit: 'Foto: National Institute for Occupational Safety and Health (NIOSH) / Wikimedia Commons', license: 'Dominio público (obra del gobierno de EE. UU.)',
            source: 'https://commons.wikimedia.org/wiki/File:Trench_safety_-_lifting_a_properly_rigged_trench_box_(9247877887).jpg' },
  img_trench_ladder: { type: 'image', src: 'assets/img/trench-box-ladder.jpg', alt: 'Una escalera de extensión dentro de una caja de zanja pequeña colocada en una excavación.',
            credit: 'Foto: National Institute for Occupational Safety and Health (NIOSH) / Wikimedia Commons (recortada)', license: 'Dominio público (obra del gobierno de EE. UU.)',
            source: 'https://commons.wikimedia.org/wiki/File:Trench_box.jpg' }
});
