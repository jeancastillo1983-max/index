/* ==========================================================================
   Hotspot scenes (docs/silica-cp/BUILD-SPEC.md §8). Regions are % of the 1600×900 scene:
   x,y = top-left corner, w,h = size. Hazard ids are fixed — the exam uses them.
   Voice: Tasha, the designated silica competent person. "why" = why it matters,
   "fix" = what you do about it right now. Art: assets/art/scene-*.svg (silica-cp/dev/scene-gen).
   ========================================================================== */

COURSE.addScene('level1', {
  src: 'assets/art/scene-level1.svg', w: 1600, h: 900,
  title: 'Level 1 slab, 9:20 a.m.',
  alt: 'Riverside Level 1, closed in: Sal running a walk-behind saw with its water hose lying disconnected, a core rig drilling wet, a worker blowing dust off his pants with compressed air, an electrician on a stepladder at a panel in drifting dust, Dee dry-sweeping, a worker with a shrouded handheld grinder hooked to a bag-type shop vac that puffs dust, a grinder on a HEPA extractor wearing a respirator, and a worker dry-cutting the slab with a handheld saw. An exhaust fan sits idle under closed windows while haze hangs under the ceiling.',
  hazards: [
    { id: 'dry-cut-saw', x: 71, y: 75.5, w: 15.5, h: 22, severity: 3,
      label: 'Dry cutting with a handheld saw, indoors, no respirator',
      why: 'No water at the blade, so every pass throws a cloud. Indoors, Table 1 wants water feeding the blade AND an APF 10 respirator, whatever the shift length.',
      fix: 'Stop the cut. Hook up the water feed, set exhaust, and put him in a fit-tested APF 10 respirator before he starts again.',
      cite: '1926.1153(c)(1) Table 1 (ii)' },
    { id: 'water-off', x: 1, y: 52, w: 23, h: 15.5, severity: 3,
      label: 'Walk-behind saw running with the water hose disconnected',
      why: 'Sal\'s respirator is right, but the hose is lying on the floor. A dry blade means he\'s left Table 1, and the dust goes everywhere, not just to him.',
      fix: 'Kill the saw, reconnect the water, check it actually reaches the blade with enough flow to keep dust down, then restart.',
      cite: '1926.1153(c)(1) Table 1 (iv); 1926.1153(c)(2)(ii)' },
    { id: 'dry-sweep', x: 9, y: 75, w: 17, h: 24, severity: 2,
      label: 'Dee dry-sweeping slab dust with a push broom',
      why: 'A dry broom puts the settled dust right back in the air, at Dee\'s face height. Cleanup is often the dustiest job of the day.',
      fix: 'Swap the broom for a HEPA vac or mist the floor and wet-sweep. Show Dee how, and put it in the plan.',
      cite: '1926.1153(f)(1)' },
    { id: 'vac-wrong-filter', x: 40, y: 76.5, w: 10, h: 20, severity: 2,
      label: 'Grinder shroud hooked to a bag-type shop vac',
      why: 'The shroud is right; the vac isn\'t. No 99% filter, no filter cleaning, and the exhaust is blowing fine dust back out. That\'s not a Table 1 setup.',
      fix: 'Swap it for a dust extractor rated 25 cfm per inch of wheel, 99% filter, with a cyclone or filter cleaning. Check the airflow.',
      cite: '1926.1153(c)(1) Table 1 (xii)' },
    { id: 'bystander-downwind', x: 82, y: 33.5, w: 7.5, h: 30, severity: 3,
      label: 'Electrician working in another crew\'s dust',
      why: 'He isn\'t cutting anything, so nobody counts him. But he\'s standing in the drift from the dry cut. Restricting access keeps people who aren\'t doing the task out of the dust.',
      fix: 'Move him or move the work. Set a restricted area around dusty tasks and sequence trades so nobody works downwind.',
      cite: '1926.1153(g)(1)(iv)' },
    { id: 'compressed-air', x: 57, y: 44, w: 12.2, h: 16.5, severity: 2,
      label: 'Blowing dust off clothes with compressed air',
      why: 'Compressed air turns the dust on his pants into a cloud at breathing height. Only allowed with capture ventilation, or when nothing else works.',
      fix: 'Shut the nozzle off. Use a HEPA vac on clothes and surfaces, or wipe down wet. Keep the compressor for tools.',
      cite: '1926.1153(f)(2)' },
    { id: 'no-exhaust', x: 27, y: 28.5, w: 11.5, h: 15, severity: 2,
      label: 'Exhaust fan sitting idle, haze building under the ceiling',
      why: 'Windows shut, fan unplugged, duct lying loose. Indoors, visible dust that keeps accumulating means the exhaust isn\'t doing its job.',
      fix: 'Plug it in, run the duct out a window away from the clinic intakes, and watch the haze clear before you call it good.',
      cite: '1926.1153(c)(2)(i)' }
  ],
  decoys: [
    { id: 'wet-core-ok', x: 39, y: 33.5, w: 15.5, h: 27.5, label: 'Core rig drilling wet',
      why: 'Water on at the bit, slurry contained. Rig-mounted core drill with integrated water is a Table 1 row with no respirator needed. Nothing to fix.' },
    { id: 'respirator-ok', x: 51.5, y: 80, w: 8.6, h: 18, label: 'Grinding with a shroud, wearing a respirator',
      why: 'Shroud on the wheel, hooked to a real extractor, half-face respirator on. Indoors over 4 hours, that\'s exactly what Table 1 asks.' },
    { id: 'hepa-vac-ok', x: 61.5, y: 80.5, w: 7, h: 17, label: 'HEPA dust extractor',
      why: 'Rated extractor: HEPA filter, 25 cfm or more per inch of wheel, and a filter-cleaning button. This is the vac the shop vac should have been.' }
  ]
});

COURSE.addScene('clinic', {
  src: 'assets/art/scene-clinic.svg', w: 1600, h: 900,
  title: 'Next door: tuckpointing the clinic, 10:40 a.m.',
  alt: 'The open brick clinic next to Riverside: one mason grinding mortar joints with no shroud in a big dust cloud drifting into a wall air intake, across the clinic entrance and over a parked car; a second mason grinding with a shroud hooked to a HEPA vac, wearing a powered air-purifying respirator with a face shield.',
  hazards: [
    { id: 'grinder-no-shroud', x: 11.9, y: 46, w: 12.5, h: 30.5, severity: 3,
      label: 'Tuckpointing grinder with no shroud, no respirator',
      why: 'Mortar removal is one of the dustiest jobs there is. Table 1 wants a shroud and a dust collector on the grinder, plus a respirator even for a short shift.',
      fix: 'Stop. Shroud plus a collector with 25 cfm per inch of wheel, 99% filter and a cyclone or filter cleaning. APF 10 up to 4 hours, APF 25 over 4.',
      cite: '1926.1153(c)(1) Table 1 (xi)' },
    { id: 'intake-near', x: 28.8, y: 25.6, w: 11.3, h: 16.7, severity: 3,
      label: 'Dust drifting into the clinic\'s air intake',
      why: 'That louver feeds air to exam rooms full of patients. Whatever we put in front of it ends up inside.',
      fix: 'Get facilities to shut or cover the intake while we work this wall, or schedule this section after hours. Write it into the plan.',
      cite: 'Owner requirement; good practice' },
    { id: 'patients-walkway', x: 71.9, y: 27.8, w: 23.8, h: 50, severity: 2,
      label: 'Clinic entrance and walkway in the dust, no barrier',
      why: 'Patients and clinic staff walk right through our dust to get in the door. Nobody restricted the area or rerouted them.',
      fix: 'Barricade and sign the work zone, reroute foot traffic to another door with the owner, and keep the dust at the tool.',
      cite: 'Owner requirement; multi-employer site' },
    { id: 'dust-on-cars', x: 34.7, y: 83.9, w: 20.6, h: 15, severity: 1,
      label: 'Dust settling on cars in the lot',
      why: 'Dust landing 40 feet away is a sign it\'s escaping the tool. If it reaches the cars, it reached somebody\'s lungs on the way.',
      fix: 'Treat it as a failed control: fix the capture at the tool first. Then clean up with a HEPA vac or wet methods, not a blower.',
      cite: '1926.1153(c)(1) Table 1 (xi)' }
  ],
  decoys: [
    { id: 'apf25-ok', x: 49.7, y: 46, w: 8.1, h: 30.5, label: 'Mason in a powered air-purifying respirator',
      why: 'Loose-fitting PAPR with a face shield, rated APF 25. For tuckpointing over 4 hours, that\'s what Table 1 asks for.' },
    { id: 'shroud-vac-ok', x: 60, y: 48.3, w: 11.3, h: 27.8, label: 'Shroud and HEPA dust collector',
      why: 'Shrouded grinder on a rated collector. No cloud coming off this one. This is the setup the other mason should have.' }
  ]
});
