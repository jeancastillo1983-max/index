/* Images and videos for this course (docs/excavation-cp/BUILD-SPEC.md §9).
   Videos verified with the YouTube oEmbed endpoint on Nov 29 2026. Posters that failed the PPE rule
   were replaced with branded title cards (excavation-cp/dev/title-cards.js).
   Photos: none in v1.0 — Wikimedia Commons and other photo hosts were unreachable from the build
   environment; module heroes use the player's illustrated fallback. */
COURSE.addMedia({
  vid_m0: { type: 'video', youtube: 'pP046HTKjkU', title: 'Construction Safety: Trenching and Excavation Safety', channel: 'NAHBTV (National Association of Home Builders)',
            poster: 'assets/video/pP046HTKjkU.jpg', url: 'https://www.youtube.com/watch?v=pP046HTKjkU', duration: '7:29',
            why: 'A plain-language overview of the hazards this course covers: cave-ins, egress, spoil and equipment.' },
  vid_m1: { type: 'video', youtube: 'uLs1_8yohb8', title: 'Trench Cave In: Oregon OSHA compliance officer caught cave in on tape', channel: 'Oregon OSHA',
            poster: 'assets/video/uLs1_8yohb8.jpg', url: 'https://www.youtube.com/watch?v=uLs1_8yohb8', duration: '1:31',
            why: 'How fast a wall lets go, with no warning anyone in the trench could have acted on.' },
  vid_m4: { type: 'video', youtube: '29lCiaj3OIk', title: 'Trenching & Excavation Safety', channel: 'NAHBTV (National Association of Home Builders)',
            poster: 'assets/video/29lCiaj3OIk.jpg', url: 'https://www.youtube.com/watch?v=29lCiaj3OIk', duration: '4:12',
            why: 'Egress, spoil set back, and protection inside a trench box on a working site.' },
  vid_m5: { type: 'video', youtube: 'o60TBPnrJgg', title: 'Excavations in Construction: Soil Classification', channel: 'U.S. Department of Labor (OSHA)',
            poster: 'assets/video/o60TBPnrJgg.jpg', url: 'https://www.youtube.com/watch?v=o60TBPnrJgg', duration: '11:12',
            why: 'OSHA walks through visual and manual soil tests and Type A, B and C.' },
  vid_m6: { type: 'video', youtube: 'cFYkeT0Yk6k', title: 'Excavations in Construction: Trenching', channel: 'U.S. Department of Labor (OSHA)',
            poster: 'assets/video/cFYkeT0Yk6k.jpg', url: 'https://www.youtube.com/watch?v=cFYkeT0Yk6k', duration: '9:02',
            why: 'OSHA on protective systems: when they are required and how sloping, shoring and shields compare.' },
  vid_m6_box: { type: 'video', youtube: '5hKiTVu_r7k', title: 'Assembly: Standard Trench Shield with 8 ft Spreaders', channel: 'NAXSA (North American Excavation Shoring Association)',
            poster: 'assets/video/5hKiTVu_r7k.jpg', url: 'https://www.youtube.com/watch?v=5hKiTVu_r7k', duration: '4:08',
            why: 'How a shield goes together and is set: nobody inside while it is lifted or moved.' }
});
