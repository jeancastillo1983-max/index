"""Which course the Python build tools work on (mirror of tools/paths.js).
Run with COURSE=<folder> for any course other than fall-protection-cp."""
import json, os, subprocess

REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
COURSE = os.environ.get('COURSE', 'fall-protection-cp')
IS_DEFAULT = COURSE == 'fall-protection-cp'
CD = os.path.join(REPO, COURSE)
DELIV = os.path.join(REPO, 'deliverables') if IS_DEFAULT else os.path.join(REPO, 'deliverables', COURSE)
DIST = os.path.join(REPO, 'dist') if IS_DEFAULT else os.path.join(REPO, 'dist', COURSE)

def prefix():
    """Deliverable file-name prefix from COURSE.meta.filePrefix (default FallProtection-CP)."""
    try:
        out = subprocess.check_output(['node', '-e', "const {loadCourse}=require('./tools/load-content');"
                                       "const m=loadCourse({quiet:true}).COURSE.meta;process.stdout.write(m.filePrefix||'FallProtection-CP')"],
                                      cwd=REPO, env=dict(os.environ, COURSE=COURSE))
        return out.decode().strip() or 'FallProtection-CP'
    except Exception:
        return 'FallProtection-CP'

def labels():
    """Deliverable labels in the course language (tools/labels.json, keyed by COURSE.meta.lang; default en).
    Returns T(key, **vars); a key missing in the language falls back to English."""
    try:
        lang = subprocess.check_output(['node', '-e', "const {loadCourse}=require('./tools/load-content');"
                                        "process.stdout.write(loadCourse({quiet:true}).COURSE.meta.lang||'en')"],
                                       cwd=REPO, env=dict(os.environ, COURSE=COURSE)).decode().strip() or 'en'
    except Exception:
        lang = 'en'
    data = json.load(open(os.path.join(REPO, 'tools', 'labels.json'), encoding='utf-8'))
    table, en = data.get(lang, {}), data['en']
    def T(key, **kw):
        s = table.get(key, en.get(key, key))
        if isinstance(s, str):
            for k, v in kw.items():
                s = s.replace('{' + k + '}', str(v))
        return s
    T.lang = lang
    return T
