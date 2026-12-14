#!/usr/bin/env python3
"""Readability check for Chinese lessons: finds word-for-word translation that the structural checks miss.

Natural textbook Chinese has about 4-5 % 的 among its Chinese characters. Word-for-word output has far more,
and doubled 的的, and participles as 着 ("知道着", "打破着"). Usage, from the repository root:

    python3 tools/zhquality.py [atlas[/course] ...]      (default: every atlas; exit status 1 if a page fails)
"""
import glob, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MAX_DE = 8.0      # % of Chinese characters
MAX_DOUBLE = 6    # 的的 is legitimate now and then (目的的, 标的的)
bad = n = 0
for a in sys.argv[1:] or ['*']:
    atlas, _, course = a.partition('/')
    for f in sorted(glob.glob(f'{ROOT}/{atlas}/content/zh/{course or "*"}/*.md') + glob.glob(f'{ROOT}/{atlas}/content/zh/{course or "*"}/course.json')):
        t = open(f, encoding='utf8').read()
        t = re.sub(r'```.*?```|\$\$.*?\$\$|\$[^$]*\$|`[^`]*`', '', t, flags=re.S)
        h = len(re.findall('[一-鿿]', t))
        if h < 200:
            continue
        n += 1
        de, dd = 100 * t.count('的') / h, len(re.findall('(?<![目标])的的', t))
        if de > MAX_DE or dd > MAX_DOUBLE:
            bad += 1
            print(f'{os.path.relpath(f, ROOT)}: 的 {de:.1f} %, 的的 ×{dd}')
print(f'{n} files, {bad} need rewriting')
sys.exit(1 if bad else 0)
