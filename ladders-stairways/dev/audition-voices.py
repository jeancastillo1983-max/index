#!/usr/bin/env python3
"""Voice audition pack: each character says one of their real lines in several candidate voices.
  COURSE=ladders-stairways ~/.cache/fpcp-tts/venv/bin/python ladders-stairways/dev/audition-voices.py (course copy of tools/audition-voices.py)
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
    'nate':  ['am_onyx', 'am_echo', 'am_adam', 'am_eric'],
    'rosa':  ['af_sarah', 'af_nicole', 'af_kore', 'af_aoede'],
}
LINES = {
    'tasha': "Before anybody climbs, I want the ladder a foot out for every four feet up, three feet past the landing, and tied off at the top. Takes two minutes. Falling takes less.",
    'ray':   "I've used a stepladder folded up against a wall my whole life. Twenty-eight years. Never once had a problem.",
    'marco': "Stair two gets its concrete next week. Until then, what do I tell forty people who need to get to level three?",
    'dee':   "It's one box of fittings. I can hold it with one hand and climb with the other. It's like eight feet.",
    'nate':  "We've got fourteen guys and one ladder to the mezzanine. They'll take turns. It's fine, we do it every job.",
    'rosa':  "That panel is live. Get the aluminum ladder out of here and bring me the fiberglass one. I'm not asking.",
}

def main():
    from kokoro_onnx import Kokoro
    import soundfile as sf
    cf = os.path.join(paths.CD, 'voices.json')
    cast = json.load(open(cf if os.path.exists(cf) else os.path.join(ROOT, 'tools', 'voices.json')))
    kok = Kokoro(ba.MODEL, ba.VOICES)
    out_dir = os.path.join(paths.DIST, 'voice-auditions'); os.makedirs(out_dir, exist_ok=True)
    files, lines = [], ['Voice auditions — Fall Protection Competent Person', '',
                        'Each character reads one real line in four candidate voices. Option A is the voice used in the course now.',
                        'To change a voice: edit tools/voices.json (voice name shown in the file name) and rerun tools/build-audio.py.', '']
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
