# Gives the game's menu and info cards the look of ../../_shared/style-guide.md, as drawn on sheet 19. The owner said yes on 1 January 2027,
# to be applied once no other session is editing game/index.html. Delete this file afterwards.
# Usage: python3 sheets/source/menu-look.py game/index.html. Stops without writing if any line has changed.
import sys
p=sys.argv[1];s=open(p,encoding='utf-8').read()
def r(a,b):
    global s
    assert s.count(a)==1,('changed since the draft: '+a[:70]); s=s.replace(a,b)
r("css2?family=Lilita+One&display=swap","css2?family=Inter:wght@400;600;700&family=Lilita+One&display=swap")
r("border:2px solid var(--gold);border-radius:12px;padding:8px 10px;box-sizing:border-box}","border:3px solid var(--gold);border-radius:14px;padding:8px 12px;box-sizing:border-box}")
r("#menu section{background:#1d1238;border:2px solid var(--gold);border-radius:16px;padding:16px;","#menu section{background:#f0e7d3;color:#2a1d44;border:3px solid var(--gold);border-radius:18px;padding:20px 22px 22px;")
r("width:min(440px,90vw);max-height:92vh","width:min(520px,92vw);max-height:92vh")
r("#menu h2{font:inherit;font-size:24px;color:#ffe28a;margin:0 0 4px}#menu h3{font:inherit;color:#d9cdf5;margin:14px 0 6px}","#menu h2{font:inherit;font-size:32px;margin:0 0 10px}#menu h3{font:inherit;font-size:20px;margin:18px 0 8px}")
r(".row button{min-height:48px;border-radius:10px;border:2px solid var(--gold);background:#2a2150;padding:4px 8px}.row button[aria-pressed=true]{background:#d9652f}#resume{background:#2f7d4f}",".row button{min-height:50px;border-radius:12px;border:2px solid #cdb98d;background:#fff8e6;color:#2a1d44;font-size:16px;padding:4px 8px}.row button[aria-pressed=true]{background:#4a2d7a;border-color:var(--gold);color:#fff}#menu #resume{background:#2a2150;border-color:var(--gold);color:#ffd97a}#menu #reset,#menu #newGame{background:#b8242a;border-color:#7d1218;color:#fff}")
r("#card h2{font:inherit;font-size:19px;color:#ffe28a;margin:0 40px 0 0}#card p{margin:6px 0 0;font:13px/1.35 system-ui,sans-serif}#cSub{opacity:.8;font-size:13px}","#card h2{font:inherit;font-size:22px;color:#ffd97a;margin:0 40px 0 0}#card p{margin:8px 0 0;font:14px/1.4 Inter,system-ui,sans-serif;color:#efe8f7}#cSub{font:600 14px/1.4 Inter,system-ui,sans-serif;color:#cfc3e2}")
r("gap:2px 10px;margin:8px 0 0;font-size:14px}#card dt{opacity:.8}#card dd{margin:0;text-align:right}","gap:4px 10px;margin:10px 0 0;padding:8px 12px;border-radius:10px;background:#33264f;font:14px/1.4 Inter,system-ui,sans-serif}#card dt{color:#cfc3e2}#card dd{margin:0;text-align:right;font-weight:700}")
r("#cUp{width:100%;min-height:44px;margin-top:10px;border-radius:10px;border:2px solid var(--gold);background:#d9652f}","#cUp{width:100%;min-height:46px;margin-top:10px;border-radius:12px;border:2px solid var(--gold);background:#2a2150;color:#ffd97a}")
# Sell is red; a tower's other buttons beside it (such as #cAim) stay purple
sell="#cSell,#cAim" if "#cSell,#cAim{" in s else "#cSell"
r(sell+"{width:100%;min-height:44px;margin-top:8px;border-radius:10px;border:2px solid var(--gold);background:#2a2150}",sell+"{width:100%;min-height:44px;margin-top:8px;border-radius:12px;border:2px solid #5b4a72;background:#33264f}#card #cSell{border-color:#ff9a94;background:#b8242a;color:#fff}")
r(".pick b{font-weight:400;color:#ffc247;font-size:14px}#build .pick[aria-pressed=true]{background:#d9652f}",".pick b{font-weight:400;color:#ffd97a;font-size:15px}#build .pick[aria-pressed=true]{background:#4a2d7a}")
open(p,'w',encoding='utf-8').write(s)
