#!/usr/bin/env python3
"""Builds aerial-lifts-mewp/content/media.js and assets/CREDITS.md.
Images: licensed photos reused from the Fall Protection CP course (credits carried over) + crops of this
course's own illustrations (needs `COURSE=aerial-lifts-mewp node tools/render-art.js` first).
Videos: dev/videos.json (verified with YouTube oEmbed; posters already in assets/video/).
  node -e "..." > fpmedia.json  is done inside this script.
Run from the repo root: python3 aerial-lifts-mewp/dev/build-media.py"""
import json, os, shutil, subprocess
from PIL import Image
CD = 'aerial-lifts-mewp'; IMG = CD + '/assets/img/'; P = 'dist/aerial-lifts-mewp/png/art/'
fp = json.loads(subprocess.check_output(['node', '-e', "const {loadCourse}=require('./tools/load-content');process.stdout.write(JSON.stringify(loadCourse({quiet:true}).COURSE.media))"], env=dict(os.environ, COURSE='fall-protection-cp')))

def reuse(new, old, alt=None):
    e = dict(fp[old]); f = os.path.basename(e['src']); shutil.copy('fall-protection-cp/' + e['src'], IMG + f)
    e['src'] = 'assets/img/' + f
    if alt: e['alt'] = alt
    return new, e

def art(new, png, box, alt, focus='center'):
    im = Image.open(P + png + '.png').convert('RGBA'); bg = Image.new('RGBA', im.size, 'white'); bg.alpha_composite(im); im = bg.convert('RGB')
    W, H = im.size
    if box: im = im.crop(tuple(int(b * s) for b, s in zip(box, (W, H, W, H))))
    im.thumbnail((1600, 1600)); f = new.replace('img_', '').replace('_', '-') + '.jpg'; im.save(IMG + f, quality=85, optimize=True)
    return new, {'type': 'image', 'src': 'assets/img/' + f, 'alt': alt, 'credit': 'Illustration: Upchurch course art (original)',
                 'license': 'Original work for this course', 'source': 'aerial-lifts-mewp/assets/art/' + png + '.svg', 'focus': focus}

M = dict([
 reuse('img_course_hero', 'img_aerial_lift', 'Row of telescopic and articulating boom lifts parked on a jobsite, ready for the day.'),
 reuse('img_boom_lift', 'img_aerial_lift', 'Boom lifts lined up on a jobsite: telescopic and articulating booms with their platforms stowed.'),
 reuse('img_m2_hero', 'img_aerial_lift', 'Different boom lifts side by side: same job, different groups and types.'),
 reuse('img_m1_hero', 'img_steel_frame', 'Multi-story steel-frame hospital under construction with a boom lift working at the face.'),
 reuse('img_m0_hero', 'img_toolbox_talk'),
 reuse('img_toolbox_talk', 'img_toolbox_talk'),
 reuse('img_m5_hero', 'img_training_harness'),
 reuse('img_harness', 'img_harness'),
 reuse('img_skylight', 'img_skylight'),
 reuse('img_m9_hero', 'img_m9_hero'),
 reuse('img_exam_hero', 'img_exam_hero'),
 art('img_m3_hero', 'scene-boom-inspect', (0.2, 0.25, 1, 1), 'Illustration: a boom lift parked on the north lot for its pre-start walkaround.'),
 art('img_inspection', 'scene-scissor-inspect', None, 'Illustration: two workers walk around a scissor lift before the shift.'),
 art('img_m4_hero', 'scene-northlot', None, 'Illustration: boom lifts on the sloped north lot at Riverside, a power line along the road.'),
 art('img_curtain_wall', 'scene-northlot', (0.35, 0.05, 1, 0.75), 'Illustration: glaziers in boom baskets setting curtain-wall units on the north face.'),
 art('img_glazing', 'scene-northlot', (0.7, 0.0, 1, 0.33), 'Illustration: a glass unit loaded on a boom platform, crew clipped to the platform anchor.'),
 art('img_power_lines', 'scene-northlot', (0, 0.05, 0.45, 0.8), 'Illustration: a boom basket near the energized line on River Road.'),
 art('img_parking_lot', 'scene-northlot', (0, 0.55, 0.75, 1), 'Illustration: the north parking lot sloping toward River Road, soft fill behind the new curb.'),
 art('img_ground_mats', 'scene-northlot', (0.1, 0.65, 0.6, 1), 'Illustration: a boom lift wheel at the edge of soft fill, where mats or a new spot are needed.'),
 art('img_wind_flag', 'scene-northlot', (0.75, 0, 1, 0.3), 'Illustration: a windsock standing straight out above the curtain-wall work.'),
 art('img_m6_hero', 'scene-atrium', None, 'Illustration: scissor lifts working under ductwork and the sprinkler main in the Riverside atrium.'),
 art('img_atrium_mep', 'scene-atrium', (0, 0, 0.6, 0.75), 'Illustration: MEP rough-in from scissor lifts under ducts and joists.'),
 art('img_scissor_indoor', 'scene-atrium', (0.2, 0.1, 0.85, 1), 'Illustration: electric slab scissors in the atrium.'),
 art('img_m7_hero', 'm7-clearance', None, 'Illustration: a boom lift kept outside the 10-ft zone around an energized line.'),
 art('img_m8_hero', 'm8-ground-controls', None, 'Illustration: a boom lift ground control panel with key switch, function enable, emergency stop and auxiliary lowering.'),
 art('img_scissor_lift', 'mewp-scissor-slab', None, 'Illustration: an electric slab scissor lift, occupant inside the guardrails.'),
 art('img_rough_terrain', 'mewp-scissor-rt', None, 'Illustration: a rough-terrain scissor lift.'),
 art('img_vertical_mast', 'mewp-mast-sp', None, 'Illustration: a self-propelled vertical mast lift.'),
 art('img_boom_articulating', 'mewp-boom-artic', None, 'Illustration: an articulating boom lift, occupant in harness clipped to the platform.'),
 art('img_lanyard_platform', 'm5-anchor-platform', None, 'Illustration: a worker in a boom basket with a short lanyard clipped to the platform anchor.'),
])
M.update(json.load(open(os.path.join(CD, 'dev', 'videos.json'))))
body = '\n'.join(f'  {k}: {json.dumps(v, ensure_ascii=False)},' for k, v in sorted(M.items())).rstrip(',')
open(CD + '/content/media.js', 'w').write('''/* ==========================================================================
   MEDIA registry — Aerial Lifts & MEWPs. GENERATED by dev/build-media.py.
   Images: licensed photos reused from the Fall Protection CP course (public domain U.S. Government, CC0,
   Pexels License; credits carried over) and crops of this course's original illustrations.
   Videos: YouTube embeds only, verified via oEmbed; posters are YouTube thumbnails or a course title card
   (no people) where the thumbnail showed incomplete PPE. Credits: assets/CREDITS.md.
   ========================================================================== */
COURSE.addMedia({
''' + body + '\n});\n')
L = ['# Credits — Aerial Lifts & MEWPs: Operator and Occupant Safety', '',
     'Characters, scenes, equipment drawings and diagrams are original illustrations made for this course.', '',
     '## Photos', '', '| Id | File | Credit | License | Source |', '|---|---|---|---|---|']
L += [f"| {k} | {v['src']} | {v['credit']} | {v['license']} | {v['source']} |" for k, v in sorted(M.items()) if v['type'] == 'image' and 'course art' not in v['credit']]
L += ['', '## Images cropped from course illustrations', ''] + [f"- {k}: {v['src']} (from {v['source']})" for k, v in sorted(M.items()) if v['type'] == 'image' and 'course art' in v['credit']]
L += ['', '## Videos (embedded from YouTube, not downloaded; verified with the oEmbed endpoint)', '', '| Id | Title | Channel | URL | Poster |', '|---|---|---|---|---|']
L += [f"| {k} | {v['title']} | {v['channel']} | {v['url']} | {'course title card' if v.get('posterNote') else 'YouTube thumbnail'} |" for k, v in sorted(M.items()) if v['type'] == 'video']
open(CD + '/assets/CREDITS.md', 'w').write('\n'.join(L) + '\n')
print(len(M), 'media entries')
