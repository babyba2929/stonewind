"""index.html 을 처음부터 다시 만든다: index_before_apply9.html → apply9_dir8.py → apply10_hunt.py → apply11_ui.py → apply12_battle.py → apply13_env.py → apply14_gift.py → apply15_fix.py → apply16_grow.py → apply17_ext.py → apply18_world.py → apply19_world_art.py → apply20_auto2.py → apply21_balance.py → apply22_v34.py → apply23_v35.py → apply24_v36.py → apply25_v37.py → apply26_v38.py → game/index.html
쓰는 법 (어디서든): python3 game/src/patches/build.py"""
import os, subprocess, sys, tempfile
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(os.path.dirname(os.path.dirname(HERE)), 'index.html')
with tempfile.TemporaryDirectory() as t:
    mid = os.path.join(t, 'after9.html')
    subprocess.run([sys.executable, os.path.join(HERE, 'apply9_dir8.py'), os.path.join(HERE, 'index_before_apply9.html'), mid], check=True)
    cur = mid
    steps = ['apply10_hunt.py', 'apply11_ui.py', 'apply12_battle.py', 'apply13_env.py', 'apply14_gift.py', 'apply15_fix.py', 'apply16_grow.py', 'apply17_ext.py', 'apply18_world.py', 'apply19_world_art.py', 'apply20_auto2.py', 'apply21_balance.py', 'apply22_v34.py', 'apply23_v35.py', 'apply24_v36.py', 'apply25_v37.py', 'apply26_v38.py']
    steps = [f for f in steps if os.path.exists(os.path.join(HERE, f))]
    for i, f in enumerate(steps):
        nxt = OUT if i == len(steps) - 1 else os.path.join(t, f + '.html')
        subprocess.run([sys.executable, os.path.join(HERE, f), cur, nxt], check=True)
        cur = nxt
print('built', OUT)
