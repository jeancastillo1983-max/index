#!/usr/bin/env python3
"""Spanish-edition copy of tools/audition-voices.py (run: COURSE=ladders-stairways-es ~/.cache/fpcp-tts/venv/bin/python ladders-stairways-es/dev/audition-voices.py).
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
spec2 = importlib.util.spec_from_file_location('baes', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'build-audio-es.py'))
baes = importlib.util.module_from_spec(spec2); spec2.loader.exec_module(baes); baes.patch_kokoro()

# Spanish edition: native Kokoro Spanish voices (ef_dora, em_alex, em_santa) against English voices speaking Spanish (lang es-419).
# Option A = the voice cast in ladders-stairways-es/voices.json. Spoken-form rules (1:4, times, Tipo IA…) from dev/build-audio-es.py.
CANDIDATES = {
    'tasha': ['ef_dora', 'af_heart', 'af_bella', 'af_nicole'],
    'ray':   ['em_santa', 'em_alex', 'am_fenrir', 'am_onyx'],
    'marco': ['em_alex', 'em_santa', 'am_michael', 'am_eric'],
    'dee':   ['af_jessica', 'af_bella', 'af_nova', 'af_heart'],
    'nate':  ['am_michael', 'am_puck', 'am_echo', 'am_eric'],
    'rosa':  ['af_sarah', 'af_nicole', 'af_kore', 'af_aoede'],
}
LINES = {   # real lines from the Spanish course (m1, m2, m4, m3, m1, m3)
    'tasha': "Bienvenido otra vez a Riverside. Soy Tasha, la persona competente de esta obra. Las escaleras son lo más común en la obra. Justo por eso lastiman a la gente.",
    'ray':   "El concreto entra la semana que viene. Todo el mundo ha pisado esas bandejas desde el martes. Nadie se ha lastimado.",
    'marco': "El inspector del techo viene a las diez. La única forma de subir es la escalera de gato a la escotilla. ¿Esa cosa cumple, o necesito una jaula?",
    'dee':   "Traía una caja de conexiones en una mano. Pensé que con una mano bastaba. Luego la bota se me atoró en el peldaño.",
    'nate':  "La entrega de tablaroca es a las 7:05. Tengo catorce tablaroqueros y los seis electricistas de Rosa subiendo al entrepiso. Una escalera. Que se turnen.",
    'rosa':  "No me importa qué tan lejos esté de las barras. Si el tablero está sin tapa, el aluminio se queda en el pasillo.",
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
