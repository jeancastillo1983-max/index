#!/usr/bin/env python3
"""Removes duplicate attributes in course SVGs (the scene-gen helpers add stroke/stroke-width defaults and
generators sometimes append overrides). Keeps the LAST value of each attribute, so overrides win.
Run after any art generator:  python3 aerial-lifts-mewp/dev/fix-svg.py"""
import re, os, glob, xml.dom.minidom
ART = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'art')
TAG = re.compile(r'<([A-Za-z][\w:-]*)((?:\s+[\w:-]+="[^"]*")+)\s*(/?)>')
ATTR = re.compile(r'([\w:-]+)="([^"]*)"')
def fix_tag(m):
    seen = {}
    for k, v in ATTR.findall(m.group(2)): seen.pop(k, None); seen[k] = v
    return '<%s %s%s>' % (m.group(1), ' '.join('%s="%s"' % kv for kv in seen.items()), m.group(3))
for f in sorted(glob.glob(os.path.join(ART, '*.svg'))):
    s = open(f).read()
    try: xml.dom.minidom.parseString(s); continue
    except Exception: pass
    s2 = TAG.sub(fix_tag, s)
    xml.dom.minidom.parseString(s2)
    open(f, 'w').write(s2); print('fixed', os.path.basename(f))
