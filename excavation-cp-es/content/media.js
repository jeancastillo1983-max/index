/* Images and videos for this course (docs/excavation-cp/BUILD-SPEC.md §9).
   Spanish edition: vid_m0, vid_m5 and vid_m6 swapped for the same channel's Spanish-language version
   (verified with the YouTube oEmbed endpoint on Nov 29 2026). The rest are English-only and say so in the title;
   list in dev/videos-english.txt. Posters that fail the PPE rule are branded title cards
   (node excavation-cp-es/dev/title-cards.js).
   Photos: none in v1.0 — module heroes use the player's illustrated fallback. */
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
            why: 'Cómo se arma y se coloca un escudo: nadie adentro mientras se levanta o se mueve.' }
});
