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
