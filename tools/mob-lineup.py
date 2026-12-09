"""Line up monster types / bosses in front of the hero for a visual check.

    python3 tools/mob-lineup.py mobs
    python3 tools/mob-lineup.py bosses
"""
import os, sys, subprocess, time
os.environ['LD_LIBRARY_PATH'] = '/workspace/projects/dragon-survivor/work/cand/libs/usr/lib/x86_64-linux-gnu'
from playwright.sync_api import sync_playwright

EXE = '/workspace/.cache/ms-playwright/chromium_headless_shell-1228/chrome-headless-shell-linux64/chrome-headless-shell'
PORT = 8833
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
KIND = sys.argv[1] if len(sys.argv) > 1 else 'mobs'

ROWS = {
    'mobs': [
        ['slime', 'goblin', 'bat', 'wasp', 'spider', 'crab'],
        ['boneminion', 'skeleton', 'knight', 'mech', 'rat', 'demon'],
        ['orc', 'balrog', 'hedgehog', 'gargoyle', 'golem', 'wisp'],
    ],
    'forest': [['slime', 'goblin', 'bat', 'wasp', 'spider']],
    'stone': [['crab', 'boneminion', 'gargoyle', 'golem', 'skeleton']],
    'steel': [['mech', 'knight', 'steelskull', 'forgeimp', 'gargoyle']],
    'ice': [['wisp', 'icegolem', 'hedgehog', 'frostbone']],
    'gold': [['rat', 'goldimp', 'gemgolem', 'cavespider']],
    'fire': [['magmaslime', 'fireimp', 'orc', 'balrog', 'gargoyle']],
}

BOSSES = ['goblin-king', 'forest-spider', 'storm-wyvern', 'iron-titan', 'bone-knight', 'frost-lich', 'glacier-dragon', 'rock-titan', 'gold-golem', 'magma-golem', 'dune-scorpion', 'void-dragon']

with sync_playwright() as p:
    srv = subprocess.Popen([sys.executable, 'work/preview/serve.py', 'dist', str(PORT)], cwd=ROOT,
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(0.8)
    b = p.chromium.launch(executable_path=EXE, args=['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
    ctx = b.new_context(viewport={'width': 420, 'height': 760}, is_mobile=True, has_touch=True)
    pg = ctx.new_page()
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)[:300]))
    pg.on('console', lambda m: errs.append('console:' + m.text[:200]) if m.type == 'error' else None)
    pg.goto(f'http://127.0.0.1:{PORT}/', wait_until='load', timeout=60000)
    pg.wait_for_function('() => window.__dragonSurvivor && window.__dragonSurvivor.meta', timeout=60000)
    pg.evaluate('() => { const A = window.__dragonSurvivor; A.dev.clearStage(200); A.dev.selectStage(1); A.startBattle(); }')
    pg.wait_for_function('() => window.__dragonSurvivor.state().battle?.time > 0.5', timeout=60000)
    pg.evaluate('() => { const a = window.__dragonSurvivor.arena; a.timeScale = 0; a.spawnCd = 1e9; a.enemies.forEach(e => e.active = false); a.hp = a.maxHp = 1e9; }')

    if KIND == 'bosses':
        print(pg.evaluate('(kinds) => Promise.all(kinds.map(k => window.__dragonSurvivor.dev.preloadBoss(k)))', BOSSES))
        for i, kind in enumerate(BOSSES):
            pg.evaluate('(k) => { const a = window.__dragonSurvivor.arena; a.bosses.forEach(b => { a.removeBossBody(b); }); a.bosses = []; const ang = 0; const b = a.spawnBoss(k, {x: a.hero.x, z: a.hero.z - 3.2, scaleMul: 1}); b.atkCd = 1e9; b.state = "walk"; b.speed = 0; return b.parts ? Object.keys(b.parts).length : 0; }', kind)
            pg.wait_for_timeout(350)
            out = pg.evaluate('(k) => { const a = window.__dragonSurvivor.arena; const b = a.bosses[0]; return {kind: b.kind, rig: !!b.rig, parts: Object.keys(b.parts||{}), mode: b.rig && b.rig.mode}; }', kind)
            print(kind, out, flush=True)
            pg.screenshot(path=f'{ROOT}/work/probe/boss-{kind}.png')
    else:
        rows = ROWS.get(KIND, ROWS['mobs'])
        for r, row in enumerate(rows):
            pg.evaluate('''(row) => {
              const A = window.__dragonSurvivor, a = A.arena;
              a.enemies.forEach(e => { e.active = false; });
              row.forEach((t, i) => {
                const e = a.spawnEnemy(t, { x: a.hero.x - 2.2 + i * 1.05, z: a.hero.z - 2.4 });
                if (e) { e.speed = 0; e.ranged = null; e.hp = e.maxHp = 1e9; e.scale = 2.0; }
              });
              return a.enemies.filter(e => e.active).map(e => e.type);
            }''', row)
            pg.wait_for_timeout(300)
            print(KIND, r, pg.evaluate('''() => { const a = window.__dragonSurvivor.arena; return {n: a.enemies.filter(e=>e.active).length, types: a.enemies.filter(e=>e.active).map(e=>e.type)}; }'''))
            pg.screenshot(path=f'{ROOT}/work/probe/mobs-{KIND}-{r}.png')
    print('errors', errs[:4])
    b.close()
    srv.terminate()
