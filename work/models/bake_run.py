"""Bake the CC0 monster/prop GLBs into the game's runtime formats.

Run from the project root:
    python3 work/models/bake_run.py

Writes work/models/out/mobs/<id>.json and work/models/out/boss/<id>.glb.
"""
import base64, json, os, subprocess, sys, time
import urllib.request

os.environ.setdefault('LD_LIBRARY_PATH', '/workspace/projects/dragon-survivor/work/cand/libs/usr/lib/x86_64-linux-gnu')
from playwright.sync_api import sync_playwright

EXE = '/workspace/.cache/ms-playwright/chromium_headless_shell-1228/chrome-headless-shell-linux64/chrome-headless-shell'
PORT = 8823
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT = os.path.join(os.path.dirname(__file__), 'out')

A = 'assets-candidates/'
MOBS = {
    # id: (file, height, yaw, tint)
    'wasp': ('quaternius-easy-enemies/Wasp.glb', 0.45, 0, None),
    'spider': ('quaternius-easy-enemies/Spider.glb', 0.45, 0, None),
    'crab': ('quaternius-ultimate-monsters/hq/q_crab.glb', 0.42, 0, None),
    'boneminion': ('kaykit-characters/k_Skeleton_Minion.glb', 1.05, 0, None),
    'bonerogue': ('kaykit-characters/k_Skeleton_Rogue.glb', 1.0, 0, None),
    'skeleton': ('kaykit-characters/k_Skeleton_Warrior.glb', 1.1, 0, None),
    'knight': ('kaykit-characters/k_Knight.glb', 1.15, 0, None),
    'mech': ('quaternius-mech/Leela.glb', 1.3, 0, None),
    'rat': ('quaternius-easy-enemies/Rat.glb', 0.38, 0, None),
    'frog': ('quaternius-easy-enemies/Frog.glb', 0.5, 0, None),
    'demon': ('quaternius-ultimate-monsters/more/Demon.gltf', 1.0, 0, None),
    'orc': ('quaternius-ultimate-monsters/more/Orc.gltf', 1.15, 0, None),
    'balrog': ('quaternius-ultimate-monsters/more/BlueDemon.gltf', 1.35, 0, None),
    'hedgehog': ('quaternius-ultimate-monsters/hq/q_hedgehog.glb', 0.45, 0, None),
    'dragonling': ('quaternius-ultimate-monsters/hq/q_dragon.glb', 0.75, 0, None),
}
PROPS = {
    'tree_broad': ('quaternius-nature/CommonTree_1.glb', 2.6, 0),
    'tree_slim': ('quaternius-nature/CommonTree_3.glb', 2.3, 0),
    'pine': ('quaternius-nature/PineTree_1.glb', 2.8, 0),
    'bush': ('quaternius-nature/Bush_1.glb', 0.55, 0),
    'rock_moss': ('quaternius-nature/Rock_Moss_1.glb', 0.4, 0),
    'log_moss': ('quaternius-nature/WoodLog_Moss.glb', 0.35, 0),
    'plant': ('quaternius-nature/Plant_1.glb', 0.5, 0),
    'flowers': ('quaternius-nature/Flowers.glb', 0.3, 0),
    'rock_a': ('quaternius-nature/Rock_1.glb', 0.6, 0),
    'rock_b': ('quaternius-nature/Rock_4.glb', 0.5, 0),
    'pine_snow': ('quaternius-nature/PineTree_Snow_1.glb', 2.6, 0),
    'rock_snow': ('quaternius-nature/Rock_Snow_1.glb', 0.45, 0),
    'tree_dead_snow': ('quaternius-nature/CommonTree_Dead_Snow_1.glb', 2.4, 0),
    'column': ('quaternius-dungeon/Column.glb', 2.0, 0),
    'column_broken': ('quaternius-dungeon/Column_Broken.glb', 0.9, 0),
    'crate': ('quaternius-dungeon/Crate.glb', 0.75, 0),
    'barrel': ('quaternius-dungeon/Barrel.glb', 0.75, 0),
    'torch': ('quaternius-dungeon/Torch.glb', 1.3, 0),
    'spikes': ('quaternius-dungeon/Spikes.glb', 0.5, 0),
    'coins': ('quaternius-dungeon/Coin_Pile.glb', 0.35, 0),
    'skull': ('quaternius-dungeon/Skull.glb', 0.3, 0),
    'bones': ('quaternius-dungeon/Bones.glb', 0.25, 0),
    'statue': ('quaternius-dungeon/Statue_Horse.glb', 1.8, 0),
    'candelabrum': ('quaternius-dungeon/Candelabrum.glb', 1.5, 0),
}
BOSSES = {
    'goblin-king': ('kaykit-characters/k_Barbarian.glb', ['Idle', 'Walking_A', '2H_Melee_Attack_Chop'], 256),
    'forest-spider': ('quaternius-ultimate-monsters/hq/q_spider.glb', ['Spider_Idle', 'Spider_Walk', 'Spider_Attack'], 512),
    'storm-wyvern': ('quaternius-ultimate-monsters/hq/q_dragon.glb', ['Flying_Idle', 'Fast_Flying', 'Headbutt'], 512),
    'iron-titan': ('quaternius-mech/Leela.glb', ['Idle', 'Walk', 'Punch'], 256),
    'bone-knight': ('kaykit-characters/k_Skeleton_Warrior.glb', ['Idle', 'Walking_A', '1H_Melee_Attack_Chop'], 256),
    'frost-lich': ('kaykit-characters/k_Skeleton_Mage.glb', ['Idle', 'Walking_D_Skeletons', 'Spellcast_Shoot'], 256),
    'dragon-evo': ('quaternius-ultimate-monsters/hq/q_dragon_evo.glb', ['Flying_Idle', 'Fast_Flying', 'Headbutt'], 512),
}


def main():
    os.makedirs(os.path.join(OUT, 'mobs'), exist_ok=True)
    os.makedirs(os.path.join(OUT, 'props'), exist_ok=True)
    os.makedirs(os.path.join(OUT, 'boss'), exist_ok=True)
    srv = subprocess.Popen([sys.executable, 'work/preview/serve.py', '.', str(PORT)], cwd=ROOT,
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1.0)
    meta = {'mobs': {}, 'props': {}, 'bosses': {}}
    try:
        with sync_playwright() as p:
            b = p.chromium.launch(executable_path=EXE, args=['--no-sandbox'])
            ctx = b.new_context(viewport={'width': 400, 'height': 300})
            pg = ctx.new_page()
            errs = []
            pg.on('pageerror', lambda e: errs.append(str(e)[:300]))
            pg.on('console', lambda m: errs.append('console: ' + m.text[:200]) if m.type == 'error' else None)
            pg.goto(f'http://127.0.0.1:{PORT}/work/models/bake.html', wait_until='load', timeout=60000)
            pg.wait_for_function('() => window.__bakeReady === true', timeout=60000)

            for table, kind in ((MOBS, 'mobs'), (PROPS, 'props')):
                for mid, spec in table.items():
                    rel, height, yaw = spec[:3]
                    url = '/' + A + rel
                    rec = pg.evaluate(
                        '([url, height, yaw]) => window.bakeStatic(url, {height, yaw, cell: 0.026})', [url, height, yaw])
                    path = os.path.join(OUT, kind, mid + '.json')
                    with open(path, 'w') as f:
                        json.dump(rec, f)
                    meta[kind][mid] = {'tris': rec['tris'], 'bakedTris': rec.get('bakedTris'), 'verts': rec['count'],
                                       'bytes': os.path.getsize(path)}
                    print('static', kind, mid, rec['tris'], 'tris', rec['count'], 'v', os.path.getsize(path), 'B', flush=True)

            for bid, (rel, clips, tex) in BOSSES.items():
                url = '/' + A + rel
                rec = pg.evaluate('([url, clips, tex]) => window.bakeBoss(url, {clips, tex})', [url, clips, tex])
                data = base64.b64decode(rec['glb'])
                path = os.path.join(OUT, 'boss', bid + '.glb')
                with open(path, 'wb') as f:
                    f.write(data)
                meta['bosses'][bid] = {'clips': rec['clips'], 'height': rec['height'],
                                       'minY': rec['minY'], 'bytes': len(data), 'src': rel}
                print('boss', bid, rec['clips'], round(rec['height'], 2), len(data), 'B', flush=True)
            if errs:
                print('ERRORS', errs[:5])
            b.close()
    finally:
        srv.terminate()
    with open(os.path.join(OUT, 'meta.json'), 'w') as f:
        json.dump(meta, f, indent=1)
    print('total', sum(v['bytes'] for t in meta.values() for v in t.values()) // 1024, 'KB')


if __name__ == '__main__':
    main()
