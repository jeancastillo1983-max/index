/* ==========================================================================
   Final exam — Ladders & Stairways Competent Person. 15 slots × 3 questions (45 items).
   Blueprint (docs/ladders-stairways/BUILD-SPEC.md v2): M1 3 · M2 4 · M3 5 · M4 3 = 15.
   Every stem is a competent person decision (approve / send back / stop / inspect / tag out / train / plan).
   Critical slots (3): x05 close or correct a stairway that isn't ready ·
   x09 approve or reject an extension-ladder setup to a landing · x14 tag out and withdraw a defective ladder.
   Option shorthand: a leading "+" marks a correct option (stripped at load).
   Numeric base distances = working length ÷ 4 (1926.1053(b)(5)(i)).
   ========================================================================== */
(function (C) {
  'use strict';

  function opts(list) {
    return list.map(function (t) { var ok = t.charAt(0) === '+'; return { text: ok ? t.slice(1) : t, correct: ok }; });
  }
  /* Deterministically spread the correct answer across positions (stable for the storyboard). */
  function balance(id, options) {
    var h = 0;
    for (var i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 9973;
    var target = h % options.length;
    var cur = options.findIndex(function (o) { return o.correct; });
    if (cur < 0 || cur === target) return options;
    if (options.every(function (o) { return /^(\d|Type)/.test(o.text); })) return options;
    var out = options.slice();
    var t = out[target]; out[target] = out[cur]; out[cur] = t;
    return out;
  }
  function mc(id, module, stem, list, explain, cite) {
    return { id: id, type: 'mc', module: module, stem: stem, options: balance(id, opts(list)), explain: explain, cite: cite };
  }
  function multi(id, module, stem, list, explain, cite) {
    return { id: id, type: 'multi', module: module, stem: stem, options: opts(list), explain: explain, cite: cite };
  }
  function num(id, module, stem, answer, tolerance, unit, explain, cite) {
    return { id: id, type: 'numeric', module: module, stem: stem, answer: answer, tolerance: tolerance, unit: unit, explain: explain, cite: cite };
  }
  function seq(id, module, stem, items, explain, cite) {
    return { id: id, type: 'sequence', module: module, stem: stem, items: items, explain: explain, cite: cite };
  }
  function hot(id, module, scene, stem, correct, explain, cite) {
    return { id: id, type: 'hotspot', module: module, scene: scene, stem: stem, correct: correct, explain: explain, cite: cite };
  }

  var slots = [

    /* =====================================================================
       MODULE 1 — Your authority and the access plan (3 slots)
       ===================================================================== */
    { id: 'x01', area: 'm1', critical: false, scenario: true, tag: 'CP authority', pool: [
      mc('x01a', 'm1',
        'Ray tells Tasha: "You don\'t get to pull my guys off that ladder. Marco signs the checks." Tasha is the designated competent person for ladders and stairways. What is her standing?',
        ['She can point it out, but only Marco can change the setup',
         '+She can identify the hazard and is authorized to take prompt corrective measures, so she corrects it now',
         'She has to write it up and wait for the safety manager\'s next visit',
         'She needs Ray\'s agreement because he is the foreman'],
        'A competent person can identify existing and predictable hazards and has authorization to take prompt corrective measures to eliminate them. Prompt means now, while people are exposed.',
        '1926.32(f)'),
      mc('x01b', 'm1',
        'Your 6:30 walk, Level 3: tomorrow\'s drywall delivery will be staged on the only stair landing to Level 4. Nothing is blocked yet. What do you do today?',
        ['Nothing yet: the hazard doesn\'t exist until the board arrives',
         'Tell the delivery driver to stack it neatly',
         '+Plan it now: keep that access clear or set a second point of access before the delivery lands',
         'Put caution tape on the landing tomorrow morning'],
        'The competent person identifies predictable hazards, not only existing ones. With a single point of access, keep it clear; if work or material will restrict it, provide and use a second point of access.',
        '1926.32(f); 1926.1051(a)(3)'),
      mc('x01c', 'm1',
        'Marco asks which description fits the person he designates as competent person for ladders and stairways. Which is it?',
        ['The worker with the most years on the job',
         'Anyone who has passed this online course',
         'The person who holds the site\'s 30-hour card',
         '+Someone capable of identifying existing and predictable hazards who is authorized to take prompt corrective measures'],
        'The definition has two halves: the ability to identify existing and predictable hazards, and the employer\'s authorization to take prompt corrective measures. A course certificate alone is not a designation.',
        '1926.32(f)')
    ] },

    { id: 'x02', area: 'm1', critical: false, scenario: true, tag: 'access plan', pool: [
      mc('x02a', 'm1',
        'You are writing the access plan for the loading dock. It sits 24 in above the drive; crews carry material up and down all day. There is no ramp, runway or hoist. What goes in the plan?',
        ['Nothing: 24 in is under the 6 ft fall protection trigger',
         '+A stairway or ladder, because the break in elevation is 19 in or more',
         'A sign telling people to watch their step',
         'A guardrail along the dock edge, and nothing else'],
        'A personnel point of access with a break in elevation of 19 in or more needs a stairway or ladder unless a ramp, runway, sloped embankment or personnel hoist is provided.',
        '1926.1051(a)'),
      mc('x02b', 'm1',
        'Next week 28 people from three trades will work on the Level 2 mezzanine. One single ladder is the only way up. Nate says they\'ll take turns. What do you put in the access plan?',
        ['Approve the single ladder with a sign-in sheet',
         'Approve it if one person climbs at a time',
         '+A double-cleated ladder, or two or more separate ladders',
         'A stepladder beside the extension ladder'],
        'When ladders are the only access for 25 or more employees, or a ladder serves simultaneous two-way traffic, provide a double-cleated ladder or two or more separate ladders.',
        '1926.1051(a)(2)'),
      mc('x02c', 'm1',
        'Stair 1 is the only way between Levels 3 and 4. Tomorrow, carts of studs will block half of it all morning. What does your plan say?',
        ['Crews squeeze past the carts carefully',
         '+Keep Stair 1 clear, or provide and require a second point of access while the carts are there',
         'Nothing: the stair is permanent',
         'Use the stair only before 7 a.m.'],
        'With a single point of access between levels, keep it clear. If work or equipment restricts free passage, a second point of access is provided and used.',
        '1926.1051(a)(3)')
    ] },

    { id: 'x03', area: 'm1', critical: false, scenario: true, tag: 'selection call', pool: [
      mc('x03a', 'm1',
        'Rosa\'s helper brings an aluminum extension ladder to work beside an open, energized panel. You are asked to approve the setup. Your call?',
        ['Approve it if the helper wears rubber gloves',
         'Approve it if the ladder is tied at the top',
         '+Send it back: where the worker or ladder could contact exposed energized equipment, the ladder needs nonconductive side rails',
         'Approve it: the panel is behind a cover most of the time'],
        'Ladders need nonconductive side rails if the worker or the ladder could contact exposed energized electrical equipment. Swap to fiberglass before anyone climbs.',
        '1926.1053(b)(12)'),
      mc('x03b', 'm1',
        'A fitter weighs 230 lb, wears 25 lb of tools and PPE, and will carry 40 lb of pipe up a stepladder. Which duty rating do you approve as the minimum?',
        ['Type III (200 lb)',
         'Type II (225 lb)',
         'Type I (250 lb)',
         '+Type IA (300 lb)'],
        '230 + 25 + 40 = 295 lb. The duty rating covers the person, clothing and PPE, tools and materials. Never load a ladder beyond its maximum intended load or rated capacity; Type IA (300 lb) is the smallest that covers it.',
        '1926.1053(b)(3); ANSI A14 duty ratings'),
      mc('x03c', 'm1',
        'Nate\'s crew shows up with a homemade single-rail "pole" ladder for ceiling work. Your call?',
        ['Approve it for short climbs only',
         'Approve it if it is tied at the top',
         '+Reject it and send it off the floor: single-rail ladders are not used',
         'Approve it if a second worker holds it'],
        'Single-rail ladders shall not be used. Give the crew a rated stepladder or extension ladder instead.',
        '1926.1053(b)(19)')
    ] },

    /* =====================================================================
       MODULE 2 — Auditing stairways (4 slots, 1 critical)
       ===================================================================== */
    { id: 'x04', area: 'm2', critical: false, scenario: true, tag: 'hotspot stair audit', pool: [
      hot('x04a', 'm2', 'stair',
        'You are auditing Stair 2 at 6:40 a.m. Select every missing rail or guardrail you will have installed before the stair is used.',
        ['stairrail-missing', 'handrail-missing', 'landing-edge-open'],
        'The open side with no stairrail, the flight with no handrail, and the landing side with no guardrail. A stairway with 4 or more risers or rising more than 30 in needs a handrail and a stairrail on each unprotected side; landings need guardrails. The railed flight passes.',
        '1926.1052(c)(1); 1926.1052(c)(12)'),
      hot('x04b', 'm2', 'stair',
        'You are auditing Stair 2 at 6:40 a.m. Select every condition you will close or correct before foot traffic continues.',
        ['pan-unfilled-in-use', 'door-swing-landing', 'stair-materials'],
        'Empty pans in use, a door that swings over the stair with no platform, and material stored on the treads. Pans need wood or solid fill to the top edge before foot traffic; the door swing must leave at least 20 in of platform; keep the access clear. Wood-filled pans pass.',
        '1926.1052(b)(1); 1926.1052(a)(4); 1926.1051(a)(3)'),
      hot('x04c', 'm2', 'stair',
        'You are auditing Stair 2 at 6:40 a.m. Select every place a worker could fall over a side or edge.',
        ['stairrail-missing', 'landing-edge-open'],
        'The stair side with no stairrail and the landing edge with no guardrail. A stairway side needs a stairrail (or a wall) at least 36 in high; a landing edge needs a guardrail.',
        '1926.1052(c)(1)(ii); 1926.1052(c)(12)')
    ] },

    { id: 'x05', area: 'm2', critical: true, scenario: true, tag: 'close or correct the stair', pool: [
      mc('x05a', 'm2',
        'Your audit finds the Stair 2 lower flight (6 risers) with no stairrail on its open side; the rail was pulled for a delivery. Crews are using it. Marco radios: "Leave it till lunch, we\'re slammed." Your call?',
        ['Leave it till lunch and post a sign',
         'Let only experienced workers use it',
         '+Close that flight now (route traffic to Stair 1) until the stairrail and handrail are back',
         'Ask the safety manager to look at it next week'],
        'A stairway with 4 or more risers or rising more than 30 in needs at least one handrail and a stairrail on each unprotected side. You have authority to take prompt corrective measures: close it now and give Marco the fastest fix.',
        '1926.1052(c)(1); 1926.32(f)'),
      mc('x05b', 'm2',
        'Stair 2 is steel pan stairs. The pans are empty and Dee is carrying studs up them. Concrete fill is next week. Your call?',
        ['Approve it if people step carefully on the pan edges',
         'Approve it for empty-handed traffic only',
         '+Stop foot traffic until the pans are fitted with wood or other solid material at least to the top edge of each pan',
         'Approve it: it is a temporary stair'],
        'Foot traffic is prohibited on pan stairs whose treads and landings will be filled later, except for stair construction, unless the pans are temporarily filled with wood or other solid material at least to the top edge of each pan.',
        '1926.1052(b)(1)'),
      mc('x05c', 'm2',
        'A 5-riser flight rising 35 in has a handrail on the wall side and nothing on the open side. Ray says the handrail is enough. Your call?',
        ['Approve it: one handrail meets the rule',
         '+Send it back: it also needs a stairrail along the open (unprotected) side before it is used',
         'Approve it if a cone marks the open side',
         'Approve it because it rises less than 6 ft'],
        'At 4 or more risers or more than 30 in of rise, the stairway needs at least one handrail and one stairrail system along each unprotected side or edge.',
        '1926.1052(c)(1)(i)–(ii)')
    ] },

    { id: 'x06', area: 'm2', critical: false, scenario: true, tag: 'temporary treads', pool: [
      mc('x06a', 'm2',
        'Nate\'s crew fitted every Stair 2 pan with plywood cut to the full width and depth, flush with the top edge, and secured. Rails are up. Your call?',
        ['Reject it: pan stairs can\'t be used until concrete is poured',
         '+Approve it: filled to the top edge with solid material, full width and depth',
         'Approve it for the crew that did the work only',
         'Reject it: temporary treads must be steel'],
        'Pans temporarily fitted with wood or other solid material to at least the top edge may carry foot traffic; temporary treads are wood or other solid material, full width and depth.',
        '1926.1052(b)(1); 1926.1052(b)(3)'),
      mc('x06b', 'm2',
        'The temporary treads on Stair 2 cover only the front half of each pan. Your call?',
        ['Approve it: the front half is where feet land',
         'Approve it if a handrail is installed',
         '+Send it back: temporary treads must cover the full width and depth of the stair',
         'Approve it for downward traffic only'],
        'Temporary treads are made of wood or other solid material and installed the full width and depth of the stair.',
        '1926.1052(b)(3)'),
      mc('x06c', 'm2',
        'A skeleton metal stair (frame only, no treads) connects Levels 3 and 4. Ironworkers want to walk it to save time. Your call?',
        ['Approve it if they hold the stringers',
         'Approve it for one trip each',
         '+Stop it: no use until secured temporary treads and landings cover the full area',
         'Approve it if a ladder is leaned alongside'],
        'Skeleton metal stairs are not used, except during stair construction, until permanent or temporary treads and landings are secured in place over the entire tread and landing area.',
        '1926.1052(b)(2)')
    ] },

    { id: 'x07', area: 'm2', critical: false, scenario: true, tag: 'audit details', pool: [
      multi('x07a', 'm2',
        'Your Stair 1 audit notes five measurements. Select every one that needs correcting.',
        ['+Stairrail installed this year: top edge 32 in above the tread at the nosing',
         '+Temporary handrail mounted 1 in from the wall',
         '+Landing side with no guardrail',
         'Handrail height 34 in',
         'Riser heights in one flight vary by ⅛ in'],
        'Stairrails need at least 36 in; temporary handrails need at least 3 in of clearance; landing edges need guardrails. A 34 in handrail is within 30–37 in, and a ⅛ in variation is within the ¼ in limit.',
        '1926.1052(c)(3)(i); 1926.1052(c)(11); 1926.1052(c)(12); 1926.1052(c)(6); 1926.1052(a)(3)'),
      multi('x07b', 'm2',
        'Select everything you check on every walk of a stair that is in use.',
        ['+Slippery conditions (water, mud, ice) eliminated before use',
         '+Hazardous projections such as protruding nails',
         '+Material or cords stored on the treads or landings',
         '+Guardrails on the landing edges',
         'The paint color of the stringers'],
        'Stairways are free of hazardous projections, slippery conditions are eliminated before use, the access stays clear, and landings have guardrails.',
        '1926.1052(a)(6)–(7); 1926.1051(a)(3); 1926.1052(c)(12)'),
      mc('x07c', 'm2',
        'The Level 2 door opens directly onto Stair 2. Swung open, it leaves 14 in of the top landing. Your call?',
        ['Approve it: doors are only open for a second',
         'Approve it with a "push slowly" sign',
         '+Send it back: provide a platform so the swing leaves at least 20 in of effective width',
         'Remove the door closer'],
        'Where a door opens directly onto a stairway, provide a platform, and the door swing must not reduce the platform\'s effective width to less than 20 in.',
        '1926.1052(a)(4)')
    ] },

    /* =====================================================================
       MODULE 3 — Approve the setup, or send it back (5 slots, 1 critical)
       ===================================================================== */
    { id: 'x08', area: 'm3', critical: false, scenario: true, tag: 'hotspot ladder walk', pool: [
      hot('x08a', 'm3', 'ladders',
        'Your 9:15 walk on Level 2. Select every stepladder use you will stop.',
        ['step-top-cap', 'step-folded-leaning'],
        'Standing on the top cap and climbing a folded stepladder leaned on a wall. The top or top step is never a step, and a ladder is only used the way it was designed. The open, locked stepladder passes.',
        '1926.1053(b)(13); 1926.1053(b)(4)'),
      hot('x08b', 'm3', 'ladders',
        'Your 9:15 walk on Level 2. Select every setup you will send back because of placement or footing.',
        ['ext-short-landing', 'ladder-doorway', 'base-unstable', 'metal-near-panel'],
        'The extension ladder short of the mezzanine and untied, the ladder in front of the door with no barricade, the ladder on scraps, and the aluminum ladder at the open panel. The tied fiberglass ladder at 1:4 passes.',
        '1926.1053(b)(1); 1926.1053(b)(6); 1926.1053(b)(8); 1926.1053(b)(12)'),
      hot('x08c', 'm3', 'ladders',
        'Your 9:15 walk on Level 2. Select every climber or ladder you will stop right now.',
        ['carry-load', 'broken-rung', 'step-top-cap'],
        'Dee climbing with a box, the ladder with a cracked rung, and the worker on the top cap. One hand on the ladder, no loads that throw off balance, and defective ladders tagged out.',
        '1926.1053(b)(21)–(22); 1926.1053(b)(16); 1926.1053(b)(13)')
    ] },

    { id: 'x09', area: 'm3', critical: true, scenario: true, tag: 'approve or reject a setup', pool: [
      mc('x09a', 'm3',
        'Nate\'s crew set an extension ladder to the mezzanine: base at 1:4, firm footing, but the rails end 1 ft above the platform and the top is not tied. Nate: "We\'re only up there an hour." Your call?',
        ['Approve it for the hour',
         'Approve it if someone holds the base',
         '+Send it back: rails at least 3 ft above the landing, or the top secured to a rigid support with a grab device',
         'Approve it if the climber steps off carefully'],
        'A portable ladder used to reach an upper landing extends at least 3 ft above it. If that isn\'t possible, secure the top to a rigid support that won\'t deflect and provide a grasping device such as a grabrail.',
        '1926.1053(b)(1)'),
      mc('x09b', 'm3',
        'The only ladder that fits under the duct can\'t reach 3 ft above the roof-access platform. The crew secured its top to the platform steel, installed a grabrail, set the base at 1:4 on firm, level floor. Your call?',
        ['Reject it: 3 ft above is the only option',
         '+Approve it: the top is secured to a rigid support and a grasping device is provided',
         'Approve it only if a second worker holds the base',
         'Reject it: grabrails are for fixed ladders only'],
        'When the 3 ft extension isn\'t possible, the ladder is secured at its top to a rigid support that won\'t deflect and a grasping device such as a grabrail is provided.',
        '1926.1053(b)(1)'),
      mc('x09c', 'm3',
        'An extension ladder to the mezzanine is tied and extends 3 ft above it, but the base is only 1 ft out at a 16 ft working length. Your call?',
        ['Approve it: steeper is safer',
         '+Send it back: reset the base about 4 ft out (1:4)',
         'Approve it once it is tied at the bottom too',
         'Approve it for light work'],
        'A non-self-supporting ladder is set so the horizontal distance from the top support to the foot is about one-quarter of the working length: 16 ft ÷ 4 = 4 ft.',
        '1926.1053(b)(5)(i)')
    ] },

    { id: 'x10', area: 'm3', critical: false, scenario: true, tag: '1:4 check', pool: [
      num('x10a', 'm3',
        'You are checking a setup. The working length (foot to top support) is 16 ft. How far out from the wall should the base be, in feet?',
        4, 0.25, 'ft',
        'About one-quarter of the working length: 16 ÷ 4 = 4 ft.',
        '1926.1053(b)(5)(i)'),
      num('x10b', 'm3',
        'You are checking a setup. The working length is 20 ft. How far out should the base be, in feet?',
        5, 0.25, 'ft',
        'About one-quarter of the working length: 20 ÷ 4 = 5 ft.',
        '1926.1053(b)(5)(i)'),
      num('x10c', 'm3',
        'You are checking a setup. The working length is 12 ft. How far out should the base be, in feet?',
        3, 0.25, 'ft',
        'About one-quarter of the working length: 12 ÷ 4 = 3 ft.',
        '1926.1053(b)(5)(i)')
    ] },

    { id: 'x11', area: 'm3', critical: false, scenario: true, tag: 'stop or correct use', pool: [
      multi('x11a', 'm3',
        'On your walk you see four stepladder uses. Select every one you stop.',
        ['+A drywaller standing on the top cap',
         '+A fitter climbing the rear cross-bracing, which isn\'t designed for climbing',
         '+A closed stepladder leaned against a wall and climbed',
         'A fully open stepladder, spreaders locked, worker on the third step facing it'],
        'The top or top step is not a step; rear cross-bracing isn\'t climbed unless designed for it; a ladder is used only the way it was designed.',
        '1926.1053(b)(13); 1926.1053(b)(14); 1926.1053(b)(4)'),
      mc('x11b', 'm3',
        'Rosa\'s stepladder is set right in front of the Corridor 2B door. People come through every few minutes. Your call?',
        ['Approve it if Rosa watches the door',
         '+Lock or block the door, or barricade the area, before she climbs',
         'Approve it with a sign on the ladder',
         'Approve it: stepladders are self-supporting'],
        'Ladders in passageways or doorways, or where activities or traffic can displace them, are secured or protected by a barricade that keeps traffic away.',
        '1926.1053(b)(8)'),
      multi('x11c', 'm3',
        'Select every situation where you stop the climb.',
        ['+A helper slides the ladder over while the worker is still on it',
         '+Dee climbing with a box held in both arms',
         '+A ladder on a wet, slick floor with no slip-resistant feet and nothing securing it',
         'A worker climbing facing the ladder with one hand on a rail and tools in a pouch'],
        'Ladders are not moved while occupied; no loads that can cause loss of balance; on slippery surfaces ladders are secured or have slip-resistant feet. Facing the ladder with a hand on it is correct.',
        '1926.1053(b)(11); 1926.1053(b)(22); 1926.1053(b)(7); 1926.1053(b)(20)–(21)')
    ] },

    { id: 'x12', area: 'm3', critical: false, scenario: true, tag: 'CP check sequence', pool: [
      seq('x12a', 'm3',
        'Nate asks you to sign off his crew\'s extension ladder to the mezzanine. Put your checks in order.',
        ['Check the ladder: duty rating label and no visible defects',
         'Check the footing and area: firm, level, clear, not in a doorway or near exposed power',
         'Check the angle: base about ¼ of the working length out',
         'Check the top: 3 ft above the landing or secured with a grab device',
         'Approve it, then watch the first climb (facing the ladder, a hand on it)'],
        'Ladder first, then footing and surroundings, angle, top, and only then approve and watch the first climb.',
        '1926.1053(b)(3); 1926.1053(b)(6); 1926.1053(b)(5)(i); 1926.1053(b)(1); 1926.1053(b)(20)–(21)'),
      seq('x12b', 'm3',
        'You catch Nate\'s worker standing on the top cap of a 6 ft stepladder. Put your correction in order.',
        ['Have the worker come down safely, facing the ladder',
         'Say what is wrong and why, in plain words',
         'Get the right ladder (taller, or a platform) set up with the worker',
         'Tell Nate what you corrected and why',
         'Check back later that the fix stuck'],
        'Stop the exposure first, explain, fix it with the crew, close the loop with their foreman, and follow up. That is a prompt corrective measure.',
        '1926.32(f); 1926.1053(b)(13)'),
      seq('x12c', 'm3',
        'Rosa\'s helper is on an aluminum ladder beside an open energized panel. Put your actions in order.',
        ['Have the helper come down now',
         'Remove the aluminum ladder from the area',
         'Bring a fiberglass (nonconductive) ladder of the right height',
         'Set it up out of the door swing and check footing and angle',
         'Approve the setup and let the work resume'],
        'Stop the exposure, swap to nonconductive side rails, set it up right, then approve.',
        '1926.1053(b)(12); 1926.1053(b)(8)')
    ] },

    /* =====================================================================
       MODULE 4 — Inspect, tag out, train and stop work (3 slots, 1 critical)
       ===================================================================== */
    { id: 'x13', area: 'm4', critical: false, scenario: true, tag: 'inspection and fixed ladders', pool: [
      mc('x13a', 'm4',
        'A scissor lift backed into the Level 3 extension ladder last night. It looks fine from across the room. As the competent person, what do you do?',
        ['Nothing until the next weekly inspection',
         '+Inspect it for visible defects before anyone uses it again',
         'Let the crew decide if it feels solid',
         'Use it for light work only'],
        'Ladders are inspected by a competent person for visible defects periodically and after any occurrence that could affect their safe use. Getting hit by a lift is that occurrence.',
        '1926.1053(b)(15)'),
      mc('x13b', 'm4',
        'Inside the building, the fixed ladder from the Level 4 floor to the roof hatch is a 12 ft climb. Ray says, "Under 24 feet, so we\'re done here." What is the complete answer?',
        ['He is right: nothing else to check',
         '+The 12 ft climb doesn\'t trigger the 24 ft fixed-ladder rule, but the open hatch is a hole on the roof and must be guarded or covered',
         'Every fixed ladder needs a cage, whatever the length',
         'A ladder safety device is required on any fixed ladder that reaches a roof'],
        'Fixed ladders need a ladder safety device, SRLs with rest platforms, or a cage or well when the climb is 24 ft or more. This one is 12 ft. The hatch is still a roof hole when it is open: rail it or close it.',
        '1926.1053(a)(19); 1926.501(b)(4)'),
      mc('x13c', 'm4',
        'You are auditing a fixed ladder in the parking structure with a 30 ft climb and no device of any kind. Which fix do you accept?',
        ['None needed if workers are trained',
         '+A ladder safety device on the ladder',
         'A rope tied to the top rung',
         'Rest platforms every 75 ft with no other device'],
        'A fixed-ladder climb of 24 ft or more needs a ladder safety device; or self-retracting lifelines with rest platforms at intervals of 150 ft or less; or a cage or well with multiple sections no longer than 50 ft each.',
        '1926.1053(a)(19)')
    ] },

    { id: 'x14', area: 'm4', critical: true, scenario: true, tag: 'tag out and withdraw', pool: [
      mc('x14a', 'm4',
        'Your rack check finds a 6 ft stepladder with a split side rail. Ray: "Wrap it in tape, it\'ll get us through Friday." Your call?',
        ['Tape it and limit it to light work',
         'Leave it on the rack and tell the crew to grab another one',
         '+Tag it "Do Not Use", withdraw it from service, and log it',
         'Ask Ray to keep an eye on it'],
        'Portable ladders with structural defects such as broken or split rails are immediately marked as defective or tagged "Do Not Use" and withdrawn from service until repaired. Tape is not a repair.',
        '1926.1053(b)(16)'),
      mc('x14b', 'm4',
        'Monday morning you find a cracked rung on the extension ladder Nate\'s crew needs at 7:00. Marco wants the crew moving. Your call?',
        ['Let them use it today and tag it tonight',
         'Tell them to skip that rung',
         '+Tag it "Do Not Use" and pull it now; get the crew a sound ladder',
         'Flip the ladder so the crack is on top'],
        'A defective portable ladder is marked or tagged "Do Not Use" immediately and withdrawn until repaired. The schedule fix is a sound ladder, not a cracked one.',
        '1926.1053(b)(16)'),
      mc('x14c', 'm4',
        'The fixed ladder to the Level 2 mechanical platform has a bent rung. It can\'t be carried away. What withdraws it from service?',
        ['A note in the daily log is enough',
         '+A "Do Not Use" tag, marking, or blocking it so it can\'t be used until repaired',
         'Telling the crew at the huddle',
         'Nothing: fixed ladders are inspected yearly'],
        'Fixed ladders with defects are withdrawn from use until repaired; a "Do Not Use" tag, marking that identifies the defect, or blocking satisfies the requirement.',
        '1926.1053(b)(17)')
    ] },

    { id: 'x15', area: 'm4', critical: false, scenario: true, tag: 'training the crew', pool: [
      multi('x15a', 'm4',
        'You are training Nate\'s two new hires. Select every topic the training must cover, as applicable.',
        ['+The nature of fall hazards in the work area',
         '+Proper construction, use, placement and care in handling of stairways and ladders',
         '+Maximum intended load-carrying capacities of the ladders used',
         '+The standards in Subpart X',
         'How to file a workers\' compensation claim'],
        'Training covers the nature of fall hazards; erecting, maintaining and disassembling the fall protection systems used; proper construction, use, placement and care of stairways and ladders; maximum intended load capacities; and the Subpart X standards.',
        '1926.1060(a)(1)(i)–(v)'),
      mc('x15b', 'm4',
        'Nate says his crew\'s ladder training was a video the office manager played. Your call before they use ladders on your floor?',
        ['Accept it: any training counts',
         '+Have them trained by a competent person (you can do it) and record it before they climb',
         'Accept it if they sign a form',
         'Accept it for the subcontractor only'],
        'Employees who use ladders and stairways are trained by a competent person in the required topics. Verify it or deliver it, and keep the record.',
        '1926.1060(a)(1)'),
      mc('x15c', 'm4',
        'Two weeks after you trained Dee, you see her climbing with a box in one hand again. What does the standard expect?',
        ['Nothing: she has already been trained',
         'A written warning only',
         '+Retrain her as necessary so she keeps the understanding and knowledge she needs',
         'Ban her from ladders permanently'],
        'Retraining is provided as necessary so employees maintain the understanding and knowledge they need. What you see on the floor tells you when.',
        '1926.1060(b)')
    ] }
  ];

  C.setExam({
    title: 'Final assessment',
    minutes: 10,
    rules: { pass: 0.8, attempts: 3, criticalRequired: true, count: 15 },
    blueprint: { count: 15, critical: 3, pool: 3, areas: { m1: 3, m2: 4, m3: 5, m4: 3 } },
    intro: [
      '15 questions drawn at random from the pools, mostly Riverside scenarios. About 10 minutes; there is no clock.',
      'To pass you need 80% (12 of 15) and every critical item correct. Critical items cover closing a stairway that isn\'t ready, approving or rejecting a ladder setup, and tagging out a defective ladder.',
      'You have 3 attempts. If you miss, the course reopens the modules tied to what you missed. Review them before your next try.'
    ],
    certificate: C.meta ? C.meta.certificate : '',
    slots: slots
  });
})(COURSE);
