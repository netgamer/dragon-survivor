"""Quick visual probe: toggle scene layers and shoot comparisons."""
import os, sys, subprocess, time
os.environ['LD_LIBRARY_PATH'] = '/workspace/projects/dragon-survivor/work/cand/libs/usr/lib/x86_64-linux-gnu'
from playwright.sync_api import sync_playwright

EXE = '/workspace/.cache/ms-playwright/chromium_headless_shell-1228/chrome-headless-shell-linux64/chrome-headless-shell'
PORT = 8832
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))

JS_SETUP = '''(n) => { const A = window.__dragonSurvivor; A.dev.clearStage(n); A.dev.selectStage(n); A.startBattle(); }'''

with sync_playwright() as p:
    srv = subprocess.Popen([sys.executable, 'work/preview/serve.py', 'dist', str(PORT)], cwd=ROOT,
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(0.8)
    b = p.chromium.launch(executable_path=EXE, args=['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
    ctx = b.new_context(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True)
    pg = ctx.new_page()
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
    pg.goto(f'http://127.0.0.1:{PORT}/', wait_until='load', timeout=60000)
    pg.wait_for_function('() => window.__dragonSurvivor && window.__dragonSurvivor.meta', timeout=60000)
    pg.evaluate(JS_SETUP, int(sys.argv[1]) if len(sys.argv) > 1 else 1)
    pg.wait_for_function('() => window.__dragonSurvivor.state().battle?.time > 2.0', timeout=60000)
    pg.evaluate('() => { window.__dragonSurvivor.arena.timeScale = 0; }')
    print(pg.evaluate('''() => {
      const t = window.__dragonSurvivor.arena.terrain.group;
      const out = [];
      t.traverse(o => { if (o.isInstancedMesh || o.isPoints) out.push([o.name || o.type, o.count ?? 0, o.visible, o.material?.map ? 'tex' : '']); });
      return out;
    }'''))
    # 1: as built
    pg.screenshot(path=f'{ROOT}/work/probe/a-all.png')
    # 2: decals off
    pg.evaluate('''() => { const t = window.__dragonSurvivor.arena.terrain.group; t.traverse(o => { if (o.name === 'prop:decals') o.visible = false; }); }''')
    pg.screenshot(path=f'{ROOT}/work/probe/b-nodecal.png')
    # 3: mist off too
    pg.evaluate('''() => { const t = window.__dragonSurvivor.arena.terrain.group; t.traverse(o => { if (o.name && o.name.startsWith('prop:')) return; if (o.isInstancedMesh || o.isPoints) o.visible = false; }); }''')
    pg.screenshot(path=f'{ROOT}/work/probe/c-noambient.png')
    # 4: props only (biome families), floor visible
    pg.evaluate('''() => { const t = window.__dragonSurvivor.arena.terrain.group; t.traverse(o => { if (o.isInstancedMesh || o.isPoints) o.visible = o.name && o.name.startsWith('prop:'); if (o.isMesh && o.name !== '') o.visible = true; }); }''')
    pg.screenshot(path=f'{ROOT}/work/probe/d-props.png')
    print('errors', errs[:3])
    b.close()
    srv.terminate()
