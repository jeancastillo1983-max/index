/* ==========================================================================
   Module 0 — Start here: why you, why now (10 min · Rise)
   Objectives: why the rigging competent person decides how most lifts end;
   how designation works (this knowledge course + the safety manager's field
   verification + the employer's grant of authority, 1926.32(f)).
   ========================================================================== */
COURSE.addModule({
  id: 'm0', num: 0, title: 'Start here: why you, why now', minutes: 10,
  build: 'Rise',
  tagline: 'You\'ve been named the one who sees it first and stops it fastest.',
  hero: 'img_m0_hero',
  objectives: [
    'Explain why the rigging competent person is the last check before the hook moves.',
    'Describe how designation works: this knowledge course, the safety manager\'s field verification, and the employer\'s grant of authority to take prompt corrective measures.'
  ],
  citations: ['1926.32(f)', '1926.251(a)(6)', '1926.1428(a)', '1926.1401'],
  kc: false,
  lessons: [

    /* ------------------------------------------------------------------ */
    { id: 'm0-l1', title: 'Why you, on every lift', minutes: 5, blocks: [
      { type: 'hero', kicker: 'Module 0 · Start here', title: 'Why you, why now',
        text: `You've been named the rigging competent person. You see the hazard first, and you're allowed to fix it. Ten minutes on what that means.`,
        media: 'img_m0_hero',
        narration: `Welcome back to Riverside. Somebody looked at this crew and decided you're the one who checks the rigging and runs the lift zone. Let's talk about why that matters, and why it's you.`,
        sb: { visual: 'Full-bleed photo: mobile crane picking steel on a frame, crew clear of the load, full PPE.', search: 'mobile crane steel beam lift construction', build: 'Rise: Cover page + Banner block with image overlay.' } },

      { type: 'quote', speaker: 'ray', mood: 'pushback',
        text: `I've hung more iron than this course has slides. Hook it, tag it, fly it.`,
        narration: `That's Ray, our foreman. Twenty-eight years. He's not wrong about the iron.` },
      { type: 'quote', speaker: 'tasha', mood: 'calm',
        text: `Hook it, tag it, fly it. And somebody checks the gear, the weight, and who's under it, every day. Now that somebody is me.`,
        narration: `I'm Tasha, lead hand, and I just got named the rigging competent person on this job. I'll walk you through it. Ray has the hands. This course is about the calls.` },

      { type: 'poll', id: 'm0-poll-stop',
        question: `Be honest. In the last month, how many picks did you watch go that you'd have stopped if it were your call?`,
        options: [
          { label: 'None', pct: 11 },
          { label: 'One or two', pct: 38 },
          { label: 'Most weeks, a few', pct: 35 },
          { label: 'More than I can count', pct: 16 }
        ],
        note: `Scripted peer results for this course. Most new competent persons land in the middle. Every one of those picks held. That time.`,
        narration: `Pick the true one, not the good-looking one. Nobody sees your answer but you.`,
        sb: { visual: 'Four large tap targets; bar chart animates in after the choice.', search: 'construction foreman thinking crane', build: 'Storyline: freeform pick-one, unscored. Results layer shows static bars 11/38/35/16. Variable Poll_M0 kept for the M8 debrief.' } },

      { type: 'text', heading: 'What goes wrong on a lift',
        body: [`Loads rarely drop because the crane is weak. They drop because the weight was a guess, the angle was flat, the sling was cut, two people signaled, or someone stood under it.`,
               `Every one of those can be caught on the ground, before the hook moves. That's your job now.`],
        narration: `When a pick goes bad, it's almost never the crane that decided it. A guessed weight. A flat angle. A cut sling. Two voices on the radio. Somebody under the load. All of it is catchable on the ground, and catching it is now your job.` },

      { type: 'text', heading: 'Why the competent person matters on a lift',
        body: [`Each day before use, a <b>competent person designated by the employer</b> inspects every sling and its fastenings, and pulls damaged ones out of service immediately. <cite>1926.251(a)(6)</cite>`,
               `You also see the hazards that are coming, not just the ones in front of you, and you're authorized to fix them fast. <cite>1926.32(f)</cite>`],
        narration: `Two things make you different from the rest of the crew. You do the daily sling inspection the rule assigns to a designated competent person. And you're expected to see what's coming, and authorized to fix it before anybody gets hurt.` },

      { type: 'callout', variant: 'field-check', title: 'Field check',
        body: `Think of the last pick on your job. Who inspected the slings that morning? Who knew the weight? Who would have stopped it, and did they know they could?`,
        input: true,
        narration: `Take a second. Not the textbook answer. The last pick you actually saw.` },

      { type: 'video', media: 'vid_m0',
        caption: `A short look at crane and rigging hazards from a credible safety source.`,
        watchFor: `Count how many problems a competent person on the ground could have caught before the lift.`,
        narration: `Watch this one and keep a count. How many of these problems could someone on the ground have caught before the hook moved?`,
        sb: { visual: 'Embedded YouTube video with poster and caption.', search: 'n/a (web video)', build: 'Rise: Multimedia > Embed block (YouTube). Storyline: Web Object.' } },

      { type: 'continue', label: 'Meet the crew' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm0-l2', title: 'The crew, the job, the path to designation', minutes: 5, blocks: [
      { type: 'mcq', id: 'm0-q-designated',
        question: `Gut check. You pass this course's final exam on Friday. When are you the rigging competent person at Riverside?`,
        options: [
          { text: `Friday afternoon. The certificate makes it official.`, correct: false, fb: `Not yet. The certificate covers the knowledge part only.` },
          { text: `After Jordan signs your field verification on live lifts and the company gives you authority to take prompt corrective measures.`, correct: true, fb: `Right. Knowledge, then proof on a real lift, then authority.` },
          { text: `As soon as Bev, the operator, says you know your stuff.`, correct: false, fb: `Bev's trust matters on the lift, but designation is the employer's call.` }
        ],
        explain: `A competent person can identify existing and predictable hazards and is authorized to take prompt corrective measures. This course builds the first part. Your employer grants the second, after the field verification.`,
        cite: '1926.32(f)',
        narration: `Before I explain how designation works, take a guess.`,
        sb: { build: 'Storyline: pick-one, feedback layer per option, unscored. Rise: Knowledge Check block.' } },

      { type: 'text', heading: 'Riverside, lift season',
        body: [`Steel is topping out. Next come roof steel, a 6,800 lb rooftop unit, curtain-wall panels on every floor, and rebar bundles every morning.`,
               `A 90-ton mobile crane on the east lot. A 13.8 kV line along River Road. Two weeks behind.`],
        narration: `Riverside Medical Office is in lift season. Roof steel, a sixty-eight-hundred-pound rooftop unit, curtain-wall panels, rebar every morning. One ninety-ton crane, a power line along River Road, and we're two weeks behind.` },

      { type: 'charintro', characters: ['tasha', 'ray', 'dee', 'marco', 'safety', 'bev', 'andre', 'nico'],
        narration: `Meet the crew. Ray, foreman. Dee, our apprentice on the tag lines. Marco, superintendent. Jordan, safety manager, who signs my field verification. Bev in the crane seat. Andre, our qualified signal person. And Nico, connecting steel up top.`,
        sb: { visual: 'Eight character cards with illustrated avatars, name, role, one line.', search: 'construction worker portrait hard hat', build: 'Rise: Flashcard grid or Image & Text ×8. Storyline: character states.' } },

      { type: 'quote', speaker: 'bev', mood: 'calm',
        text: `I can't see what you see down there. Check it before it gets to me, and give me one clear voice.`,
        narration: `Bev counts on the ground to catch what she can't see from the seat. That's you now.` },

      { type: 'process', title: 'How you become the rigging competent person',
        steps: [
          { title: '1. Learn it here', body: `Weights, angles, rigging approval, daily inspection, signals, the lift zone, leading the crew. This course is the knowledge half.` },
          { title: '2. Field verification', body: `Jordan watches you do eight things on live lifts, like the daily inspection and a stop, and marks each observed, pass or redo, with a date and signature.` },
          { title: '3. Authority from your employer', body: `The company authorizes you to take prompt corrective measures: tag out gear, change the plan, stop the pick. <cite>1926.32(f)</cite>` },
          { title: 'What it doesn\'t make you', body: `Not a signal person: that takes a qualified evaluator's tests. <cite>1926.1428(a)</cite> Not automatically a qualified rigger: the employer judges that separately. <cite>1926.1401</cite>` }
        ],
        narration: `Three steps. You learn it here. Jordan verifies it on live lifts and signs. The company gives you the authority to act. And remember what it doesn't make you: a signal person, or automatically a qualified rigger.`,
        sb: { build: 'Rise: Process block, 4 steps, icon per step.' } },

      { type: 'coursemap',
        narration: `Here's the map. Eight modules and a final exam, about four and a half hours. The course bookmarks where you stop, so you can do a module at lunch.`,
        sb: { visual: 'Riverside lift-season timeline: modules as phases of the job.', search: 'construction schedule timeline', build: 'Rise: Timeline/Process block generated from the module list.' } },

      { type: 'accordion',
        items: [
          { title: 'Time and bookmarking', body: `About 4.5 hours in 10 parts. Modules run 10 to 35 minutes. The course remembers where you stopped.` },
          { title: 'Knowledge checks', body: `Practice questions at the end of Modules 1 to 7. Not graded. Feedback tells you why and shows the rule.` },
          { title: 'Final exam', body: `35 questions from Riverside. You need 80% overall <b>and all 7 critical items</b>, like stopping an unsafe pick and power-line clearance. 3 attempts.` },
          { title: 'Field verification', body: `Eight items on live lifts, signed by your safety manager. The printable sign-off sheet is in the capstone module.` },
          { title: 'What the certificate means', body: `It says you finished the knowledge part. It does <b>not</b> designate you. The signed field verification and your employer's grant of authority do.` }
        ],
        narration: `Open these when you want details. Read the last one twice. The certificate is the knowledge half. The field verification and your employer's authority finish the job.` },

      { type: 'callout', variant: 'warning', title: 'The certificate is not the designation',
        body: `You're the competent person when two things are true: you can identify existing and predictable hazards, and your employer has authorized you to correct them promptly. This course builds the first. The field verification and your employer grant the second.`,
        cite: '1926.32(f)',
        narration: `I'll say it once more because people get it wrong. Passing a course doesn't make you competent. Seeing the hazards, and having the authority to fix them, does.` },

      { type: 'reflect', id: 'm0-reflect-pick',
        prompt: `What's one pick on your job right now you'd want to run differently once you're the competent person?`,
        placeholder: `e.g. the rebar bundles we fly over the walkway every morning…`,
        narration: `One gut check before we start. Private. Nobody sees it but you.` },

      { type: 'callout', variant: 'monday', title: 'Before Monday',
        body: `Ask your safety manager three things: who signs your field verification, what you'll be authorized to stop or tag out, and who on the crew is a qualified rigger for which tasks. Write the answers down.`,
        narration: `Before Monday, ask your safety manager three questions. Who signs my field verification? What exactly can I stop or tag out? And who's a qualified rigger for which tasks? You'll need all three by Module 7.` }
    ] }
  ]
});
