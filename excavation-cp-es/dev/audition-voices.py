#!/usr/bin/env python3
"""Spanish-edition copy of tools/audition-voices.py (run: COURSE=excavation-cp-es ~/.cache/fpcp-tts/venv/bin/python excavation-cp-es/dev/audition-voices.py).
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

# Spanish edition: native Kokoro Spanish voices (ef_dora, em_alex, em_santa) against English voices speaking with lang es-419 (Latin-American).
# Option A = the voice cast in excavation-cp-es/voices.json.
CANDIDATES = {
    'tasha': ['ef_dora', 'af_heart', 'af_nicole', 'af_kore'],
    'ray':   ['em_santa', 'am_fenrir', 'am_puck', 'am_echo'],
    'marco': ['am_michael', 'em_alex', 'am_eric', 'am_adam'],
    'dee':   ['af_jessica', 'af_bella', 'af_nova', 'af_sky'],
    'wes':   ['am_onyx', 'am_adam', 'am_fenrir', 'em_santa'],
    'nina':  ['af_kore', 'af_sarah', 'af_aoede', 'af_river'],
}
LINES = {   # real lines from the Spanish course (m3, m4, m2, m1+m8, m1 story, m3)
    'tasha': 'Mi primera semana como persona competente, llegué a una zanja donde las marcas amarillas se acababan en la banqueta. La compañía de gas había marcado su acometida. ¿La tubería principal en la calle? Nadie había revisado el ticket.',
    'ray': 'Son seis pies y medio de arcilla buena y van a estar ahí veinte minutos. La caja está del otro lado de la obra. Nunca hemos tenido un derrumbe.',
    'marco': 'Tasha, la caja está puesta y las paredes se veían muy bien ayer. Sáltate la revisión esta mañana. Mete a la cuadrilla de Nina para que estemos tendiendo tubo cuando llegue el camión.',
    'dee': 'Ray, ¿quieres que baje a revisar el nivel de ese primer tubo? Entonces, ¿necesitamos la caja o no?',
    'wes': 'Hace quince años. Línea de agua en un fraccionamiento. Siete pies, la mejor arcilla que he excavado. Paredes como cortadas con cuchillo. Teníamos una caja en la obra. Nadie quiso esperarla.',
    'nina': 'El corte con sierra es de 12 pies de ancho. Vamos a bajar 11. El asfalto va a quedar colgando sobre el borde cuando estemos abajo.',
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
