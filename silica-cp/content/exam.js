/* ==========================================================================
   Final exam — Silica Competent Person. 15 slots × 3 interchangeable questions (45 items).
   Blueprint (docs/silica-cp/BUILD-SPEC.md §5): m1 3 · m2 5 · m3 4 · m4 3 = 15
   Critical slots (3): s04 Table 1 engineering control · s09 housekeeping (dry sweeping / compressed air) ·
   s13 a sub refuses controls under schedule pressure.
   Scenario slots flagged scenario: true. Option shorthand: a leading "+" marks a correct option.
   Facts: 29 CFR 1926.1153 as recorded in the course spec §7.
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
    if (options.every(function (o) { return /^(\d|APF|None)/.test(o.text); })) return options;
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
  function seq(id, module, stem, items, explain, cite) {
    return { id: id, type: 'sequence', module: module, stem: stem, items: items, explain: explain, cite: cite };
  }
  function hot(id, module, scene, stem, correct, explain, cite) {
    return { id: id, type: 'hotspot', module: module, scene: scene, stem: stem, correct: correct, explain: explain, cite: cite };
  }

  var slots = [

    /* =====================================================================
       MODULE 1 — The dust you can't see (3 slots)
       ===================================================================== */
    { id: 's01', area: 'm1', critical: false, scenario: true, tag: 'dust you can\'t see', pool: [
      mc('s01a', 'm1',
        'Sal\'s core rig is running wet on Level 1. The air looks clear and Dee says, "No dust, no problem." What do you tell her?',
        ['She\'s right: if the air looks clear, exposure is below the action level',
         '+The particles that damage lungs are too small to see, so clear air doesn\'t prove anything; the controls and the plan do',
         'Clear air only matters outdoors; indoors you always need a respirator',
         'Visible dust is the dangerous part; once it settles the risk is gone'],
        'Respirable silica is far too fine to see. The cloud you can see is the heavy stuff that drops fast; the fine fraction hangs in the air. You judge exposure by the controls in place and by data, not by eyesight.',
        '1926.1153(b) (respirable crystalline silica)'),
      mc('s01b', 'm1',
        'Ray grinds a curb dry, the visible cloud settles in a minute and he says, "See, it\'s gone." What\'s the problem with that?',
        ['Nothing; settled dust can\'t be breathed',
         'The settled dust is the only hazard, so he just needs to sweep it up',
         '+The fine respirable particles stay airborne long after the visible cloud drops, and those are the ones that reach deep into the lungs',
         'The problem is only the noise of a dry grinder'],
        'The big particles fall. The respirable ones are invisible and stay in the air where people breathe them. That\'s why the controls capture dust at the tool, before it gets loose.',
        '1926.1153(b); 1926.1153(c)(1) Table 1'),
      mc('s01c', 'm1',
        'At the huddle Dee asks what breathing silica dust can actually do. Which answer is accurate?',
        ['It irritates your throat for a day and then clears up',
         'It only matters for sandblasters and miners',
         '+It can cause silicosis, lung cancer, COPD and kidney disease, and it raises the risk of tuberculosis',
         'It causes skin rashes, which gloves prevent'],
        'Silicosis, lung cancer, COPD and kidney disease, plus higher TB risk. Silicosis has no cure. That\'s why we control it at the tool every day, not just on big jobs.',
        '1926.1153(i)(1); OSHA silica health effects')
    ] },

    { id: 's02', area: 'm1', critical: false, scenario: false, tag: 'PEL / action level / scope', pool: [
      mc('s02a', 'm1',
        'What are OSHA\'s permissible exposure limit (PEL) and action level for respirable crystalline silica in construction?',
        ['PEL 100 µg/m³, action level 50 µg/m³, 8-hour TWA',
         '+PEL 50 µg/m³, action level 25 µg/m³, both as 8-hour time-weighted averages',
         'PEL 25 µg/m³, action level 10 µg/m³, 15-minute average',
         'PEL 50 µg/m³ as a ceiling that can never be exceeded, no action level'],
        'PEL 50, action level 25, micrograms per cubic meter, averaged over 8 hours. Exposure is measured as if the worker were not wearing a respirator.',
        '1926.1153(b); 1926.1153(d)(1)'),
      mc('s02b', 'm1',
        'When does 1926.1153 NOT apply to a construction task?',
        ['When the task takes less than 15 minutes',
         'When the work is done outdoors',
         '+When employee exposure will remain below 25 µg/m³ as an 8-hour TWA under any foreseeable conditions',
         'When the workers wear dust masks'],
        'The only way out of the standard is exposure that stays below the action level, 25 µg/m³, under any foreseeable conditions. Short, outdoors, or masked doesn\'t get you there by itself.',
        '1926.1153(a)'),
      mc('s02c', 'm1',
        'Jordan says a sample came back at 30 µg/m³ for an 8-hour shift. Where does that sit?',
        ['Below the action level',
         '+At or above the action level (25) but at or below the PEL (50)',
         'Above the PEL',
         'It can\'t be compared, because the limits are 15-minute values'],
        '30 is over the 25 µg/m³ action level and under the 50 µg/m³ PEL. Both are 8-hour TWAs. Under scheduled monitoring that result means repeat monitoring within six months.',
        '1926.1153(b); 1926.1153(d)(2)(iii)')
    ] },

    { id: 's03', area: 'm1', critical: false, scenario: true, tag: 'competent person', pool: [
      mc('s03a', 'm1',
        'Jordan names Tasha the silica competent person for Riverside. Which describes the job under the standard?',
        ['Collect air samples once a year and file the results',
         '+Make frequent and regular inspections of job sites, materials and equipment to implement the written exposure control plan, with authority to take prompt corrective measures',
         'Write the respiratory protection program and run fit tests',
         'Approve the medical surveillance results for each worker'],
        'The CP\'s job is to make the written plan real on site: frequent and regular inspections of job sites, materials and equipment, and the authority to fix what\'s wrong right away.',
        '1926.1153(b); 1926.1153(g)(4)'),
      mc('s03b', 'm1',
        'Which two things make someone a competent person under the silica standard?',
        ['A college degree and an OSHA 30 card',
         '+Able to identify existing and foreseeable silica hazards, and authorized to take prompt corrective measures to eliminate or minimize them',
         'Ten years in the trade and a respirator fit test',
         'Being the most senior person on site and signing the daily report'],
        'Capability plus authority. You can spot existing and foreseeable silica hazards, and your employer has given you the power to correct them promptly. Seniority alone doesn\'t make it.',
        '1926.1153(b) (competent person)'),
      mc('s03c', 'm1',
        'Tuesday Tasha sees Wes\'s crew set up to grind the slab with no dust collector. Marco says, "Write it up and send it to Jordan." As the CP, what\'s her move?',
        ['Send the write-up to Jordan and let the grinding go ahead',
         'Wait for the weekly safety meeting',
         '+Correct it now: no grinding until the Table 1 controls are in place, then tell Marco and Jordan what she did',
         'Hand the crew dust masks from the truck and let them start'],
        'The CP has the authority to take prompt corrective measures. Prompt means before the dust flies, not at the next meeting. Fix first, then report.',
        '1926.1153(b); 1926.1153(g)(4)')
    ] },

    /* =====================================================================
       MODULE 2 — Table 1 (5 slots)
       ===================================================================== */
    { id: 's04', area: 'm2', critical: true, scenario: true, tag: 'Table 1 engineering control', pool: [
      mc('s04a', 'm2',
        'Sal is core-drilling MEP penetrations through the Level 2 slab with a rig-mounted core drill. What control does Table 1 require?',
        ['A shroud and dust collector with a 99% filter',
         '+An integrated water delivery system that supplies water to the cutting surface',
         'A HEPA vacuum used after each core is pulled',
         'No control, because coring makes slurry, not dust'],
        'Rig-mounted core saws or drills: integrated water to the cutting surface. Done fully and properly, no respirator is required at any shift length.',
        '1926.1153(c)(1) Table 1 (vi)'),
      mc('s04b', 'm2',
        'The mason crew is tuckpointing mortar joints on the clinic next door with handheld grinders. What does Table 1 require on the grinder?',
        ['Integrated water feeding the wheel',
         'A shroud and any shop vac that fits the hose',
         '+A shroud with a dust collector providing at least 25 cfm per inch of wheel diameter, a filter of 99% or greater efficiency, and a cyclonic pre-separator or filter-cleaning mechanism',
         'Only a respirator; tuckpointing has no engineering control'],
        'Tuckpointing grinders: shroud and dust collection, 25 cfm or more per inch of wheel, 99% filter, cyclone or filter cleaning. Plus APF 10 up to 4 hours, APF 25 over 4.',
        '1926.1153(c)(1) Table 1 (xi)'),
      mc('s04c', 'm2',
        'Ray is drilling anchor holes in the slab with a rotary hammer. What does Table 1 require?',
        ['Water fed to the bit, and a respirator over 4 hours',
         '+A shroud or cowling with a dust collector (manufacturer\'s airflow, 99% filter, filter-cleaning mechanism) and a HEPA-filtered vacuum when cleaning holes',
         'Nothing, because anchor holes are small',
         'Compressed air to blow out each hole, then wet the floor'],
        'Handheld drills, rotary hammers included: shroud with dust collection that meets the airflow, 99% filter and filter-cleaning specs, and a HEPA vac to clean the holes. Never blow them out with air.',
        '1926.1153(c)(1) Table 1 (vii)')
    ] },

    { id: 's05', area: 'm2', critical: false, scenario: true, tag: 'Table 1 respirator', pool: [
      mc('s05a', 'm2',
        'Sal saw-cuts slab control joints with a walk-behind saw inside Level 1, water running to the blade, for 3 hours. What respirator does Table 1 require?',
        ['None',
         '+APF 10',
         'APF 25',
         'None for the first 4 hours, then APF 10'],
        'Walk-behind saws used indoors or in an enclosed area: APF 10 at any shift length, even with the water working. Outdoors, none.',
        '1926.1153(c)(1) Table 1 (iv)'),
      mc('s05b', 'm2',
        'A laborer uses a water-fed handheld power saw outdoors to cut curb for 5 hours. What respirator does Table 1 require?',
        ['None',
         '+APF 10',
         'APF 25',
         'APF 10 only if it\'s windy'],
        'Handheld power saws outdoors: none up to 4 hours, APF 10 over 4. Indoors or enclosed it\'s APF 10 at any length.',
        '1926.1153(c)(1) Table 1 (ii)'),
      mc('s05c', 'm2',
        'The tuckpointing crew at the clinic will grind mortar for about 6 hours today with a compliant shroud and dust collector. What respirator does Table 1 require?',
        ['None',
         'APF 10',
         '+APF 25',
         'APF 10 for the first 4 hours, none after'],
        'Tuckpointing is the one Table 1 row that jumps to APF 25: APF 10 up to 4 hours, APF 25 over 4 hours, even with the shroud and collector.',
        '1926.1153(c)(1) Table 1 (xi)')
    ] },

    { id: 's06', area: 'm2', critical: false, scenario: true, tag: 'four-hour rule', pool: [
      mc('s06a', 'm2',
        'Dee runs a water-fed handheld saw indoors for 2 hours, then jackhammers outdoors with water for 3 hours. How do you pick her respirator for each task?',
        ['Use the ≤4 hr column for each task, because neither task alone is over 4 hours',
         '+Her Table 1 tasks total more than 4 hours, so use the >4 hr column for each task',
         'Only the longer task counts',
         'Average the two tasks\' APF values'],
        'When the combined time on Table 1 tasks in a shift is more than four hours, the >4 hr column applies to every task. For the outdoor jackhammer that means APF 10 instead of none.',
        '1926.1153(c)(3)'),
      mc('s06b', 'm2',
        'Ray grinds outdoors with a shroud and vacuum for 2 hours, then jackhammers outdoors with water at the point of impact for 1.5 hours. Total Table 1 time is 3.5 hours. Which column applies?',
        ['+The ≤4 hr column for each task, because the combined total is 4 hours or less',
         'The >4 hr column for each task, to be safe',
         'The >4 hr column for the jackhammer only',
         'Neither, because the tasks are outdoors'],
        'If the total of all Table 1 tasks in the shift is four hours or less, use the ≤4 hr column for each. Outdoor jackhammering up to 4 hours: no respirator required.',
        '1926.1153(c)(3); Table 1 (x), (xii)'),
      mc('s06c', 'm2',
        'A laborer will jackhammer outdoors with water for 3 hours and then use a water-fed handheld saw outdoors for 2 hours. Each row alone says "none" for ≤4 hours. What respirator applies?',
        ['None, because each task is under 4 hours',
         '+APF 10 for both tasks, because the combined Table 1 time is over 4 hours',
         'APF 25 for both tasks',
         'APF 10 for the saw only'],
        'Five hours of Table 1 tasks in one shift puts every task in the >4 hr column. Both rows go to APF 10 outdoors over 4 hours.',
        '1926.1153(c)(3); Table 1 (ii), (x)')
    ] },

    { id: 's07', area: 'm2', critical: false, scenario: true, tag: 'vacuum and water specs', pool: [
      multi('s07a', 'm2',
        'Wes\'s crew shows up to grind slab high spots indoors with 5-inch handheld grinders and shrouds. Which dust-collector specs must you see for Table 1? Select all that apply.',
        ['+At least 25 cfm of airflow per inch of wheel diameter (125 cfm for a 5-inch wheel)',
         '+A filter with 99% or greater efficiency',
         '+A cyclonic pre-separator or a filter-cleaning mechanism',
         'A bag-type shop vac is fine if it\'s new',
         'Any vacuum, as long as the hose fits the shroud'],
        'Handheld grinders: 25 cfm per inch of wheel, a 99% filter, and a cyclone or filter cleaning. A 5-inch wheel needs 125 cfm. A plain shop vac usually misses all three.',
        '1926.1153(c)(1) Table 1 (xii)'),
      mc('s07b', 'm2',
        'Sal\'s walk-behind saw has water running, but you can still see dust coming off the blade. What does the standard say about water?',
        ['Any water flow counts, so it\'s compliant',
         '+Water must flow at a rate sufficient to minimize the release of visible dust, so fix the flow before he keeps cutting',
         'Water is optional if he wears a respirator',
         'Visible dust doesn\'t matter as long as the hose is connected'],
        'Wet methods mean enough water to minimize visible dust. If you see dust coming off the blade, the water isn\'t doing its job yet.',
        '1926.1153(c)(2)(ii)'),
      mc('s07c', 'm2',
        'Ray\'s rotary hammer shroud is hooked to a vacuum. Which vacuum meets Table 1 for handheld drills?',
        ['Any vacuum strong enough to pick up the dust',
         '+One that provides the tool manufacturer\'s recommended airflow or greater, has a filter of 99% or greater efficiency, and a filter-cleaning mechanism',
         'One rated at 25 cfm total',
         'A bag vac emptied every hour'],
        'For drills: the manufacturer\'s airflow or more, a 99% filter and a filter-cleaning mechanism. And a HEPA vac to clean the holes.',
        '1926.1153(c)(1) Table 1 (vii)')
    ] },

    { id: 's08', area: 'm2', critical: false, scenario: true, tag: 'off the table', pool: [
      mc('s08a', 'm2',
        'Wes\'s crew is grinding with shrouds hooked to a bag-type shop vac with no rated filter. What follows from that?',
        ['Nothing changes as long as they wear respirators',
         '+Table 1 isn\'t fully and properly implemented, so the employer must keep exposures at or below the PEL and assess them, or fix the setup to meet Table 1',
         'They are automatically in violation of the PEL',
         'They can keep working if they finish in under 4 hours'],
        'Table 1 only protects you if it\'s fully and properly done. Miss a piece and you\'re on the alternative route: keep exposure at or below 50 µg/m³ and assess it. Usually the fastest fix is the right vac.',
        '1926.1153(c)(1); 1926.1153(d)'),
      mc('s08b', 'm2',
        'An employer chooses exposure assessment instead of Table 1 for a task. After the assessment is done, how soon must affected employees be notified of the results in writing?',
        ['Within 30 days',
         '+Within 5 working days, individually or by posting in an accessible place',
         'Only if the results are above the PEL',
         'At the next annual plan review'],
        'Five working days after completing the assessment, individually in writing or posted where employees can see it. Over the PEL, the notice also describes the corrective action.',
        '1926.1153(d)(2)(vi)'),
      mc('s08c', 'm2',
        'The scheduled monitoring option is in use. A result comes back above the PEL. When must the employer repeat monitoring?',
        ['Within 6 months',
         '+Within 3 months',
         'Within 1 year',
         'No repeat is needed; just add respirators'],
        'Above the PEL: repeat within 3 months. At or above the action level but at or below the PEL: within 6 months. And fix the controls.',
        '1926.1153(d)(2)(iii)')
    ] },

    /* =====================================================================
       MODULE 3 — The written plan and the daily walk (4 slots)
       ===================================================================== */
    { id: 's09', area: 'm3', critical: true, scenario: true, tag: 'housekeeping', pool: [
      mc('s09a', 'm3',
        'End of shift, Dee grabs a push broom to dry-sweep the grinding dust on Level 1. A HEPA vacuum is on the floor. What do you do?',
        ['Let her sweep but open the bay door first',
         '+Stop the dry sweeping and have her use the HEPA vacuum or wet sweeping instead',
         'Let her sweep if she wears a dust mask',
         'Have her sweep it into a pile and leave it for the morning'],
        'No dry sweeping where it adds to silica exposure unless wet sweeping, HEPA vacuuming or similar methods aren\'t feasible. The HEPA vac is right there, so it\'s feasible.',
        '1926.1153(f)(1)'),
      mc('s09b', 'm3',
        'A cutter starts blowing dust off his pants and the saw table with a compressed-air nozzle. No capture ventilation is set up, and a HEPA vac is on site. What\'s your call?',
        ['Fine, as long as he points it away from people',
         'Fine, if he reduces the pressure below 30 psi',
         '+Stop it: compressed air can only be used with a ventilation system that captures the dust cloud, or when no alternative is feasible; use the HEPA vac',
         'Fine for clothing, but not for surfaces'],
        'Compressed air for cleaning clothes or surfaces is out unless a ventilation system captures the cloud or no alternative is feasible. A HEPA vac is the alternative.',
        '1926.1153(f)(2)'),
      mc('s09c', 'm3',
        'The flooring sub\'s laborer is dry-brushing slab dust into a pile with no water and no vacuum on hand. Wet sweeping and a HEPA vac are both available from your gang box. What\'s the rule?',
        ['Dry brushing is fine if it\'s done after the shift',
         'Dry brushing is fine if the area is outdoors',
         '+Dry sweeping or brushing isn\'t allowed where it could add to silica exposure unless wet sweeping, HEPA vacuuming or other low-exposure methods aren\'t feasible; switch methods',
         'Dry brushing is fine if everyone wears a respirator'],
        'Dry sweeping and dry brushing are out when a feasible alternative exists. Wet it down or HEPA vac it, then keep going.',
        '1926.1153(f)(1)')
    ] },

    { id: 's10', area: 'm3', critical: false, scenario: true, tag: 'ECP contents', pool: [
      multi('s10a', 'm3',
        'Which must the written exposure control plan describe? Select all that apply.',
        ['+The tasks that involve exposure to respirable crystalline silica',
         '+The engineering controls, work practices and respiratory protection used for each task',
         '+The housekeeping measures used to limit exposure',
         '+The procedures used to restrict access to work areas when necessary, including exposures generated by other employers',
         'The names of every worker\'s physician'],
        'Four required pieces: tasks; controls, work practices and respirators per task; housekeeping; and access restriction, including dust from other employers. Medical details stay confidential and out of the plan.',
        '1926.1153(g)(1)(i)–(iv)'),
      mc('s10b', 'm3',
        'Riverside\'s draft plan lists every task, the controls and respirators for each, and the housekeeping methods. What required element is still missing?',
        ['The annual safety budget',
         '+Procedures to restrict access to work areas when necessary, including exposures generated by other employers, like the tuckpointing by the open clinic',
         'A list of tool serial numbers',
         'The superintendent\'s signature'],
        'The plan must describe how you restrict access to keep the number of exposed people and their exposure down, including dust from other employers and sole proprietors.',
        '1926.1153(g)(1)(iv)'),
      mc('s10c', 'm3',
        'The plan says "Grinding: use grinder. Cleanup: crew\'s choice." Which required elements does that fail?',
        ['None; the plan only has to list tasks',
         '+The controls, work practices and respirators for the task, and the housekeeping measures',
         'Only the training records',
         'Only the air monitoring schedule'],
        'For each task the plan must describe the engineering controls, work practices and respiratory protection, and it must describe the housekeeping measures. "Crew\'s choice" is how dry sweeping happens.',
        '1926.1153(g)(1)(ii)–(iii)')
    ] },

    { id: 's11', area: 'm3', critical: false, scenario: true, tag: 'hotspot walk', pool: [
      hot('s11a', 'm3', 'level1',
        'Level 1 slab, 9:20 a.m. Select every tool whose Table 1 controls are missing or not working.',
        ['dry-cut-saw', 'water-off', 'vac-wrong-filter'],
        'The handheld saw cutting dry, the walk-behind saw with its water disconnected, and the grinder hooked to a shop vac without the right filter. The wet core rig and the shrouded grinder on the rated extractor, with the operator in a respirator, are right.',
        '1926.1153(c)(1) Table 1 (ii), (iv), (xii)'),
      hot('s11b', 'm3', 'level1',
        'Level 1 slab, 9:20 a.m. Select every cleanup practice that breaks the housekeeping rules.',
        ['dry-sweep', 'compressed-air'],
        'Dee dry-sweeping and the worker blowing dust off with compressed air. With a HEPA vac and water on site, both have feasible alternatives.',
        '1926.1153(f)(1); 1926.1153(f)(2)'),
      hot('s11c', 'm3', 'level1',
        'Level 1 slab, 9:20 a.m. Select every spot where the way the area is set up puts people in dust they shouldn\'t be breathing.',
        ['bystander-downwind', 'no-exhaust'],
        'The other-trade worker standing in the drift of the grinding dust, and the haze building up indoors with no exhaust. Restrict access and move air out of the space.',
        '1926.1153(g)(1)(iv); 1926.1153(c)(2)(i)')
    ] },

    { id: 's12', area: 'm3', critical: false, scenario: false, tag: 'ECP review and availability', pool: [
      mc('s12a', 'm3',
        'How often must the employer review and evaluate the effectiveness of the written exposure control plan?',
        ['Every 3 years',
         '+At least annually, and update it as necessary',
         'Only when OSHA inspects',
         'Only when a new superintendent starts'],
        'At least once a year, and update it whenever it needs it. If the tasks or tools change mid-job, don\'t wait for the anniversary.',
        '1926.1153(g)(2)'),
      mc('s12b', 'm3',
        'A laborer covered by the plan asks to see a copy of the written exposure control plan. What\'s the rule?',
        ['Only supervisors may see it',
         'He has to file a written request with corporate and wait 30 days',
         '+It must be readily available for examination and copying, on request, to each covered employee, their designated representatives, and OSHA/NIOSH',
         'He can see it only after he finishes training'],
        'The plan must be readily available on request to covered employees, their designated representatives, and OSHA and NIOSH. Keep a copy where people can get it.',
        '1926.1153(g)(3)'),
      mc('s12c', 'm3',
        'What does the standard say the employer must do about a competent person?',
        ['Hire a certified industrial hygienist as the CP',
         '+Designate a competent person to make frequent and regular inspections of job sites, materials and equipment to implement the written exposure control plan',
         'Rotate the CP role among all foremen weekly',
         'Name the CP only when air monitoring is done'],
        'The employer must designate a CP, and the CP\'s job is frequent and regular inspections of job sites, materials and equipment to put the plan into practice.',
        '1926.1153(g)(4)')
    ] },

    /* =====================================================================
       MODULE 4 — Leading the crew (3 slots)
       ===================================================================== */
    { id: 's13', area: 'm4', critical: true, scenario: true, tag: 'sub refuses controls', pool: [
      mc('s13a', 'm4',
        'Wes tells you: "Water wrecks my moisture readings and I\'m out of days. We\'re grinding dry today." Marco wants the floor done. What\'s your move?',
        ['Let it go just today and write it up for Jordan',
         'Hand Wes\'s crew dust masks and keep Dee sweeping behind them',
         '+No dry grinding. Offer the Table 1 route that needs no water (shroud and dust collector at 25 cfm per inch, 99% filter, cyclone or filter cleaning, APF 10 indoors over 4 hours), restrict access, and bring Marco and Jordan in',
         'Tell Wes to grind at night when your crew is gone and let him handle it'],
        'Water isn\'t the only Table 1 option for grinders: the shroud-and-collector route keeps his slab dry. Hold the line on dry grinding, give him the compliant way to make his day, keep other people out of the dust, and loop in Marco and Jordan.',
        '1926.1153(c)(1) Table 1 (xii); 1926.1153(g)(1)(iv); 1926.1153(g)(4)'),
      mc('s13b', 'm4',
        'The tuckpointing sub starts grinding mortar at the open clinic with no shroud, saying the vac slows them down and the owner wants it done this week. What do you do?',
        ['Nothing; they\'re a different employer, so their dust isn\'t your concern',
         '+Stop the grinding until the shroud and dust collector are on, keep our crew and the clinic walkway out of the area, and tell Marco and Jordan',
         'Let them finish this wall and fix it on the next one',
         'Close the clinic windows and let them keep going'],
        'Our plan has to cover access restriction, including dust other employers make, and you have authority to take prompt corrective measures. Stop it, protect people, and escalate the right way.',
        '1926.1153(c)(1) Table 1 (xi); 1926.1153(g)(1)(iv)'),
      mc('s13c', 'm4',
        'Sal\'s helper disconnects the water on the walk-behind saw indoors because "the slurry is a mess and we\'re behind." What\'s your call?',
        ['Let him cut dry if he wears an N95',
         'Let him finish the run and hook the water back up after lunch',
         '+Stop the cut, get the water reconnected to the blade, keep APF 10 on for indoor walk-behind work, and manage the slurry another way',
         'Move everyone else outside and let him keep cutting'],
        'Indoor walk-behind saws need water to the blade and APF 10. Dry cutting takes you off Table 1. Fix the water first, then deal with slurry with a vac or squeegee.',
        '1926.1153(c)(1) Table 1 (iv)')
    ] },

    { id: 's14', area: 'm4', critical: false, scenario: true, tag: 'medical surveillance', pool: [
      seq('s14a', 'm4',
        'Dee will be required to wear a respirator on 40 days this year and has never had a silica medical exam. Put her medical surveillance steps in order.',
        ['Dee is assigned to a task that requires a respirator 30 or more days a year',
         'Initial exam within 30 days of that assignment: history, physical, chest X-ray, spirometry, latent TB test',
         'The PLHCP gives Dee a written medical report and gives the employer a limited written opinion, each within 30 days',
         'Periodic exam at least every three years, or sooner if the PLHCP recommends'],
        'Assignment triggers it, the initial exam comes within 30 days, the written report and opinion follow within 30 days, then periodic exams at least every three years.',
        '1926.1153(h)(1)–(h)(6)'),
      mc('s14b', 'm4',
        'Which worker must be offered silica medical surveillance?',
        ['Anyone who works on a site where silica is cut',
         '+Anyone who will be required under the standard to wear a respirator for 30 or more days a year',
         'Only workers whose air samples exceed the PEL',
         'Only workers with symptoms such as a cough'],
        'The trigger is being required to use a respirator under the silica standard for 30 or more days a year. Offer it at no cost, at a reasonable time and place.',
        '1926.1153(h)(1)'),
      mc('s14c', 'm4',
        'Ray had a silica exam 18 months ago on another job and is now assigned respirator work 60 days a year. The employer gets the PLHCP\'s written opinion. What can it contain without Ray\'s written authorization?',
        ['His full chest X-ray results and diagnosis',
         '+The exam date, that it met the standard\'s requirements, and any recommended limitations on respirator use',
         'His smoking history',
         'Nothing at all'],
        'The employer\'s copy is limited: date, that the exam met the standard, and respirator-use limitations. Anything more needs Ray\'s written authorization. His prior exam within 3 years can count as his initial exam if it met the standard\'s exam requirements.',
        '1926.1153(h)(2); 1926.1153(h)(6)')
    ] },

    { id: 's15', area: 'm4', critical: false, scenario: true, tag: 'training, HazCom, records', pool: [
      multi('s15a', 'm4',
        'A new laborer joins Wes\'s grinding crew. Under the silica training rules, what must he be able to show he understands? Select all that apply.',
        ['+The health hazards of silica exposure',
         '+The specific tasks on this site that could expose him, and the controls, work practices and respirators the employer uses',
         '+Who the designated competent person is',
         '+The purpose and a description of the medical surveillance program',
         'The OSHA penalty schedule'],
        'Health hazards, the tasks, the protective measures, the contents of the standard, the CP\'s identity, and medical surveillance. Penalties aren\'t on the list.',
        '1926.1153(i)(2)(i)(A)–(F)'),
      mc('s15b', 'm4',
        'Silica has to be in the hazard communication program. Which health effects must that program address at a minimum?',
        ['Only lung effects',
         '+Cancer, lung effects, immune system effects and kidney effects',
         'Skin and eye irritation',
         'Hearing loss and vibration'],
        'HazCom for silica must cover at least cancer, lung effects, immune system effects and kidney effects, with access to labels and SDSs.',
        '1926.1153(i)(1)'),
      mc('s15c', 'm4',
        'Jordan asks where the air monitoring and medical surveillance records go. What does the standard say?',
        ['Keep them for one year in the job trailer',
         'Give them to each worker and keep no copies',
         '+Keep and make them available under 29 CFR 1910.1020 (access to exposure and medical records)',
         'Send them to OSHA after each job'],
        'Air monitoring, objective data and medical surveillance records are kept and made available under 1910.1020.',
        '1926.1153(j); 1910.1020')
    ] }
  ];

  C.setExam({
    title: 'Final assessment',
    minutes: 10,
    rules: { pass: 0.8, attempts: 3, criticalRequired: true, count: 15 },
    blueprint: { count: 15, critical: 3, pool: 3, areas: { m1: 3, m2: 5, m3: 4, m4: 3 } },
    intro: [
      '15 questions drawn at random from the pools, mostly Riverside scenarios. Take your time; there is no clock.',
      'To pass you need 80% (12 of 15) and every critical item correct. The 3 critical items cover matching a task to its Table 1 controls, housekeeping (no dry sweeping or compressed air when there is a better way), and holding the line when a sub refuses controls under schedule pressure.',
      'You have 3 attempts. If you miss, the course reopens the modules tied to what you missed. Review them before your next try.'
    ],
    certificate: C.meta ? C.meta.certificate : '',
    slots: slots
  });
})(COURSE);
