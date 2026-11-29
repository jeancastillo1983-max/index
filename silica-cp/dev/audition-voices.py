#!/usr/bin/env python3
"""Voice audition pack: each character says one of their real lines in several candidate voices.
  COURSE=silica-cp ~/.cache/fpcp-tts/venv/bin/python silica-cp/dev/audition-voices.py
Output: deliverables/FallProtection-CP_Voice-Auditions.zip (MP3s named <character>_<option>_<voice>.mp3 + README).
Pick a voice per character, put it in silica-cp/voices.json, rerun tools/build-audio.py."""
import importlib.util, json, os, subprocess, tempfile, zipfile

import sys; sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'tools')))
os.environ.setdefault('COURSE', 'silica-cp')
import paths
ROOT = paths.REPO
spec = importlib.util.spec_from_file_location('ba', os.path.join(ROOT, 'tools', 'build-audio.py'))
ba = importlib.util.module_from_spec(spec); spec.loader.exec_module(ba)

CANDIDATES = {
    'tasha':    ['af_heart', 'af_bella', 'af_sarah', 'af_nicole'],
    'ray':      ['am_fenrir', 'am_onyx', 'am_eric', 'am_liam'],
    'marco':    ['am_michael', 'am_eric', 'am_liam', 'am_puck'],
    'dee':      ['af_bella', 'af_sky', 'af_nova', 'af_jessica'],
    'safety':   ['am_eric', 'am_michael', 'am_liam', 'am_echo'],
    'sal':      ['am_onyx', 'am_fenrir', 'am_echo', 'am_puck'],
    'wes':      ['am_adam', 'am_liam', 'am_eric', 'am_michael'],
    'narrator': ['am_liam', 'am_echo', 'am_eric', 'am_puck'],
}
LINES = {
    'tasha':    "The dust you can see isn't the dust that hurts you. It's the stuff hanging in the air after the cloud settles. My job is to make sure the plan we wrote is the plan we're actually running.",
    'ray':      "I've been cutting concrete dry for twenty-eight years and I never had a problem. Okay, I cough on the stairs. That's just getting old.",
    'marco':    "The owner's clinic is open next door, and the flooring sub needs this slab ground by Thursday. Tell me what it takes to do both.",
    'dee':      "Ray told me to sweep up behind the saw. Nobody said anything about the broom. Should I be wetting it down first?",
    'safety':   "The written exposure control plan lists every task, the controls, the respirator, and how we keep other trades out of the dust. If the site changes, the plan changes.",
    'sal':      "If you can see dust on my blade, my water's off. Fix the water, then cut. That's how I've stayed out of the doctor's office for twenty years.",
    'wes':      "Water wrecks my moisture numbers, and I'm out of days. Just let my guys grind it dry this afternoon and we'll be out of your hair.",
    'narrator': "Silica dust comes from cutting, drilling and grinding concrete, brick and stone. The particles that do the damage are too small to see.",
}

def main():
    from kokoro_onnx import Kokoro
    import soundfile as sf
    cf = os.path.join(paths.CD, 'voices.json')
    cast = json.load(open(cf if os.path.exists(cf) else os.path.join(ROOT, 'tools', 'voices.json')))
    kok = Kokoro(ba.MODEL, ba.VOICES)
    out_dir = os.path.join(paths.DIST, 'voice-auditions'); os.makedirs(out_dir, exist_ok=True)
    files, lines = [], ['Voice auditions — Silica Competent Person', '',
                        'Each character reads one real line in four candidate voices. Option A is the voice used in the course now.',
                        'To change a voice: edit silica-cp/voices.json (voice name shown in the file name) and rerun tools/build-audio.py.', '']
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
