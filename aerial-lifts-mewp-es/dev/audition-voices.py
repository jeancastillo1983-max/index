#!/usr/bin/env python3
"""Spanish-edition copy of tools/audition-voices.py (run: COURSE=aerial-lifts-mewp-es ~/.cache/fpcp-tts/venv/bin/python aerial-lifts-mewp-es/dev/audition-voices.py).
Voice audition pack: each character says one of their real lines in several candidate voices.
  ~/.cache/fpcp-tts/venv/bin/python tools/audition-voices.py
Output: deliverables/aerial-lifts-mewp-es/MEWP-ES_Voice-Auditions.zip (MP3s named <character>_<option>_<voice>.mp3 + README).
Pick a voice per character, put it in aerial-lifts-mewp-es/voices.json, rerun tools/build-audio.py."""
import importlib.util, json, os, subprocess, tempfile, zipfile

import sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'tools'))  # copy in <course>/dev: shared helpers live in tools/
import paths
ROOT = paths.REPO
spec = importlib.util.spec_from_file_location('ba', os.path.join(ROOT, 'tools', 'build-audio.py'))
ba = importlib.util.module_from_spec(spec); spec.loader.exec_module(ba)

# Spanish edition: native Kokoro Spanish voices (ef_dora, em_alex, em_santa) against English voices speaking with lang es.
# Option A = the voice cast in aerial-lifts-mewp-es/voices.json.
CANDIDATES = {
    'tasha':    ['ef_dora', 'af_heart', 'af_nova', 'af_bella'],
    'ray':      ['em_santa', 'em_alex', 'am_fenrir', 'am_adam'],
    'marco':    ['em_alex', 'em_santa', 'am_michael', 'am_liam'],
    'dee':      ['af_jessica', 'af_bella', 'af_heart', 'af_nova'],
    'safety':   ['am_eric', 'em_alex', 'am_michael', 'am_liam'],
    'narrator': ['am_liam', 'am_adam', 'em_alex', 'am_eric'],
    'nina':     ['af_sarah', 'af_kore', 'af_nova', 'af_nicole'],
    'vic':      ['am_onyx', 'am_fenrir', 'em_santa', 'am_puck'],
    'owen':     ['am_echo', 'am_puck', 'am_adam', 'am_michael'],
}
LINES = {   # sample MEWP lines in Spanish, in each character's voice
    'tasha':    "Soy Tasha, líder de cuadrilla aquí en Riverside. La plataforma elevadora no es el peligro: el peligro es el día. El terreno, las líneas eléctricas y la prisa. Hoy aprendemos a revisarla, planearla y bajar a salvo.",
    'ray':      "Veintiocho años subiéndome a estas máquinas. ¿Inspección previa al uso? Claro que sí. La última vez que alguien se la saltó, la pluma se quedó trabada a cuarenta pies.",
    'marco':    "El vidrio tiene que estar moviéndose a las ocho. Pero si la evaluación de riesgos dice que el terreno no aguanta, me lo dicen ahora, no a medio día.",
    'dee':      "¿Me amarro al barandal o al punto de anclaje de la plataforma? En la de tijera nadie se amarra, pero en el elevador de pluma sí. Quiero estar segura.",
    'safety':   "Nadie opera una plataforma elevadora hasta que yo firme su evaluación práctica y lo hayan familiarizado con ese modelo. El curso es la teoría; la máquina se aprende en la máquina.",
    'narrator': "El capataz del subcontratista mueve la máquina con la canasta arriba, sin revisar la pendiente. Treinta segundos después, la alarma de inclinación empieza a sonar.",
    'nina':     "Mi cuadrilla de vidriería sube a las siete. Dos personas y un panel de vidrio: revisa la capacidad de la plataforma antes de cargar. Si no da, hacemos dos viajes.",
    'vic':      "Esa línea está energizada. Diez pies de distancia, como mínimo, y alguien en el suelo que no haga nada más que vigilarla. Sin excusas.",
    'owen':     "Diferente modelo, diferentes controles. Aquí está el interruptor de habilitación, aquí el paro de emergencia y aquí la válvula de descenso de emergencia en la base.",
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
