#!/usr/bin/env python3
"""Voice audition pack: each character says one of their real lines in several candidate voices.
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
    'bev':   ['af_sarah', 'af_nicole', 'af_kore', 'af_aoede'],
    'andre': ['am_onyx', 'am_adam', 'am_michael', 'am_eric'],
    'nico':  ['am_echo', 'am_puck', 'am_liam', 'am_adam'],
    'dee':   ['af_bella', 'af_sky', 'af_nova', 'af_jessica'],
    'marco': ['am_michael', 'am_eric', 'am_liam', 'am_puck'],
}
LINES = {
    'tasha': "Every pick, every time. Know the weight, rig it right, give the operator one clear voice, and keep everybody out from under the load.",
    'ray':   "Just swing it over them. It's up for a second. I've done it a hundred times.",
    'bev':   "I can't see what you see down there. Give me one clear voice, and I'll put it anywhere you want.",
    'andre': "My card's from a third-party evaluator. Option 1. It goes with me to any employer.",
    'nico':  "Bring it to me slow. Tag lines on both ends. I need it controlled, not close enough.",
    'dee':   "I've got the tag line. I'm outside the fall zone, and I'm not touching it until it's at waist height.",
    'marco': "The unit has to be on the curb by noon or the mechanical sub loses a day. What do you need from me to make that happen safely?",
}

def main():
    from kokoro_onnx import Kokoro
    import soundfile as sf
    cf = os.path.join(paths.CD, 'voices.json')
    cast = json.load(open(cf if os.path.exists(cf) else os.path.join(ROOT, 'tools', 'voices.json')))
    kok = Kokoro(ba.MODEL, ba.VOICES)
    out_dir = os.path.join(paths.DIST, 'voice-auditions'); os.makedirs(out_dir, exist_ok=True)
    files, lines = [], ['Voice auditions — Rigging & Signal Person', '',
                        'Each character reads one real line in four candidate voices. Option A is the voice used in the course now.',
                        'To change a voice: edit rigging-signal-person/voices.json (voice name shown in the file name) and rerun tools/build-audio.py.', '']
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
