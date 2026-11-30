/* ==========================================================================
   Hotspot scene registry (docs/excavation-cp/BUILD-SPEC.md §8). Regions are % of the 1600×900 scene:
   x,y = top-left corner, w,h = size. Hazard ids are fixed — modules and the exam use them.
   Art: excavation-cp/dev/scene-gen (node excavation-cp/dev/scene-gen/build.js).
   Voice: Tasha, newly designated excavation competent person. "why" = why it matters,
   "fix" = what you do about it right now.
   ========================================================================== */

COURSE.addScene('lateral', {
  src: 'assets/art/scene-lateral.svg', w: 1600, h: 900,
  title: 'Storm lateral, north lot, 7:10 a.m.',
  alt: 'Cutaway of the 6½-foot storm lateral trench in clay: two workers setting pipe between vertical walls with no box, a spoil pile and a pipe stack on the lip, a crack in the ground behind the edge, water on the floor, an excavator with a loaded bucket over a laborer, a ladder lying in the grass, locate flags and a barricade.',
  hazards: [
    { id: 'unprotected-walls', x: 35, y: 53, w: 18.8, h: 22.5, severity: 3,
      label: 'Two people in a 6½-ft cut with straight walls',
      why: 'Over 5 feet, the walls need a protective system. Clay that stood all night can still let go, and nobody outruns a wall.',
      fix: 'Get them out now. Slope it, shore it or set the box before anyone goes back in.',
      cite: '1926.652(a)(1)' },
    { id: 'spoil-at-edge', x: 16.4, y: 38.8, w: 20.6, h: 14, severity: 3,
      label: 'Spoil piled right on the lip',
      why: 'That pile loads the wall that\'s already holding back the most, and clods roll straight in on whoever\'s below.',
      fix: 'Have Wes pull it back at least 2 feet from the edge, farther for a big pile, or use a retaining device.',
      cite: '1926.651(j)(2)' },
    { id: 'tension-crack', x: 39, y: 46.5, w: 14.5, h: 5, severity: 3,
      label: 'Crack running parallel to the edge',
      why: 'A tension crack behind the lip is the wall telling you it\'s pulling away. That\'s evidence of a possible cave-in.',
      fix: 'Everyone out of that stretch now. Keep traffic and loads off the crack, and fix the protection before reentry.',
      cite: '1926.651(k)(2)' },
    { id: 'pipe-rolling', x: 54.5, y: 37, w: 10, h: 15.5, severity: 2,
      label: 'Pipe stacked at the edge, no chocks',
      why: 'One bump and a length of pipe rolls in. It\'s heavy, round and right over the crew.',
      fix: 'Move the stack back at least 2 feet and chock or stake it so it can\'t roll.',
      cite: '1926.651(j)(2)' },
    { id: 'under-bucket', x: 71.5, y: 40.5, w: 6.5, h: 35, severity: 3,
      label: 'Laborer standing under a loaded bucket',
      why: 'A full bucket is hundreds of pounds of dirt and steel. A hose or a hand slip and it lands on him.',
      fix: 'Stop the swing. Nobody under the bucket, ever. Agree a signal with Wes and a spot to stand clear.',
      cite: '1926.651(e)' },
    { id: 'water-pooling', x: 10.3, y: 64, w: 21.5, h: 14, severity: 2,
      label: 'Water in the bottom, seeping from the wall',
      why: 'Water softens the toe of the wall and can change how the soil behaves. Seeping soil is Type C.',
      fix: 'Pump it out with someone watching the pump, reclassify the soil, and adjust the protection before work resumes.',
      cite: '1926.651(h)(1)' },
    { id: 'no-egress', x: 3.5, y: 41, w: 12.8, h: 6.3, severity: 2,
      label: 'The only ladder is lying in the grass',
      why: 'At 4 feet and deeper you need a way out within 25 feet of lateral travel. In a cave-in, seconds count.',
      fix: 'Set a ladder in the trench near the crew, extended 3 feet above the edge, and add more so nobody is over 25 feet away.',
      cite: '1926.651(c)(2)' }
  ],
  decoys: [
    { id: 'locate-marks-ok', x: 0, y: 47.3, w: 8, h: 5.5, label: 'Fresh locate flags and paint',
      why: 'Marks are fresh and the flags are standing. That\'s what a current locate looks like.' },
    { id: 'cones-ok', x: 93, y: 45.5, w: 7, h: 7, label: 'Cones and barricade at the end of the cut',
      why: 'Foot traffic is kept off the open end. Good.' }
  ]
});

COURSE.addScene('lateral-rain', {
  src: 'assets/art/scene-lateral-rain.svg', w: 1600, h: 900,
  title: 'Storm lateral, the morning after the storm',
  alt: 'The same storm lateral after a night of rain: Tasha at the edge with the inspection log, spoil slumped toward the lip, a wide crack behind the edge, a chunk of wall fallen onto the floor, the trench box tilted with a gap at its top corner, water standing in the box, a bulge in the wall past the box, a ladder in the box and a pump running.',
  hazards: [
    { id: 'sloughing-face', x: 10.5, y: 54, w: 15.5, h: 21.5, severity: 3,
      label: 'A slab of wall has fallen in',
      why: 'Sloughing is the soil showing you it\'s moving. Where one chunk came off, more can follow.',
      fix: 'Keep everyone out of that stretch. Cut it back or extend the protection over it, then re-inspect.',
      cite: '1926.651(k)(2)' },
    { id: 'crack-widened', x: 39.2, y: 46.5, w: 13.8, h: 5, severity: 3,
      label: 'Yesterday\'s crack is wider and full of water',
      why: 'The rain got into the crack overnight. That wall is heavier and weaker than it was at quitting time.',
      fix: 'Nobody in until you\'ve inspected the whole run and fixed the protection. Keep loads off the crack.',
      cite: '1926.651(k)(1)' },
    { id: 'water-in-box', x: 33, y: 70, w: 31, h: 6, severity: 2,
      label: 'Standing water in the box',
      why: 'Accumulated water means no work in there until it\'s controlled, and it can undercut the box from below.',
      fix: 'Pump it out with someone monitoring the pump, check under the box edges for soil loss, then decide.',
      cite: '1926.651(h)(1)' },
    { id: 'bulging-wall', x: 71.5, y: 56, w: 11, h: 17, severity: 3,
      label: 'Wall bulging past the end of the box',
      why: 'A bulge is a wall about to fail. It\'s right where the crew walks out the open end of the box.',
      fix: 'Remove everyone from that area. Extend the box or slope back before anyone works near it.',
      cite: '1926.651(k)(2)' },
    { id: 'spoil-slid', x: 12.5, y: 45.5, w: 19, h: 7.3, severity: 2,
      label: 'Spoil slumped toward the edge',
      why: 'Wet spoil spread toward the lip overnight. It\'s inside 2 feet now and clods are dropping in.',
      fix: 'Pull it back at least 2 feet from the edge before work starts, and scale anything loose off the face.',
      cite: '1926.651(j)(2)' },
    { id: 'box-shifted', x: 31.5, y: 51.7, w: 26, h: 8, severity: 3,
      label: 'Box tilted, gap open at the top',
      why: 'The box moved overnight. A gap behind the panel lets soil push it and drop on anyone climbing out.',
      fix: 'No one in the box. Reset or backfill it per the manufacturer\'s data, then re-inspect before entry.',
      cite: '1926.652(g)(1)(ii)' }
  ],
  decoys: [
    { id: 'ladder-ok', x: 59.5, y: 42, w: 4.5, h: 27, label: 'Ladder inside the box, 3 ft above the edge',
      why: 'The ladder is inside the protected area and extends above the landing. That\'s right.' },
    { id: 'pump-running-ok', x: 89.5, y: 45.5, w: 8.5, h: 7, label: 'Pump running, discharge led away',
      why: 'The pump is running and the discharge goes away from the trench, not back into it. Keep someone watching it.' }
  ]
});

COURSE.addScene('street', {
  src: 'assets/art/scene-street.svg', w: 1600, h: 900,
  title: 'Riverside Avenue tie-in, Saturday 8:20 a.m.',
  alt: 'Cutaway of the 11-foot sanitary trench under Riverside Avenue: an 8-foot trench box with 3 feet of vertical sand above it and a gap behind it, a worker in the box, Nina setting pipe beyond the open end of the box, a yellow gas line exposed and sagging in the far wall, asphalt hanging over a hollow at the end of the cut, a loaded dump truck parked at the lip, a flagger in the lane without a vest, a ladder in the box and yellow gas marks on the pavement.',
  hazards: [
    { id: 'box-too-short', x: 50, y: 44.5, w: 11.8, h: 7, severity: 3,
      label: 'Box 3 ft short of grade, wall above it vertical',
      why: 'An 8-foot box in an 11-foot cut leaves 3 feet of straight sand above the crew. That sand comes down over the top.',
      fix: 'Slope the soil above the box back per Appendix B with the box at least 18 inches above the vertical cut, or stack or use a taller box.',
      cite: '1926.652(c)(2); App. B' },
    { id: 'gap-behind-box', x: 34.5, y: 43, w: 15, h: 10.5, severity: 3,
      label: 'Open gap behind the box panel',
      why: 'Sand is already running into the void. The wall can move into the gap and shove or tip the box.',
      fix: 'Backfill the gap or set the box tight to the walls, as the manufacturer\'s data requires.',
      cite: '1926.652(g)(1)(ii)' },
    { id: 'worker-outside-box', x: 70.5, y: 57.8, w: 6.4, h: 20.2, severity: 3,
      label: 'Nina setting pipe past the open end of the box',
      why: 'The box only protects what\'s inside it. Two steps out the end and she\'s in an unprotected 11-foot cut.',
      fix: 'Bring her back inside. Move the box ahead or add a second box before pipe goes past the end.',
      cite: '1926.652(a)(1); 1926.652(g)(1)(iii)' },
    { id: 'undermined-pavement', x: 12, y: 40.8, w: 10.5, h: 15.5, severity: 2,
      label: 'Asphalt hanging over a hollow',
      why: 'The base washed out from under the pavement. That slab drops into the trench without warning.',
      fix: 'Saw-cut and remove the overhang, or support it, before anyone works below it.',
      cite: '1926.651(i)(3)' },
    { id: 'gas-line-unsupported', x: 77, y: 47.5, w: 23, h: 10, severity: 3,
      label: 'Exposed gas main sagging, nothing under it',
      why: 'Soil was holding that line up. Now it\'s spanning on its joints, and a break means gas in the trench.',
      fix: 'Support or sling it per the gas company\'s requirements, and keep the bucket and the crew clear until it\'s secured.',
      cite: '1926.651(b)(4)' },
    { id: 'no-hivis-traffic', x: 11, y: 21.5, w: 6.8, h: 16.5, severity: 2,
      label: 'Flagger next to live traffic, no vest',
      why: 'Drivers have to see him in time. Without hi-vis he\'s a gray shape on a gray street.',
      fix: 'High-visibility vest on before he steps back to the lane. Spares go in every truck.',
      cite: '1926.651(d)' },
    { id: 'truck-at-edge', x: 37, y: 21, w: 23, h: 20.5, severity: 3,
      label: 'Loaded dump truck parked at the lip',
      why: 'Tons of truck and dirt right on the edge load the wall over the crew, and the driver can\'t see the edge.',
      fix: 'Move it back at least 2 feet, farther as the load requires. Use stop logs or a spotter when it backs in.',
      cite: '1926.651(f); 1926.651(j)(2)' }
  ],
  decoys: [
    { id: 'ladder-in-box-ok', x: 61.8, y: 30, w: 4.5, h: 47, label: 'Ladder inside the box, extended above grade',
      why: 'Inside the box and at least 3 feet above the landing. That\'s the way out.' },
    { id: 'paint-marks-ok', x: 82, y: 32.5, w: 17.5, h: 5.5, label: 'Yellow gas marks on the pavement',
      why: 'The gas line is marked and the marks are fresh. Good locate.' }
  ]
});

COURSE.addScene('pit', {
  src: 'assets/art/scene-pit.svg', w: 1600, h: 900,
  title: 'Elevator pit excavation, 10:40 a.m.',
  alt: 'Cross-section of the 8-foot elevator pit in sand and fill: a generator at the left edge with exhaust rolling into the pit, a steep left face with sand raveling and water seeping from its lower part, a worker carrying a box along a plank walkway at the back edge, a cleated ramp down the back face, a worker raking on the right slope directly above a kneeling coworker, a tower-crane pad at the right edge with soil cut out under its footing, and a spoil pile set well back.',
  hazards: [
    { id: 'slope-too-steep', x: 21, y: 43.2, w: 7.5, h: 14.5, severity: 3,
      label: 'Left face cut too steep for sand',
      why: 'Sand and old fill are Type C: 1½ to 1, about 34 degrees. This face is closer to 1 to 1, and it\'s already raveling.',
      fix: 'Keep people away from that face and lay it back to 1½:1, or put in shoring or a shield.',
      cite: '1926.652(b)(1); App. B Table B-1' },
    { id: 'generator-exhaust', x: 4, y: 29, w: 20.5, h: 14, severity: 3,
      label: 'Generator exhaust rolling into the pit',
      why: 'Exhaust is heavier than you think and pools in a hole. Carbon monoxide gives no warning.',
      fix: 'Move the generator away and downwind, test the air before anyone enters, and keep testing while they work.',
      cite: '1926.651(g)(1)' },
    { id: 'edge-no-barrier', x: 29.5, y: 25, w: 25.5, h: 17, severity: 2,
      label: 'Walkway along an 8-ft drop, no barrier',
      why: 'He\'s watching the box in his hands, not the edge. One misstep and it\'s 8 feet down.',
      fix: 'Move the walkway back, or put up guardrail or barricades along the edge.',
      cite: '1926.501(b)(7); 1926.651(l)' },
    { id: 'worker-on-face-above', x: 56.5, y: 38, w: 13, h: 33, severity: 3,
      label: 'Raking on the slope right above a coworker',
      why: 'Anything he knocks loose, or he himself, slides straight onto the man kneeling at the toe.',
      fix: 'Stop one of them. Nobody works on the face above someone unless the person below is protected.',
      cite: '1926.652(f)' },
    { id: 'seepage-face', x: 26.5, y: 58.5, w: 11, h: 13, severity: 3,
      label: 'Water seeping out of the face',
      why: 'Water freely seeping from the face makes it Type C, and it\'s washing out the toe of a slope that\'s already too steep.',
      fix: 'Get people away from that face, control the water, and re-check the classification and the slope.',
      cite: '1926.651(h)(1); App. A' },
    { id: 'footing-undermined', x: 78.5, y: 36, w: 15.5, h: 15.5, severity: 3,
      label: 'Crane-pad footing undercut at the edge',
      why: 'Somebody squared up the top and dug under the footing. That pad carries a tower crane.',
      fix: 'Stop digging there. Get shoring or underpinning designed, or a PE\'s approval, before more soil comes out.',
      cite: '1926.651(i)(2)' }
  ],
  decoys: [
    { id: 'ramp-ok', x: 37.5, y: 42.5, w: 13, h: 26, label: 'Cleated ramp for access',
      why: 'A cleated ramp down the back face gives the crew a safe way in and out.' },
    { id: 'spoil-set-back-ok', x: 66, y: 29, w: 12.5, h: 8, label: 'Spoil set well back',
      why: 'The pile is well back from the edge. That\'s what we want everywhere.' }
  ]
});
