#!/usr/bin/env python3
"""Spanish narration build for ladders-stairways-es.
Runs tools/build-audio.py unchanged, but first teaches Kokoro how to SAY a few written forms in Spanish
(tools/build-audio.py only rewrites English text). Captions keep the written form; only the audio changes.
  COURSE=ladders-stairways-es ~/.cache/fpcp-tts/venv/bin/python ladders-stairways-es/dev/build-audio-es.py [--force]
The same rules are used by dev/audition-voices.py."""
import importlib.util, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
os.environ.setdefault('COURSE', 'ladders-stairways-es')
sys.path.insert(0, os.path.join(ROOT, 'tools'))

ROMAN = {'IAA': 'uno doble A', 'IA': 'uno A', 'I': 'uno', 'II': 'dos', 'III': 'tres'}
NUM = {'1': 'una', '2': 'dos', '3': 'tres', '4': 'cuatro', '5': 'cinco', '6': 'seis', '7': 'siete', '8': 'ocho',
       '9': 'nueve', '10': 'diez', '11': 'once', '12': 'doce'}

def _time(m):
    h, mi, ap = m.group(1), m.group(2), (m.group(3) or '')
    part = '' if not ap else ('de la mañana' if ap.startswith('a') else ('de la tarde' if int(h) < 7 or int(h) == 12 else 'de la noche'))
    hh = NUM.get(h, h)
    mm = '' if mi == '00' else (' y media' if mi == '30' else (' y cuarto' if mi == '15' else (f' y {int(mi)}' if int(mi) < 30 else f' {int(mi)}')))
    return f"{hh}{mm} {part}".strip()

SPOKEN_ES = [
    (r'\b(\d{1,2}):(\d{2})(?:\s?(a\.\s?m\.|p\.\s?m\.))?', _time),   # 6:30 a. m. / 7:05
    (r'\b(\d)\s?:\s?(\d)\b', r'\1 a \2'),                        # 1:4 → 1 a 4
    (r'\bTipo (IAA|IA|III|II|I)\b', lambda m: 'Tipo ' + ROMAN[m.group(1)]),
    (r'\bA14\.(\d+)\b', r'A catorce punto \1'),
    (r'\b(\d+(?:\.\d+)?)\s?pulg\.?', r'\1 pulgadas'), (r'\b(\d+(?:\.\d+)?)\s?lb\b\.?', r'\1 libras'),
    (r'\bMEP\b', 'eme e pe'), (r'\bCPWR\b', 'ce pe doble u erre'), (r'\bEPP\b', 'e pe pe'), (r'\bPC\b', 'pe ce'), (r'\bN(\d)\b', r'nivel \1'),
    (r'(\d)\s?%', r'\1 por ciento'), (r'(\d)\s?×\s?(\d)', r'\1 por \2'), (r'&', ' y '), (r'±', ' más o menos '),
    (r'\bp\.\s?ej\.', 'por ejemplo'), (r'\bvs\.?', 'contra'),
]

def spoken_es(text):
    t = text
    for pat, rep in SPOKEN_ES:
        t = re.sub(pat, rep, t)
    t = t.replace('“', '"').replace('”', '"').replace('—', ', ').replace('–', ' a ')
    return re.sub(r'\s+', ' ', t).strip()

def patch_kokoro():
    import kokoro_onnx
    orig = kokoro_onnx.Kokoro.create
    def create(self, text, *a, **kw):
        if str(kw.get('lang', '')).startswith('es'):
            text = spoken_es(text)
        return orig(self, text, *a, **kw)
    kokoro_onnx.Kokoro.create = create

if __name__ == '__main__':
    patch_kokoro()
    spec = importlib.util.spec_from_file_location('ba', os.path.join(ROOT, 'tools', 'build-audio.py'))
    ba = importlib.util.module_from_spec(spec); spec.loader.exec_module(ba)
    ba.main()
