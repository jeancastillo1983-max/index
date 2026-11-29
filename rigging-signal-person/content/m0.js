/* ==========================================================================
   Module 0 — Start here: every pick, every time (10 min · Rise)
   Objectives: why rigging and signaling decide how a pick ends; how the course
   works, and how qualification works (knowledge here + practical in the field).
   ========================================================================== */
COURSE.addModule({
  id: 'm0', num: 0, title: 'Start here: every pick, every time', minutes: 10,
  build: 'Rise',
  tagline: 'The crane lifts it. You decide how it comes down.',
  hero: 'img_m0_hero',
  objectives: [
    'Explain why the rigger and the signal person decide how most picks end.',
    'Describe how the course works and what else qualification takes: a practical test by a qualified evaluator for signal persons, and demonstrated ability for riggers.'
  ],
  citations: ['1926.1401', '1926.1428(a)', '1926.1428(c)(5)', '1926.1425(c)(3)'],
  kc: false,
  lessons: [

    /* ------------------------------------------------------------------ */
    { id: 'm0-l1', title: 'Why you, on every pick', minutes: 5, blocks: [
      { type: 'hero', kicker: 'Module 0 · Start here', title: 'Every pick, every time',
        text: `The operator runs the crane. You decide what's on the hook, how it's hung, and who's under it. Ten minutes to see what that means.`,
        media: 'img_m0_hero',
        narration: `Welcome back to Riverside. This time we're talking about the hook. The operator runs the crane, but the people on the ground decide what goes on it, how it's hung, and where everybody stands while it flies. That's you.`,
        sb: { visual: 'Full-bleed photo: mobile crane picking steel on a frame, crew clear of the load, full PPE.', search: 'mobile crane steel beam lift construction', build: 'Rise: Cover page + Banner block with image overlay.' } },

      { type: 'quote', speaker: 'ray', mood: 'pushback',
        text: `I've hung more iron than this course has slides. Hook it, tag it, fly it.`,
        narration: `That's Ray, our foreman. Twenty-eight years. He's not wrong about the iron.` },
      { type: 'quote', speaker: 'tasha', mood: 'calm',
        text: `Hook it, tag it, fly it. And know the weight, the angle, and who's under it. That's the whole course.`,
        narration: `I'm Tasha, lead hand and qualified rigger on this job. I'll be walking you through it. Ray has the hands. This course is about the numbers and the calls that go with them.` },

      { type: 'poll', id: 'm0-poll-under',
        question: `Be honest. In the last month, how often did you see someone walk under a suspended load?`,
        options: [
          { label: 'Never', pct: 9 },
          { label: 'Once or twice', pct: 34 },
          { label: 'Most weeks', pct: 39 },
          { label: 'Every day, it\'s normal', pct: 18 }
        ],
        note: `Scripted peer results for this course. Most crews land in the middle. Every one of those was a load that held. That time.`,
        narration: `Pick the true one, not the good-looking one. Nobody sees your answer but you.`,
        sb: { visual: 'Four large tap targets; bar chart animates in after the choice.', search: 'construction worker thinking crane', build: 'Storyline: freeform pick-one, unscored. Results layer shows static bars 9/34/39/18. Variable Poll_M0 kept for the M8 debrief.' } },

      { type: 'text', heading: 'What goes wrong on a pick',
        body: [`Loads rarely drop because a crane is weak. They drop because the weight was a guess, the sling angle was flat, the gear was cut, or the signal was wrong.`,
               `Every one of those is a ground-crew decision. So is who stands where.`],
        narration: `When a pick goes bad, it's almost never the crane that decided it. The weight was a guess. The angle was too flat. The sling had a cut nobody looked for. Two people were signaling. Somebody walked under it. Every one of those is a call made on the ground.` },

      { type: 'callout', variant: 'field-check', title: 'Field check',
        body: `Think of the last pick on your job. Who knew the weight? Who checked the slings? Who was the one voice to the operator?`,
        input: true,
        narration: `Take a second. Not the textbook answer. The last pick you actually saw.` },

      { type: 'video', media: 'vid_m0',
        caption: `A short look at crane and rigging hazards from a credible safety source.`,
        watchFor: `Count how many of the problems start on the ground, not in the cab.`,
        narration: `Watch this one and keep a count: how many of the problems start on the ground instead of in the cab?`,
        sb: { visual: 'Embedded YouTube video with poster and caption.', search: 'n/a (web video)', build: 'Rise: Multimedia > Embed block (YouTube). Storyline: Web Object.' } },

      { type: 'continue', label: 'Meet the crew' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm0-l2', title: 'The crew, the job, the path to qualified', minutes: 5, blocks: [
      { type: 'text', heading: 'Riverside, lift season',
        body: [`Steel is topping out. Next come the roof steel, a 6,800 lb rooftop unit, curtain-wall panels on every floor, and rebar bundles every morning.`,
               `A 90-ton mobile crane on the east lot. A 13.8 kV line along River Road. Two weeks behind.`],
        narration: `Riverside Medical Office is in lift season. Steel is topping out. Coming up: roof steel and dunnage, a sixty-eight-hundred-pound rooftop unit, curtain-wall panels on every floor, and rebar every morning. One ninety-ton mobile crane on the east lot. A power line along River Road. And we're two weeks behind.` },

      { type: 'charintro', characters: ['tasha', 'ray', 'dee', 'marco', 'safety', 'bev', 'andre', 'nico'],
        narration: `Meet the crew. Ray, foreman. Dee, our apprentice, usually on a tag line. Marco, superintendent, with the schedule on his back. Jordan, our safety manager, who runs the practical evaluations. And three new faces: Bev, the crane operator, twenty-four years in the seat. Andre, our qualified signal person. And Nico, the connector who lands the steel up top.`,
        sb: { visual: 'Eight character cards with illustrated avatars, name, role, one line.', search: 'construction worker portrait hard hat', build: 'Rise: Flashcard grid or Image & Text ×8. Storyline: character states.' } },

      { type: 'quote', speaker: 'bev', mood: 'calm',
        text: `I can't see what you see down there. Give me one clear voice, and I'll put it anywhere you want.`,
        narration: `Bev doesn't move the hook on a signal she can't trust. Remember that.` },

      { type: 'mcq', id: 'm0-q-qualified',
        question: `Gut check. You pass this course's final exam on Friday. Can you signal Bev's crane on Monday?`,
        options: [
          { text: `Yes. The certificate makes you a qualified signal person.`, correct: false, fb: `Not yet. The course covers the knowledge part only.` },
          { text: `Only after a qualified evaluator documents that you passed a written or oral test and a practical test.`, correct: true, fb: `Right. Knowledge, then a practical test, then documentation the employer keeps at the site.` },
          { text: `Yes, if the operator says you're good.`, correct: false, fb: `The operator's trust matters, but the rule wants a qualified evaluator's documentation.` }
        ],
        explain: `Before anyone signals, the employer makes sure they're qualified, either through a third-party qualified evaluator (Option 1) or the employer's own qualified evaluator (Option 2). Both need an oral or written test and a practical test, and the documentation stays at the site.`,
        cite: '1926.1428(a), (c)(5)',
        narration: `Before I explain how qualification works, take a guess.`,
        sb: { build: 'Storyline: pick-one, feedback layer per option, unscored. Rise: Knowledge Check block.' } },

      { type: 'process', title: 'Two roles, two paths to qualified',
        steps: [
          { title: 'Learn it here', body: `Weights, angles, hitches, inspection, signals, power lines, the fall zone. This course is the knowledge half.` },
          { title: 'Signal person: test and practical', body: `A qualified evaluator, third party or the employer's own, gives an oral or written test and watches you signal for real. Documented, kept on site. <cite>1926.1428(a), (c)(5)</cite>` },
          { title: 'Rigger: show the employer', body: `There's no federal rigger card. A qualified rigger meets the qualified-person criteria, and the employer judges that for the loads you'll rig, from what you show them. <cite>1926.1401</cite>` },
          { title: 'Signed field evaluation', body: `Jordan marks each practical item observed, pass or redo, with a date and signature. Then you're on the hook.` }
        ],
        narration: `Here's the path. You learn it here. If you'll signal, a qualified evaluator tests you, written or oral plus a practical, and documents it. If you'll rig, there's no federal card; your employer decides you're qualified for the loads you'll handle, based on what you show them. Either way, it ends with a signed field evaluation.`,
        sb: { build: 'Rise: Process block, 4 steps, icon per step.' } },

      { type: 'coursemap',
        narration: `Here's the map. Eight modules and a final exam, about four and a half hours. The course bookmarks where you stop, so you can do a module at lunch and pick up the next one tomorrow.`,
        sb: { visual: 'Riverside lift-season timeline: modules as phases of the job.', search: 'construction schedule timeline', build: 'Rise: Timeline/Process block generated from the module list.' } },

      { type: 'accordion',
        items: [
          { title: 'Time and bookmarking', body: `About 4.5 hours in 10 parts. Modules run 10 to 35 minutes. The course remembers where you stopped.` },
          { title: 'Knowledge checks', body: `3 to 5 practice questions at the end of Modules 1 to 7. Not graded. Feedback tells you why and shows the rule.` },
          { title: 'Final exam', body: `35 questions from Riverside. You need 80% overall <b>and all 7 critical items</b>, like never under the load, power-line clearance and the emergency stop. 3 attempts.` },
          { title: 'What the certificate means', body: `It says you finished the knowledge part. It does <b>not</b> make you a qualified signal person or a qualified rigger. The field evaluation does that.` }
        ],
        narration: `Open these when you want details. The one to read twice is the last one. The certificate is the knowledge half. The field evaluation is the other half.` },

      { type: 'reflect', id: 'm0-reflect-pick',
        prompt: `What's one pick on your job right now you'd want to rig or signal differently by the end of this course?`,
        placeholder: `e.g. the rebar bundles we fly over the walkway every morning…`,
        narration: `One gut check before we start. Private. Nobody sees it but you.` },

      { type: 'callout', variant: 'monday', title: 'Before Monday',
        body: `Ask Jordan, or your safety manager, two things: who is our qualified evaluator for signal persons, and how do we decide who is a qualified rigger here? Write the answers down.`,
        narration: `Before Monday, ask your safety manager two questions. Who's our qualified evaluator for signal persons? And how does this company decide who's a qualified rigger? You'll want both answers by Module 7.` }
    ] }
  ]
});
