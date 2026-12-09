"""Screenshot probe for the dungeon builds.

    python3 tools/dungeon-shots.py <outdir> [stage,...]
"""
import os, sys, subprocess, time
os.environ['LD_LIBRARY_PATH'] = '/workspace/projects/dragon-survivor/work/cand/libs/usr/lib/x86_64-linux-gnu'
from playwright.sync_api import sync_playwright

EXE = '/workspace/.cache/ms-playwright/chromium_headless_shell-1228/chrome-headless-shell-linux64/chrome-headless-shell'
PORT = 8831
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))


def main():
    out = sys.argv[1] if len(sys.argv) > 1 else 'shots/dungeon-6biomes'
    stages = [int(x) for x in (sys.argv[2].split(',') if len(sys.argv) > 2 else ['1'])]
    os.makedirs(os.path.join(ROOT, out), exist_ok=True)
    srv = subprocess.Popen([sys.executable, 'work/preview/serve.py', 'dist', str(PORT)], cwd=ROOT,
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(0.8)
    try:
        with sync_playwright() as p:
            b = p.chromium.launch(executable_path=EXE, args=['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
            for n in stages:
                ctx = b.new_context(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True, locale='ko-KR')
                pg = ctx.new_page()
                errs = []
                pg.on('pageerror', lambda e: errs.append(str(e)[:300]))
                pg.on('console', lambda m: errs.append('console:' + m.text[:200]) if m.type == 'error' else None)
                pg.goto(f'http://127.0.0.1:{PORT}/', wait_until='load', timeout=60000)
                pg.wait_for_function('() => window.__dragonSurvivor && window.__dragonSurvivor.meta', timeout=60000)
                pg.evaluate('(n) => { const A = window.__dragonSurvivor; A.dev.clearStage(n); A.dev.selectStage(n); A.startBattle(); }', n)
                pg.wait_for_function('() => window.__dragonSurvivor.state().battle?.time > 2.4', timeout=60000)
                # let the wave fill out, then freeze a frame with a boss on screen
                pg.evaluate('() => { const A = window.__dragonSurvivor; A.arena.timeScale = 0; }')
                pg.wait_for_timeout(700)
                info = pg.evaluate('''() => {
                  const A = window.__dragonSurvivor, a = A.arena;
                  return {stage: a.stage.n, dungeon: a.stage.dungeon, enemies: a.enemies.filter(e=>e.active).length,
                          types: [...new Set(a.enemies.filter(e=>e.active).map(e=>e.type))], theme: a.theme.id,
                          wardrobes: Object.keys(a.terrain || {}), fov: a.camera.fov};
                }''')
                print(n, info, errs[:3], flush=True)
                path = os.path.join(ROOT, out, f'probe-{n}.png')
                pg.screenshot(path=path)
                ctx.close()
            b.close()
    finally:
        srv.terminate()


if __name__ == '__main__':
    main()
