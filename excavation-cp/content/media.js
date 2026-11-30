/* Images and videos for this course (docs/excavation-cp/BUILD-SPEC.md §9).
   Videos verified with the YouTube oEmbed endpoint on Nov 29 2026. Posters that failed the PPE rule
   were replaced with branded title cards (excavation-cp/dev/title-cards.js).
   Photos: public domain (NIOSH) and CC BY 2.0 (MTA) from Wikimedia Commons, PPE-checked and cropped;
   modules without a suitable photo use the player's illustrated fallback. */
COURSE.addMedia({
  img_m3_hero: { type: 'image', src: 'assets/img/m3-hero-excavator-street.jpg', alt: 'An excavator digging for a trench box at an urban construction site, spoil piled beside the excavation.',
            credit: 'Photo: MTA Capital Construction Mega Projects / Wikimedia Commons (cropped)', license: 'CC BY 2.0',
            source: 'https://commons.wikimedia.org/wiki/File:Excavation_for_a_trench_box_west_of_Queens_Boulevard._(CQ033,_08-16-2018)_(44048208672).jpg' },
  img_m4_hero: { type: 'image', src: 'assets/img/m4-hero-ladder-spoil.jpg', alt: 'A trench box set in the ground with an extension ladder and a spoil pile, at a trenching safety class.',
            credit: 'Photo: National Institute for Occupational Safety and Health (NIOSH) / Wikimedia Commons', license: 'Public domain (U.S. government work)',
            source: 'https://commons.wikimedia.org/wiki/File:Trench_safety_-_ladder2_(9247869859).jpg' },
  img_m6_hero: { type: 'image', src: 'assets/img/m6-hero-box-lowered.jpg', alt: 'A backhoe lowering a steel trench box into a trench on chains.',
            credit: 'Photo: National Institute for Occupational Safety and Health (NIOSH) / Wikimedia Commons', license: 'Public domain (U.S. government work)',
            source: 'https://commons.wikimedia.org/wiki/File:Trench_safety_-_backhoe_lowering_trench_box_into_trench_(9247884221).jpg' },
  img_box_rigged: { type: 'image', src: 'assets/img/box-rigged-lift.jpg', alt: 'A trench box rigged with chains at its lift points, lifted by an excavator bucket.',
            credit: 'Photo: National Institute for Occupational Safety and Health (NIOSH) / Wikimedia Commons', license: 'Public domain (U.S. government work)',
            source: 'https://commons.wikimedia.org/wiki/File:Trench_safety_-_lifting_a_properly_rigged_trench_box_(9247877887).jpg' },
  img_trench_ladder: { type: 'image', src: 'assets/img/trench-box-ladder.jpg', alt: 'An extension ladder inside a small trench box set in an excavation.',
            credit: 'Photo: National Institute for Occupational Safety and Health (NIOSH) / Wikimedia Commons (cropped)', license: 'Public domain (U.S. government work)',
            source: 'https://commons.wikimedia.org/wiki/File:Trench_box.jpg' },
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
