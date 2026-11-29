/* ==========================================================================
   Module 3 — Approve the rigging: slings, hitches and hardware (30 min)
   Told from the competent person's chair: Tasha approves or sends back the crew's rigging plan.
   Build: Storyline (hitch selector, shackle diagram tagging) + Rise (tabs, text, KC).
   Facts: docs/rigging-signal-person/facts-rigging.md (1926.251 = primary; ASME/Crosby = secondary, taught as such).
   ========================================================================== */
COURSE.addModule({
  id: 'm3', num: 3, title: 'Approve the rigging: slings, hitches and hardware', minutes: 30,
  build: 'Storyline + Rise',
  tagline: 'The crew rigs it. You approve it, or you send it back.',
  hero: 'img_m3_hero',
  objectives: [
    'Check that the crew\'s sling material fits the load, the edges and the heat, and send back a plan that doesn\'t.',
    'Verify the rated load on the tag for the hitch being rigged, including choker, basket and angle reductions and D/d, before you approve the pick.',
    'Stop substituted or misused shackles, eyebolts and hoist rings on the spot, and coach the crew on why.'
  ],
  citations: ['1926.32(f) (competent person)', '1926.251(a)(2)', '1926.251(b)(1)–(3)', '1926.251(c)(4)(iii)', '1926.251(c)(8)–(12)', '1926.251(c)(16)', '1926.251(e)(1)', '1926.251(e)(6)–(7)', '1926.251(f)(1)', 'ASME B30.9', 'ASME B30.26', 'Manufacturer guidance (Crosby)'],
  jobAids: [{
    title: 'Sling angle & capacity card', file: 'jobaids/sling-angle-capacity-card.html', pdf: 'jobaids/pdf/sling-angle-capacity-card.pdf',
    desc: 'Pocket card: sling angle factors, hitch reductions, D/d and hardware angle rules.'
  }],

  lessons: [
    /* ------------------------------------------------------------------ */
    {
      id: 'm3-l1', title: 'Three kinds of sling, one tag to read', minutes: 10,
      blocks: [
        { type: 'hero', kicker: 'Module 3 · Approve the rigging', title: 'Approve the rigging, or send it back',
          text: 'The crew picks the sling and the hitch. I check them against the load, the edges and the heat, and I approve the plan or send it back.',
          media: 'img_m3_hero',
          narration: 'The crew picks the sling and the hitch. As the competent person, I check them against the load, the edges and the heat. Then I approve the plan, or I send it back with a fix.',
          sb: { visual: 'Photo: slings hanging on a rigging rack or laid out on dunnage.', search: 'rigging slings rack construction', build: 'Rise banner block.' } },

        { type: 'mcq', id: 'm3-decide-sling',
          question: 'Ray\'s crew is picking a rebar bundle from the laydown where the ironworkers were torch-cutting all morning. The bars are still warm, the ends are sharp, and Dee has rigged it with a polyester web sling. Your call?',
          options: [
            { text: 'Approve it. Web is light and won\'t scratch the bars.', correct: false,
              fb: 'Heat and sharp bar ends are exactly what synthetics hate. Nylon and polyester web slings can\'t be used above 180°F, and a cut means removal. <cite>1926.251(e)(7)</cite> <cite>1926.251(e)(8)</cite>' },
            { text: 'Send it back: a tagged alloy chain sling, with the bar ends padded.', correct: true,
              fb: 'Right. Chain handles heat and rough handling best. Check its tag, and still pad sharp edges. Tell Dee why, so she picks chain next time. <cite>1926.251(b)(1)</cite> <cite>1926.251(c)(9)</cite>' },
            { text: 'Approve it. A sling is a sling.', correct: false,
              fb: 'A sling is rated for a material, a hitch and conditions. Grabbing the top one is how a web sling ends up across a torch-cut bar.' }
          ],
          explain: 'Match the sling material to the load: heat and sharp edges point to chain; synthetics need protection from heat and edges.',
          cite: '1926.251(e)(7)',
          narration: 'Decide first. Warm rebar, sharp torch-cut ends, and Dee has a web sling on it. Approve it, or send it back?' },

        { type: 'tabs', items: [
          { title: 'Wire rope', media: 'img_wire_rope_sling',
            body: ['Tough, takes abrasion, good all-rounder for steel. Hates kinks and tight bends.',
                   'Tag: size, rated load for each hitch and the angle it\'s based on, and number of legs. <cite>1926.251(c)(16)</cite>',
                   'Eyes are never made with wire rope clips or knots. <cite>1926.251(c)(4)(iii)</cite>'] },
          { title: 'Alloy chain', media: 'img_chain_sling',
            body: ['Best with heat, rough handling and sharp edges. Heavy, and easy to nick.',
                   'Tag: size, grade, rated capacity, manufacturer. <cite>1926.251(b)(1)</cite>',
                   'Hooks and links rated at least as high as the chain. No shop-made hooks or bolts. <cite>1926.251(b)(2)–(3)</cite>'] },
          { title: 'Synthetic web', media: 'img_synthetic_sling',
            body: ['Light, grips the load, won\'t mar finished panels. Cuts and melts easily.',
                   'Tag: manufacturer, rated loads per hitch, material. <cite>1926.251(e)(1)</cite>',
                   'Nylon: no acids. Polyester: no caustics. Not above 180°F. <cite>1926.251(e)(6)–(7)</cite>'] },
          { title: 'Roundslings',
            body: ['Load-bearing core yarns inside a protective cover. Soft on finished surfaces; good for curtain-wall frames.',
                   'If a cut, snag or burn exposes the core yarns, it\'s out. Keep them off sharp edges and away from heat.',
                   '<cite>OSHA sling guidance (ASME B30.9)</cite>'] }
        ],
          narration: 'Four families. Wire rope: tough, hates kinks. Alloy chain: best with heat and rough handling. Synthetic web: light, grips, but cuts and melts. Roundslings: soft cover over core yarns; exposed core means it is done. Every one of them has a tag, and the tag is the rating.',
          sb: { visual: 'Each tab pairs a close-up photo of the sling type with its tag.', search: 'wire rope sling; alloy chain sling; web sling; roundsling', build: 'Rise Tabs block, 4 tabs.' } },

        { type: 'callout', variant: 'warning', title: 'No tag, no lift',
          body: 'Rigging must carry a permanently affixed, legible marking with its rated load, and it can\'t be used without one. A sling you can\'t read is a sling you can\'t rate or approve. You tag it out on the spot.',
          cite: '1926.251(a)(2)(i)–(iii)',
          narration: 'No tag, no lift. If you can\'t read the rated load, you can\'t rate the sling, and you can\'t approve it. You tag it out on the spot.' },

        { type: 'cards', title: 'Myth or field truth?', mode: 'myth', cards: [
          { front: '"Chain is the strongest, so it\'s always the safe choice."', verdict: 'myth',
            back: 'Chain is rated by size and grade like anything else. A small chain can be weaker than a big wire rope. Read the tag.', cite: '1926.251(b)(4)' },
          { front: '"A web sling is fine around steel if you\'re careful."', verdict: 'myth',
            back: 'Careful doesn\'t soften a beam flange. Pad every sharp edge, or use a sling that can take it.', cite: '1926.251(c)(9)' },
          { front: '"The tag rating is for the hitch and angle printed on it."', verdict: 'truth',
            back: 'Right. Vertical, choker and basket ratings differ, and angled legs lower them again.', cite: '1926.251(c)(16)' }
        ],
          narration: 'Myth or field truth. Flip each card.' },

        { type: 'callout', variant: 'field-check', title: 'Field check',
          body: 'Walk to your rigging rack. How many slings could you approve right now from the tag alone, without guessing?',
          input: true,
          narration: 'Field check. How many slings on your rack could you approve from the tag alone?' }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'm3-l2', title: 'Hitches: same sling, different capacity', minutes: 10,
      blocks: [
        { type: 'poll', id: 'm3-poll-choker',
          question: 'When you choke a sling around a load, how much of its vertical rating do you think you keep?',
          options: [{ label: 'All of it', pct: 22 }, { label: 'About three quarters', pct: 51 }, { label: 'About half', pct: 19 }, { label: 'No idea', pct: 8 }],
          note: 'Illustrative peer results. Choker ratings typically run about 75–80 % of vertical. The tag gives the real number.',
          narration: 'Quick poll. Choke a sling around a load. How much of its vertical rating do you keep?' },

        { type: 'process', title: 'Four hitches you\'ll rig at Riverside', steps: [
          { title: 'Vertical', body: 'One leg straight up to a lifting point. You get the full vertical rating. No control of tipping.', media: null },
          { title: 'Choker', body: 'Wraps the load and chokes through itself. Grips bundles. Rated lower than vertical; the tag shows the choker rating. Pull the choke down tight and it drops again.' },
          { title: 'Basket', body: 'Cradles the load, both legs up. With legs vertical, about twice the vertical rating. Keep the load balanced so it can\'t slide. <cite>1926.251(c)(8)</cite>' },
          { title: '2-leg bridle', body: 'Two legs to two pick points. Each leg\'s tension climbs as the angle flattens. Below 30° from horizontal, don\'t rig it.' }
        ],
          narration: 'Four hitches. Vertical gets the full rating. Choker grips bundles but is rated lower. Basket, legs vertical, roughly doubles it, if the load is balanced. A bridle depends on the angle.',
          sb: { visual: 'Each step shows the matching diagram: dg-hitch-vertical, dg-hitch-choker, dg-hitch-basket, dg-hitch-bridle.', search: 'sling hitch types diagram', build: 'Rise Process block (4 steps) with diagram images.' } },

        { type: 'art', src: 'assets/art/dg-hitch-choker.svg', alt: 'Choker hitch: the sling wraps a bundle and chokes through its own eye; the choke angle is marked.',
          caption: 'Choke angle matters. Below 120°, the choker rating drops: 87 % at 90–120°, 74 % at 60–89°, 62 % at 30–59°, 49 % below 30°.' },

        { type: 'art', src: 'assets/art/dg-hitch-basket.svg', alt: 'Basket hitch: the sling cradles the load with both legs rising to the hook.',
          caption: 'Basket ratings assume the sling bends around something big enough. Bend wire rope around a small pin and you lose capacity (D/d).' },

        { type: 'hitchselect', id: 'm3-hitch-riverside', title: 'Pick the hitch: four Riverside picks',
          intro: 'Dee\'s rigging plan uses sling S-14 for four picks: 1/2 in. wire rope. Example tag: vertical 4,400 lb, choker 3,300 lb, basket 8,800 lb. Check the hitch for each load and the math before you sign.',
          sling: { kind: 'wire', vertical: 4400, choker: 3300, label: 'S-14 · 1/2 in. wire rope sling (example tag: vertical 4,400 · choker 3,300 · basket 8,800 lb)' },
          tasks: [
            { prompt: 'Rebar bundle: forty #5 bars, 40 ft long (40 × 40 × 1.043 ≈ 1,670 lb). The bars need to stay together in the air.',
              load: 1670, best: 'choker',
              fb: 'A double-wrap choker cinches the bundle so bars can\'t slide out. Capacity is plenty; the hitch is chosen for control. In practice, rig two chokers near the quarter points with a spreader or bridle so the bundle hangs level.' },
            { prompt: 'Curtain-wall panel, about 1,100 lb, with one engineered lifting clip at its center of gravity.',
              load: 1100, best: 'vertical', ok: ['bridle'],
              fb: 'One rated pick point over the center of gravity: a vertical hitch gives the full 4,400 lb. Use what the panel maker designed; don\'t choke a glazed frame.' },
            { prompt: 'Rooftop unit, 6,800 lb, four lifting lugs. You have two S-14 slings for a 2-leg bridle at 60°. (Spreader bar handles the other side.)',
              load: 6800, angle: 60, best: 'bridle',
              fb: 'Two legs at 60°: 2 × 4,400 × 0.866 = 7,621 lb. That covers 6,800. Flatten to 45° and it drops to about 6,220 lb, under the load. Keep the legs steep.' },
            { prompt: 'Screen-dunnage beam, 6,200 lb, lifted in a basket around a 4 in. trunnion pin. Sling body diameter 1/2 in., so D/d = 8.',
              load: 6200, D: 4, d: 0.5, best: 'basket',
              fb: 'Basket = 2 × 4,400 = 8,800 lb on paper. At D/d 8:1 a manufacturer chart gives about 84 %: roughly 7,390 lb. Still over 6,200, but you lost 1,400 lb to a tight bend. Use your sling maker\'s chart.' }
          ],
          explain: 'Capacity depends on the hitch: vertical full rating; choker per the tag (lower again at sharp choke angles); basket about double with vertical legs; angled legs and tight bends reduce it. The tag and the manufacturer\'s chart are the final word.',
          cite: '1926.251(c)(16)',
          narration: 'Your turn. Dee\'s plan uses sling S-14 for four Riverside picks. Check the hitch for each one and the math against the load before you sign it.',
          sb: { visual: 'Left: task card with load and photo/diagram. Right: five hitch buttons with mini diagrams; result panel shows formula and green/red verdict.', search: 'sling hitch capacity chart', build: 'Storyline: variables V=4400, Choker=3300, Load, Angle; hitch buttons set Cap per formula; Next task; score M3_HitchScore. Rise alt: 4 knowledge-check questions with the math in feedback.' } },

        { type: 'mcq', id: 'm3-decide-rtu-angle',
          question: 'To clear the parapet, Dee\'s revised RTU plan shortens the two S-14 bridle legs to 45°. Bev is ready. Your call?',
          options: [
            { text: 'Approve it. The spreader bar takes some of it.', correct: false,
              fb: 'Two S-14 legs at 45° give about 6,220 lb. The unit alone is 6,800 lb. The spreader doesn\'t fix the legs.' },
            { text: 'Send it back: at 45° the legs give about 6,220 lb, under the unit. Longer slings to keep 60°, or higher-rated slings.', correct: true,
              fb: 'Right. Approve the fix, not the shortcut. <cite>1926.251(a)(1)</cite>' },
            { text: 'Approve it if Bev lifts slowly.', correct: false,
              fb: 'Slow doesn\'t add capacity. The legs are under the load before the hook moves.' }
          ],
          explain: 'Bridle capacity = 2 × vertical × sin θ: 2 × 4,400 × 0.707 ≈ 6,220 lb at 45°, against a 6,800 lb unit. Rigging is never loaded past its rated capacity.',
          cite: '1926.251(a)(1)',
          narration: 'Dee shortened the RTU bridle to forty-five degrees to clear the parapet. Bev is ready. Approve it, or send it back?' },

        { type: 'process', title: 'Rigging habits you check before you approve', steps: [
          { title: 'Pad sharp edges', body: 'Softeners or corner protectors on beam flanges, rebar ends, unit frames. <cite>1926.251(c)(9)</cite>' },
          { title: 'Hands out of the bite', body: 'No fingers between the sling and the load while it tightens. Use a tag line or a push stick. <cite>1926.251(c)(10)</cite>' },
          { title: 'No shock loads', body: 'Take the slack out slowly. A jerk can multiply the load on the rigging. <cite>1926.251(c)(11)</cite>' },
          { title: 'Never yank it out', body: 'Don\'t pull a sling from under a load that\'s resting on it. Land on dunnage. <cite>1926.251(c)(12)</cite>' },
          { title: 'No knots, no shortcuts', body: 'Don\'t shorten a sling with knots or bolts, and never kink the legs. <cite>1926.251(c)(6)–(7)</cite>' }
        ],
          narration: 'Five habits I check before I approve a rig, and coach when I don\'t see them. Pad sharp edges. Hands out of the bite. No shock loads. Never yank a sling from under a load. No knots, no shortcuts.',
          sb: { visual: 'Icon per habit: softener, gloved hand with push stick, slack line, dunnage, crossed-out knot.', search: 'sling edge protection softener', build: 'Rise Process block.' } },

        { type: 'callout', variant: 'tip', title: 'Use the tag, not the rule of thumb',
          body: 'The 75–80 % choker figure and the "double for basket" rule are good for a gut check on the crew\'s plan. The number you approve is the one printed on the tag for that hitch.',
          narration: 'Rules of thumb are for a gut check on the crew\'s plan. The tag is what you approve to.' }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'm3-l3', title: 'Shackles, eyebolts and hoist rings', minutes: 10,
      blocks: [
        { type: 'dialogue', title: 'RTU prep, 7:10 a.m.', lines: [
          { speaker: 'dee', text: 'One of the shackle pins is missing. There\'s a bolt in the bin that fits.' },
          { speaker: 'ray', text: 'Same size? Run it. We\'re late.' },
          { speaker: 'tasha', text: 'Hold on, Dee. Bring me that shackle.' }
        ],
          narration: 'RTU prep. A shackle pin is missing, and there is a bolt in the bin that fits.',
          sb: { visual: 'Dee holding a shackle body and a hex bolt; Ray in background with a clipboard.', search: 'shackle pin bolt', build: 'Storyline dialogue slide.' } },

        { type: 'mcq', id: 'm3-decide-pin',
          question: 'The bolt slides right through the shackle ears. Ray says run it. Your call as the competent person?',
          options: [
            { text: 'Approve it, as long as the nut is tight.', correct: false,
              fb: 'A bolt isn\'t made or rated to be a shackle pin. It can bend or shear well under the shackle\'s rating. <cite>ASME B30.26</cite>' },
            { text: 'Stop it. Tag the shackle out, use a complete shackle with its own maker\'s pin, and show Dee why.', correct: true,
              fb: 'Right. Only the manufacturer\'s pin, fully engaged. A shackle missing its pin goes to the red bin until it\'s paired with the right one. You don\'t need Ray\'s OK to pull it. <cite>ASME B30.26</cite> <cite>1926.251(f)(1)</cite> <cite>1926.32(f)</cite>' },
            { text: 'Approve it, but cut the rated load in half.', correct: false,
              fb: 'There\'s no rating for a mystery bolt. Guessing a reduction is still guessing.' }
          ],
          explain: 'Shackles are used only with the manufacturer\'s pin, fully engaged, within the marked rated load. Makeshift fasteners formed from bolts aren\'t used with chain slings either.',
          cite: '1926.251(b)(3)',
          narration: 'The bolt fits, and Ray says run it. What\'s your call?' },

        { type: 'callout', variant: 'tip', title: 'Coach it, don\'t just call it',
          body: 'When you send rigging back, give the reason in one sentence: "A bolt isn\'t rated as a pin." Dee learns the rule, Ray hears it without losing face, and next time she brings you the shackle before anyone asks.',
          narration: 'When I send rigging back, I give the reason in one sentence. A bolt isn\'t rated as a pin. Dee learns the rule, Ray hears it without losing face, and next time she brings me the shackle before anyone asks.' },

        { type: 'match', id: 'm3-shackle-tag', title: 'Tag the shackle diagram',
          src: 'assets/art/dg-shackle-load.svg', alt: 'Two screw-pin shackles: left loaded in line with the body, right loaded at an angle to the side.',
          targets: [
            { id: 'pin', x: 23, y: 31 },
            { id: 'bow', x: 25, y: 52 },
            { id: 'inline', x: 25, y: 78 },
            { id: 'side', x: 84, y: 74 }
          ],
          tags: [
            { text: 'Maker\'s pin, fully engaged', target: 'pin', fb: 'Only the manufacturer\'s pin. Screw pins all the way home.' },
            { text: 'Body (bow): check for bends and wear', target: 'bow', fb: 'A bent or stretched body means remove. <cite>ASME B30.26</cite>' },
            { text: 'In-line pull: full rated load', target: 'inline', fb: 'Loaded in line with the body, you get the marked rating.' },
            { text: 'Side load: reduce (45° ≈ 70 %, 90° ≈ 50 %)', target: 'side', fb: 'Per Crosby guidance for screw-pin and bolt-type shackles. Never side-load a round-pin shackle. Check the maker\'s table.' }
          ],
          narration: 'Tag the shackle diagram. Drag each label to the part it describes.',
          sb: { visual: 'dg-shackle-load.svg with four drop zones.', search: 'shackle side loading diagram', build: 'Storyline drag-and-drop: 4 drag items, 4 drop targets, per-tag feedback. Rise alt: Labeled graphic with 4 markers.' } },

        { type: 'accordion', items: [
          { title: 'Shackle side loading', body: 'In line: 100 %. At 45°: about 70 %. At 90°: about 50 % (Crosby guidance, screw-pin and bolt-type). Round-pin shackles: never side-load. Use the current catalog for your shackle.' },
          { title: 'Shoulder eyebolts', body: 'Seat the shoulder flush. Load in the plane of the eye. Angled pulls cut the rating: 45° ≈ 30 %, 90° ≈ 25 % (Crosby guidance). Pack washers to line the eye up, per the maker.' },
          { title: 'Plain (non-shoulder) eyebolts', body: 'Straight, in-line pulls only. Any angle can bend the shank. If the pick isn\'t vertical, it\'s the wrong part.' },
          { title: 'Swivel hoist rings', body: 'They swivel and pivot so the ring lines up with the pull. Install with the maker\'s bolt and torque, and stay within the marked rating.' },
          { title: 'Every piece of hardware', body: 'Marked with maker and rated load, never loaded past it. <cite>1926.251(f)(1)</cite> Missing marking, heat damage, bends, cracks or excess wear: out. <cite>ASME B30.26</cite>' }
        ],
          narration: 'Hardware rules. Shackles lose rating when side-loaded. Shoulder eyebolts lose most of theirs at an angle. Plain eyebolts: straight pulls only. Swivel hoist rings line up with the pull, installed to the maker\'s torque. And every piece is marked and loaded within its rating.' },

        { type: 'art', src: 'assets/art/dg-eyebolt-angle.svg', alt: 'Shouldered eyebolt loaded in the plane of the eye versus out of plane; a plain shank eyebolt loaded straight only.',
          caption: 'Shoulder eyebolt: load in the plane of the eye. Plain eyebolt: straight up only.' },

        { type: 'callout', variant: 'monday', title: 'Monday',
          body: 'Pull every shackle off your rack. Any without a matching maker\'s pin, any with a bolt in it, any with no legible rating: red bin, today. That\'s your call to make. Then print the sling angle & capacity card for your hard hat.',
          narration: 'Monday. Pull every shackle off your rack. Wrong pin, a bolt, no rating: red bin, today. That\'s your call to make. Then print the capacity card.' },

        { type: 'download', title: 'Sling angle & capacity card', desc: 'Angle factors, hitch reductions, D/d and hardware angle rules on one card.',
          file: 'jobaids/sling-angle-capacity-card.html', pdf: 'jobaids/pdf/sling-angle-capacity-card.pdf' }
      ]
    }
  ],

  kc: {
    title: 'Module 3 knowledge check',
    questions: [
      { id: 'm3-kc1', question: 'A web sling\'s tag is torn off, but Dee knows it\'s a 2-inch, 2-ply sling and asks you to approve it. Your call?',
        options: [
          { text: 'Approve it once someone looks up the rating for that size', correct: false, fb: 'Rigging can\'t be used without its affixed, legible marking. Memory isn\'t a marking.' },
          { text: 'Reject it. Without a legible tag it comes out of service', correct: true, fb: 'Right. No tag, no lift. Tag it out now.' },
          { text: 'Approve it at half the usual rating', correct: false, fb: 'There is no derating for a missing tag. It\'s out.' }
        ],
        explain: 'Rigging equipment must have permanently affixed, legible identification markings and must not be used without them.',
        cite: '1926.251(a)(2)(iii)' },
      { id: 'm3-kc2', question: 'Same sling, same load. Which hitch typically gives the LOWEST rated load?',
        options: [
          { text: 'Vertical', correct: false, fb: 'Vertical is the baseline rating.' },
          { text: 'Basket with vertical legs', correct: false, fb: 'Basket with vertical legs is roughly double the vertical rating.' },
          { text: 'Choker pulled down to a sharp choke angle', correct: true, fb: 'Right. Choker is already below vertical, and a choke angle under 120° cuts it again.' }
        ],
        explain: 'Choker ratings are lower than vertical, and sharp choke angles reduce them further (for example 74 % of the choker rating at 60–89°).',
        cite: 'OSHA sling guidance (ASME B30.9)' },
      { id: 'm3-kc3', question: 'A shouldered eyebolt rated 2,400 lb straight up is pulled at 45° in the plane of the eye. About what does it hold, per Crosby guidance?',
        options: [
          { text: 'About 2,400 lb', correct: false, fb: 'The shoulder helps, but a 45° pull still cuts the rating hard.' },
          { text: 'About 1,700 lb (70 %)', correct: false, fb: '70 % at 45° is the shackle side-load figure, not the eyebolt one.' },
          { text: 'About 720 lb (30 %)', correct: true, fb: 'Right. At 45°, a shoulder eyebolt is about 30 % of its vertical rating.' }
        ],
        explain: 'Shoulder eyebolts loaded at an angle in the plane of the eye: about 30 % at 45° and 25 % at 90° of the rated load (manufacturer guidance). Plain eyebolts: in-line only.',
        cite: 'Manufacturer guidance (Crosby)' },
      { id: 'm3-kc4', question: 'You\'re checking the crew\'s wire rope rig on a steel beam. Which of these do you approve?',
        options: [
          { text: 'Tying a knot in the sling to shorten it', correct: false, fb: 'Slings are not shortened with knots or bolts.' },
          { text: 'Padding the flange edges where the sling bears', correct: true, fb: 'Right. Slings are padded or protected from sharp edges.' },
          { text: 'Pulling the sling out from under the beam once it\'s landed on it', correct: false, fb: 'Never pull a sling from under a load resting on it. Land on dunnage.' }
        ],
        explain: 'Slings are padded from sharp edges, not shortened with knots, and not pulled from under a resting load.',
        cite: '1926.251(c)(6), (c)(9), (c)(12)' }
    ]
  }
});
