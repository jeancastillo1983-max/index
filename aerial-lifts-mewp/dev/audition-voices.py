#!/usr/bin/env python3
"""(Course copy for aerial-lifts-mewp: CANDIDATES/LINES recast for this crew.)
Run: COURSE=aerial-lifts-mewp ~/.cache/fpcp-tts/venv/bin/python aerial-lifts-mewp/dev/audition-voices.py
Voice audition pack: each character says one of their real lines in several candidate voices.
  ~/.cache/fpcp-tts/venv/bin/python tools/audition-voices.py
Output: deliverables/FallProtection-CP_Voice-Auditions.zip (MP3s named <character>_<option>_<voice>.mp3 + README).
Pick a voice per character, put it in tools/voices.json, rerun tools/build-audio.py."""
import importlib.util, json, os, subprocess, tempfile, zipfile

import sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'tools'))
import paths
ROOT = paths.REPO
spec = importlib.util.spec_from_file_location('ba', os.path.join(ROOT, 'tools', 'build-audio.py'))
ba = importlib.util.module_from_spec(spec); spec.loader.exec_module(ba)

CANDIDATES = {
    'tasha': ['af_heart', 'af_bella', 'af_sarah', 'af_nicole'],
    'ray':   ['am_fenrir', 'am_onyx', 'am_eric', 'am_liam'],
    'marco': ['am_michael', 'am_eric', 'am_liam', 'am_puck'],
    'dee':   ['af_bella', 'af_sky', 'af_nova', 'af_jessica'],
    'nina':  ['af_sarah', 'af_nicole', 'af_kore', 'af_aoede'],
    'vic':   ['am_onyx', 'am_adam', 'am_fenrir', 'am_eric'],
    'owen':  ['am_echo', 'am_puck', 'am_liam', 'am_michael'],
    'safety': ['am_eric', 'am_michael', 'am_liam', 'am_adam'],
}
LINES = {
    'tasha': "Before anybody goes up, we know three things: the machine passed its walkaround, the ground will hold it, and how we get you down if it quits.",
    'ray':   "I clip to the steel because it's stronger than that little ring. I've run these lifts twenty-eight years.",
    'marco': "Glazing is the critical path. If the north wall isn't closed in before the freeze, we lose a month. What do you need to make it safe today?",
    'dee':   "I only had the two-minute walk-through on the scissor. I didn't even know where the emergency lowering was.",
    'nina':  "That unit weighs two hundred eighty pounds. With two of us and the cups, we're right at the line on that platform.",
    'vic':   "That line on River Road is thirteen thousand two hundred volts. Ten feet is the floor, not the target. Keep the whole machine out of it.",
    'owen':  "Before you run this one, let me show you where everything lives: manual box, emergency stop, ground controls, and the manual lowering valve.",
    'safety': "Passing the course is step one. You run a lift on this site after the practical evaluation and the familiarization on that model are signed.",
}

def main():
    from kokoro_onnx import Kokoro
    import soundfile as sf
    cf = os.path.join(paths.CD, 'voices.json')
    cast = json.load(open(cf if os.path.exists(cf) else os.path.join(ROOT, 'tools', 'voices.json')))
    kok = Kokoro(ba.MODEL, ba.VOICES)
    out_dir = os.path.join(paths.DIST, 'voice-auditions'); os.makedirs(out_dir, exist_ok=True)
    files, lines = [], ['Voice auditions — Aerial Lifts & MEWPs: Operator and Occupant Safety', '',
                        'Each character reads one real line in four candidate voices. Option A is the voice used in the course now.',
                        'To change a voice: edit aerial-lifts-mewp/voices.json (voice name shown in the file name) and rerun tools/build-audio.py.', '']
    for who, voices in CANDIDATES.items():
        speed = float(cast[who]['speed'])
        lines.append(f"{who.capitalize()} — {cast[who].get('note', '')}")
        for i, v in enumerate(voices):
            name = f"{who}_{chr(65 + i)}_{v}.mp3"
            samples, sr = kok.create(ba.spoken(LINES[who]), voice=v, speed=speed, lang='en-us')
            with tempfile.NamedTemporaryFile(suffix='.wav', delete=False) as t:
                sf.write(t.name, samples, sr)
            subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', t.name, '-ac', '1', '-codec:a', 'libmp3lame', '-b:a', '64k', os.path.join(out_dir, name)], check=True)
            os.unlink(t.name); files.append(name)
            lines.append(f"  {chr(65 + i)}. {v}{'  (current)' if v == cast[who]['voice'] else ''}")
        lines.append('')
    open(os.path.join(out_dir, 'README.txt'), 'w').write('\n'.join(lines))
    os.makedirs(paths.DELIV, exist_ok=True)
    dest = os.path.join(paths.DELIV, f'{paths.prefix()}_Voice-Auditions.zip')
    with zipfile.ZipFile(dest, 'w', zipfile.ZIP_DEFLATED) as z:
        for f in files + ['README.txt']:
            z.write(os.path.join(out_dir, f), f)
    print(f'{len(files)} audition clips → {os.path.relpath(dest, ROOT)}')

if __name__ == '__main__':
    main()
