"""Render every Chinese lesson of the given atlases (or atlas/course) and list stray * and ** left in the page,
and any PHP warning. Usage, from anywhere:  python3 tools/zhstray.py earth/hydrology biology ..."""
import concurrent.futures as cf, glob, html, os, re, subprocess, sys
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
L=[]
for a in sys.argv[1:]:
    L+=[(a.partition('/')[0],*f.split('/')[-2:]) for f in sorted(glob.glob(f'{ROOT}/{a.partition("/")[0]}/content/zh/{a.partition("/")[2] or "*"}/*.md'))]
def one(x):
    a,c,f=x
    try:
        p=subprocess.run(['php','-r','chdir($argv[1]);$_GET=["lang"=>"zh","c"=>$argv[2],"l"=>$argv[3]];$_SERVER["SCRIPT_NAME"]="/a/$argv[1]/lesson.php";$_SERVER["REQUEST_URI"]="/a/$argv[1]/lesson.php";require "lesson.php";',a,c,f[:-3]],cwd=ROOT,capture_output=True,timeout=120);t=p.stdout.decode()
        if len(t)<3000 or re.search(r'(Warning|Fatal error|Notice|Deprecated)</?b?>?:',t):return x,['PHP '+t[:150]]
    except Exception as e:return x,['FETCH '+str(e)]
    m=re.search(r'<article.*</article>|<main.*</main>',t,re.S);t=m.group(0) if m else t
    t=re.sub(r'<(pre|code|script|style|svg|textarea|annotation)\b.*?</\1>',' ',t,flags=re.S)
    t=re.sub(r'<(span|div)[^>]*class="[^"]*(math|katex)[^"]*".*?</\1>',' ',t,flags=re.S)
    t=re.sub(r'data-[\w-]+="[^"]*"','',t)
    t=re.sub(r'</(p|li|td|th|h\d|div)>','\n',t);t=html.unescape(re.sub(r'<[^>]+>','',t))
    return x,[t[max(0,m.start()-15):m.end()+15].replace('\n',' ') for m in re.finditer(r'\*\*|(?<![\w*])\*[^*\n]{1,40}\*',t)]
n=k=0
with cf.ThreadPoolExecutor(8) as ex:
    for x,r in ex.map(one,L):
        n+=1
        if r:k+=1;print('/'.join(x),len(r),r)
print(n,'pages',k,'with stray marks')
