import asyncio, json, os, sys
from playwright.async_api import async_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
APP = os.path.normpath(os.path.join(HERE, "../../../today-study/app/src/main/assets/index.html"))
JS = r"""()=>{ const S=window.__sj, res={}, sp=t=>String(t).replace(/~/g,'').trim().split(/(?<=[.!?])\s+/).filter(Boolean);
 const CH=['딩동댕~!','우와, 최고예요!','짝짝짝! 잘했어요!','정답이에요~!'];
 for(const k of ['calc','think']){ res[k]={};
  for(let l=1;l<=S.MAXS[k];l++){ const texts=new Set();
   for(const i of S.bankList(k,l)){ const q=S.bankRaw(k,l,i), v=(q.voice&&q.voice.length?q.voice:q.ask)||[], strs=[];
     v.concat(q.praise||[]).forEach(p=>{ if(p&&p[1]==='ko'&&String(p[0]).trim()) strs.push(String(p[0])); });
     (q.praise||[]).forEach(p=>{ if(p&&p[1]==='ko'){ let s=String(p[0]); CH.forEach(c=>{ s=s.split(c).join(''); }); s=s.trim(); if(s) strs.push(s); } });
     strs.forEach(s=>sp(s).forEach(x=>texts.add(x))); }
   res[k][l]=[...texts]; } }
 res.grow=S.GROW.map(g=>g.ko); return res; }"""

def jo(w, a, b):
    c = ord(w[-1]) - 0xAC00
    return w + (a if 0 <= c < 11172 and c % 28 else b)

async def run():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page()
        await pg.goto("file://" + APP + "#test"); await pg.wait_for_timeout(1500)
        r = await pg.evaluate(JS); await b.close(); return r

r = asyncio.run(run())
packs = {}
for k, n in (("calc", 20), ("think", 15)):
    for g in range((n + 2) // 3):
        seen = []
        for l in range(g * 3 + 1, min(n, g * 3 + 3) + 1):
            for t in r[k][str(l)]:
                if t not in seen: seen.append(t)
        packs[f"{k}-{g + 1}"] = seen
home = ["우와~", "안녕!", "오늘 공부 다 했어요!", "내일 또 만나요~!", "뭐 할까요?", "오늘 공부하면 최고가 돼요!",
        "딩동댕~!", "우와, 최고예요!", "짝짝짝!", "잘했어요!", "정답이에요~!"]
for g in r["grow"]:
    home.append(f"오늘도 해서 {jo(g, '을', '를')} 더 키워 볼까요?")
    home.append(f"오늘 공부하면 {g}까지 한 걸음 더 가요!")
for d in range(2, 201):
    home.append(f"{d}일 연속 공부 중이에요.")
    home.append(f"{d}일이나 안 빠지고 했어요!")
packs["home"] = list(dict.fromkeys(t.replace("~", "") for t in home))
src = open(APP, encoding="utf-8").read(); a = src.index("const VOX="); vox = json.loads(src[a + 10:src.index("\n", a)].rstrip(";"))["ko"]
def have(t):
    t2 = t.rstrip(" .,!?…")
    return any(k in vox for k in (t, t2, t2 + ".", t2 + "?", t2 + "!"))
packs = {k: [t for t in v if not have(t)] for k, v in packs.items()}
packs = {k: v for k, v in packs.items() if v}
json.dump(packs, open(os.path.join(HERE, "list.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=0)
print({k: len(v) for k, v in packs.items()}, sum(len(t) for v in packs.values() for t in v), "chars")
