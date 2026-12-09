"""Final in-game screenshots for the six dungeon biomes.

    python3 tools/dungeon-final-shots.py

Writes shots/dungeon-6biomes/01-forest.png … 06-fire.png (390x844 phone shots
of a live fight with the dungeon's boss on screen).
"""
import os, subprocess, sys, time
os.environ['LD_LIBRARY_PATH'] = '/workspace/projects/dragon-survivor/work/cand/libs/usr/lib/x86_64-linux-gnu'
from playwright.sync_api import sync_playwright

EXE = '/workspace/.cache/ms-playwright/chromium_headless_shell-1228/chrome-headless-shell-linux64/chrome-headless-shell'
PORT = 8849
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
OUT = os.path.join(ROOT, 'shots', 'dungeon-6biomes')

# (stage, label, boss, boss scale)
SHOTS = [
    (1, '01-forest', 'goblin-king', 1.0),
    (31, '02-stone', 'rock-titan', 1.0),
    (61, '03-steel', 'iron-titan', 1.0),
    (91, '04-ice', 'frost-lich', 1.0),
    (121, '05-gold', 'gold-golem', 1.0),
    (151, '06-fire', 'magma-golem', 1.0),
]


def main():
    os.makedirs(OUT, exist_ok=True)
    srv = subprocess.Popen([sys.executable, 'work/preview/serve.py', 'dist', str(PORT)], cwd=ROOT,
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(0.8)
    try:
        with sync_playwright() as p:
            b = p.chromium.launch(executable_path=EXE, args=['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
            for stage, label, boss, bscale in SHOTS:
                ctx = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2,
                                    is_mobile=True, has_touch=True, locale='ko-KR')
                pg = ctx.new_page()
                errs = []
                pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
                pg.on('console', lambda m: errs.append('c:' + m.text[:160]) if m.type == 'error' else None)
                pg.goto(f'http://127.0.0.1:{PORT}/', wait_until='load', timeout=60000)
                pg.wait_for_function('() => window.__dragonSurvivor && window.__dragonSurvivor.meta', timeout=60000)
                pg.evaluate('(n) => { const A = window.__dragonSurvivor; A.dev.clearStage(n); A.dev.selectStage(n); A.startBattle(); }', stage)
                pg.wait_for_function('() => window.__dragonSurvivor.state().battle?.time > 1.0', timeout=60000)
                # fill the field as if the run were minutes in, then put the
                # dungeon's boss in front of the dragon for the hero shot
                kinds = pg.evaluate('(n) => window.__dragonSurvivor.dev.stageInfo(n).bossKinds', stage)
                print(label, pg.evaluate('(ks) => Promise.all(ks.map(k => window.__dragonSurvivor.dev.preloadBoss(k)))', kinds), flush=True)
                pg.evaluate('''([k, s]) => {
                  const A = window.__dragonSurvivor, a = A.arena;
                  a.stage.bossTimes = [];
                  a.time = a.stage.duration * 0.45;
                  a.hero.invuln = 1e9;
                  a.hero.contactCd = 1e9;
                  a.hp = a.maxHp;
                  a.spawnCd = 1e9;
                  a.enemies.forEach(e => { e.active = false; });
                  const types = a.stage.pool.map(p => p[0]);
                  for (let i = 0; i < 30; i++) {
                    const ang = (i / 30) * Math.PI * 2 + 0.3;
                    const r = 1.6 + (i % 4) * 0.9;
                    const t = types[i % types.length];
                    const e = a.spawnEnemy(t, { x: a.hero.x + Math.cos(ang) * r, z: a.hero.z + Math.sin(ang) * r });
                    if (e) { e.hp = e.maxHp = 1e6; e.speed = 0; e.ranged = null; }
                  }
                  const b = a.spawnBoss(k, { x: a.hero.x + 1.9, z: a.hero.z - 2.6, scaleMul: s });
                  if (b) { b.hp = b.maxHp = 999999; b.atkCd = 6; b.speed = 0.2; }
                  a.timeScale = 1;
                }''', [boss, bscale])
                pg.wait_for_timeout(2600)
                pg.evaluate('() => { const a = window.__dragonSurvivor.arena; a.timeScale = 0; }')
                pg.wait_for_timeout(500)
                info = pg.evaluate('''() => { const a = window.__dragonSurvivor.arena;
                  const b = a.bosses.find(x => x.alive);
                  return {stage: a.stage.n, dungeon: a.stage.dungeon.short, enemies: a.enemies.filter(e=>e.active).length,
                          boss: b && b.kind, rig: !!(b && b.rig), rigMode: b && b.rig && b.rig.mode}; }''')
                path = os.path.join(OUT, label + '.png')
                pg.screenshot(path=path)
                print('shot', path, info, errs[:2], flush=True)
                ctx.close()
            b.close()
    finally:
        srv.terminate()


if __name__ == '__main__':
    main()
