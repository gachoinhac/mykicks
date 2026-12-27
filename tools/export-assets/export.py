"""Exports the modular assets: python3 tools/export-assets/export.py [output folder]. Needs Playwright and the client's node_modules.
It starts a Vite dev server and a small saver, and stops both when done."""
import base64,http.server,math,os,subprocess,sys,threading,time,urllib.request
from playwright.sync_api import sync_playwright
HERE=os.path.dirname(os.path.abspath(__file__));ROOT=os.path.dirname(os.path.dirname(HERE))
OUT=os.path.abspath(sys.argv[1] if len(sys.argv)>1 else os.path.join(ROOT,'mykicks_assets'))
class Saver(http.server.BaseHTTPRequestHandler):
    def reply(s,code):
        s.send_response(code);s.send_header('Access-Control-Allow-Origin','*');s.send_header('Access-Control-Allow-Headers','*');s.end_headers()
    def do_OPTIONS(s): s.reply(204)
    def do_POST(s):
        body=s.rfile.read(int(s.headers['Content-Length']));path=os.path.abspath(os.path.join(OUT,s.path.lstrip('/')))
        if not path.startswith(OUT+os.sep): return s.reply(403)
        if not os.path.basename(path).startswith('_tmp'):
            os.makedirs(os.path.dirname(path),exist_ok=True)
            with open(path,'wb') as f: f.write(base64.b64decode(body.split(b',',1)[1]) if body.startswith(b'data:') else body)
        s.reply(200)
    def log_message(s,*a): pass
# Limbs and widths of the sculpted spectators, in sheet pixels of 5 mm.
sys.path.insert(0,os.path.join(ROOT,'tools','heads'))
from wardrobe import wardrobe
def limbs(one):
    out={}
    for arm in one['arms']:
        a=arm['arm'];s=arm['sleeve'];wrist=arm['hand'][1] if arm.get('hand') else a[-1];line=[s[0],*s[1:-1],*(p for p in a if math.dist(p,s[0])>math.dist(s[-2],s[0])),wrist]
        # The elbow is the point that lies furthest from the straight line between shoulder and wrist.
        def off(p):
            d=[w-r for w,r in zip(wrist,s[0])];e=[x-r for x,r in zip(p,s[0])];t=max(0,min(1,sum(x*y for x,y in zip(d,e))/sum(x*x for x in d)));return math.dist(e,[t*x for x in d])
        long=sum(math.dist(p,q) for p,q in zip(line,line[1:]));mid=[];run=0
        for p,q in zip(line,line[1:]):
            run+=math.dist(p,q)
            if .35<run/long<.68: mid.append(q)
        out['armL' if s[0][0]>0 else 'armR']=[s[0],max(mid or line[1:-1],key=off),wrist]
    top=one['top'];return {'arms':out,'feet':one['feet'],'wide':top['wide'],'deep':top['deep']}
MEASURES={k:limbs(v) for k,v in wardrobe.items() if v.get('arms')}
os.makedirs(OUT,exist_ok=True)
saver=http.server.ThreadingHTTPServer(('127.0.0.1',5313),Saver);threading.Thread(target=saver.serve_forever,daemon=True).start()
vite=subprocess.Popen(['node','node_modules/vite/bin/vite.js','--port','5392','--strictPort','--host','127.0.0.1'],cwd=ROOT+'/client',stdout=subprocess.DEVNULL)
fs=lambda p:'/@fs'+('' if p.startswith('/') else '/')+p.replace('\\','/')
try:
    for _ in range(60):
        try: urllib.request.urlopen('http://127.0.0.1:5392/',timeout=2);break
        except OSError: time.sleep(.5)
    with sync_playwright() as p:
        browser=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        page=browser.new_page();page.set_default_timeout(0);page.on('pageerror',lambda e:print('page error:',e,flush=True))
        page.on('console',lambda m:m.type in('error','warning') and 'GPU stall' not in m.text and print(m.type+':',m.text[:300],flush=True))
        page.goto('http://127.0.0.1:5392/',wait_until='domcontentloaded');page.wait_for_timeout(4000)
        page.evaluate('window.requestAnimationFrame=()=>0') # the game itself need not run
        page.evaluate("([out,tool,m])=>{window.OUT=out;window.TOOL=tool;window.MEASURES=m}",[fs(ROOT+'/output/nhan-vat-moi/'),fs(HERE+'/export.js'),MEASURES])
        print('exported',page.evaluate("async()=>{window.X=await (await import(window.TOOL)).setup();return X.run()}"),flush=True)
        for name,options in [('preview_lineup.png','{}'),('preview_three_quarter.png','{turn:.7}'),('preview_side.png','{turn:1.5708}'),('preview_back.png','{turn:3.1416}')]:
            print(name,page.evaluate("([base,name,o])=>X.lineup(base,name,eval('('+o+')'))",[fs(OUT)+'/',name,options]),flush=True)
        browser.close()
finally:
    vite.terminate();vite.wait();saver.shutdown()
