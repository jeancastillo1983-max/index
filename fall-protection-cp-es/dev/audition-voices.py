#!/usr/bin/env python3
"""Spanish-edition copy of tools/audition-voices.py (run: COURSE=fall-protection-cp-es ~/.cache/fpcp-tts/venv/bin/python fall-protection-cp-es/dev/audition-voices.py).
Voice audition pack: each character says one of their real lines in several candidate voices.
  ~/.cache/fpcp-tts/venv/bin/python tools/audition-voices.py
Output: deliverables/FallProtection-CP_Voice-Auditions.zip (MP3s named <character>_<option>_<voice>.mp3 + README).
Pick a voice per character, put it in tools/voices.json, rerun tools/build-audio.py."""
import importlib.util, json, os, subprocess, tempfile, zipfile

import sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'tools'))  # copy in <course>/dev: shared helpers live in tools/
import paths
ROOT = paths.REPO
spec = importlib.util.spec_from_file_location('ba', os.path.join(ROOT, 'tools', 'build-audio.py'))
ba = importlib.util.module_from_spec(spec); spec.loader.exec_module(ba)

# Spanish edition: native Kokoro Spanish voices (ef_dora, em_alex, em_santa) against English voices speaking with lang es.
# Option A = the voice cast in fall-protection-cp-es/voices.json.
CANDIDATES = {
    'tasha': ['ef_dora', 'af_heart', 'af_bella', 'af_nicole'],
    'ray':   ['em_santa', 'em_alex', 'am_fenrir', 'am_onyx'],
    'marco': ['em_alex', 'em_santa', 'am_michael', 'am_eric'],
    'dee':   ['af_jessica', 'af_bella', 'af_nova', 'af_heart'],
    'luis':  ['am_puck', 'am_echo', 'em_santa', 'am_michael'],
}
LINES = {   # real lines from the Spanish course (m0, m1, m4, m5, m1)
    'tasha': "Y esa soy yo, Tasha. Líder de cuadrilla en el equipo de concreto, recién designada persona competente en esta obra. Este curso trata de tres cosas: lo que notas, lo que toleras y lo que dices cuando el programa aprieta.",
    'ray':   "Llevo veintiocho años haciendo esto. ¿Qué me va a enseñar un curso? Lo he hecho cien veces. El paquete se columpia, yo lo meto caminando. Treinta segundos.",
    'marco': "El muro cortina arranca el jueves. ¿Podemos quitar el cable del lado este y nada más amarrar a esos muchachos? El barandal les estorba y no podemos perder otro día.",
    'dee':   "Estoy bien. Estoy enganchada al anclaje de la losa, el que tiene la etiqueta. Ray dijo que aguanta cinco mil.",
    'luis':  "Hice todo lo que me dijeron. Arnés, eslinga, enganchado a un anillo en el piso. Doce pies de altura. Aun así pegué contra el concreto. Nadie me dijo nunca que la eslinga necesita espacio.",
}

def main():
    from kokoro_onnx import Kokoro
    import soundfile as sf
    cf = os.path.join(paths.CD, 'voices.json')
    cast = json.load(open(cf if os.path.exists(cf) else os.path.join(ROOT, 'tools', 'voices.json')))
    kok = Kokoro(ba.MODEL, ba.VOICES)
    out_dir = os.path.join(paths.DIST, 'voice-auditions'); os.makedirs(out_dir, exist_ok=True)
    T = paths.labels()   # README labels in the course language (tools/labels.json)
    title = subprocess.check_output(['node', '-e', "process.stdout.write(require('./tools/load-content').loadCourse({quiet:true}).COURSE.meta.title)"],
                                    cwd=ROOT, env=dict(os.environ, COURSE=paths.COURSE)).decode()
    cast_rel = os.path.relpath(cf if os.path.exists(cf) else os.path.join(ROOT, 'tools', 'voices.json'), ROOT)
    files, lines = [], [T('aud.title', title=title), '', T('aud.intro'), T('aud.howTo', cast=cast_rel), '']
    for who, voices in CANDIDATES.items():
        speed = float(cast[who]['speed'])
        lines.append(f"{who.capitalize()} — {cast[who].get('note', '')}")
        for i, v in enumerate(voices):
            name = f"{who}_{chr(65 + i)}_{v}.mp3"
            lang = cast[who].get('lang', 'en-us')   # English pronunciation fixes apply to English lines only
            samples, sr = kok.create(ba.spoken(LINES[who]) if lang == 'en-us' else LINES[who], voice=v, speed=speed, lang=lang)
            with tempfile.NamedTemporaryFile(suffix='.wav', delete=False) as t:
                sf.write(t.name, samples, sr)
            subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', t.name, '-ac', '1', '-codec:a', 'libmp3lame', '-b:a', '64k', os.path.join(out_dir, name)], check=True)
            os.unlink(t.name); files.append(name)
            lines.append(f"  {chr(65 + i)}. {v}{T('aud.current') if v == cast[who]['voice'] else ''}")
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
