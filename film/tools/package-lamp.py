#!/usr/bin/env python3
"""Bundle the same editor and artwork as the atlas in a local, bilingual kit."""
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED
import json, re, subprocess

root = Path(__file__).resolve().parents[1]
target = root / 'assets/video/last-lamp-kit.zip'
source = root / 'assets/js/last-lamp.js'
js = source.read_text()
counts = json.loads(re.search(r'const durations = (\[[\d,]+\]);',js)[1])
assert sum(counts) == 576 and len(counts) == 6
approved = {'title':'The Last Lamp','version':1,'fps':24,'frames':sum(counts),'shots':[
    {'id':letter,'frames':n,'inclusiveIn':sum(counts[:i]),'exclusiveOut':sum(counts[:i+1])}
    for i,(letter,n) in enumerate(zip('ABCDEF',counts))]}

def page(lang):
    script = '$_GET["lang"]="'+lang+'"; $_SERVER["SCRIPT_NAME"]="/workshop.php"; require "workshop.php";'
    html = subprocess.check_output(['php','-r',script],text=True,cwd=root)
    html = html[html.index('<header class="lamp-heading">'):]
    html = html[:html.index('</script>')+9]
    alt,link = ('English','index.html') if lang=='zh' else ('简体中文','zh.html')
    title = '最后一盏灯' if lang=='zh' else 'The Last Lamp'
    html = re.sub(r'<div class="lamp-actions">.*?</div>', f'<a class="w-btn" href="{link}">{alt}</a>',html,flags=re.S)
    html = re.sub(r'<noscript>.*?</noscript>|<a href="(?:lesson|course)\.php[^>]*>.*?</a>','',html)
    assert 'php?' not in html and 'lamp-data' in html
    return f"""<!doctype html>
<html lang="{lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<link rel="stylesheet" href="editor.css">
</head>
<body>
<div class="wrap lamp">
{html}
<script src="editor-core.js"></script>
<script src="last-lamp.js"></script>
<script src="workshop.js"></script>
</body></html>
"""

# Include only the DOM and JSON helpers. The rest of the atlas is not needed.
core = (root / 'assets/js/core.js').read_text()
helper = "const MA = {zh:document.documentElement.lang==='zh'};\n"
helper += re.search(r'  MA.el = .*?  MA.el.svg = .*?;\n',core,re.S)[0]
helper += re.search(r'  MA.data = .*?\n  };\n',core,re.S)[0]
css = '\n'.join((root / ('assets/css/'+f+'.css')).read_text() for f in ['film','workshop'])
files = {
    'index.html':page('en'),'zh.html':page('zh'),
    'last-lamp.js':js,'editor-core.js':helper,'editor.css':css,
    'workshop.js':(root / 'assets/js/workshop.js').read_text(),
    'render-lamp.js':(root / 'tools/render-lamp.js').read_text(),
    'README.md':(root / 'tools/LAMP.md').read_text(),
    'approved.json':json.dumps(approved,ensure_ascii=False,indent=2)+'\n'
}
temp = target.with_suffix('.tmp')
with ZipFile(temp,'w') as z:
    for name,contents in sorted(files.items()):
        info = ZipInfo(name)
        info.external_attr = 0o100644 << 16
        z.writestr(info, contents, compress_type=ZIP_DEFLATED, compresslevel=9)
temp.replace(target)
print(target, target.stat().st_size, 'bytes')
