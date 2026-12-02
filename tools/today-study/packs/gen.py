import base64, hashlib, io, json, os, sys, time, urllib.request, urllib.error, zipfile
import numpy as np, soundfile as sf, lameenc

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.normpath(os.path.join(HERE, "../../../web/today-study/vp"))
KEY = os.environ.get("GOOGLE_TTS_KEY", "").strip()
if not KEY: print("키가 없어요 (GOOGLE_TTS_KEY)"); sys.exit(1)
cfg = json.load(open(os.path.join(HERE, "../voice/voice.json"), encoding="utf-8"))["ko"]
packs = json.load(open(os.path.join(HERE, "list.json"), encoding="utf-8"))
os.makedirs(OUT, exist_ok=True)

def synth(text):
    body = {"input": {"text": text}, "voice": {"languageCode": cfg["voice"][:5], "name": cfg["voice"]},
            "audioConfig": {"audioEncoding": "LINEAR16", "sampleRateHertz": 24000, "speakingRate": cfg["rate"]}}
    for tries in range(6):
        req = urllib.request.Request("https://texttospeech.googleapis.com/v1/text:synthesize", data=json.dumps(body).encode(),
                                     headers={"X-Goog-Api-Key": KEY, "Content-Type": "application/json"})
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                return sf.read(io.BytesIO(base64.b64decode(json.loads(r.read())["audioContent"])), dtype="float32")
        except urllib.error.HTTPError as e:
            if e.code in (429, 500, 503) and tries < 5: time.sleep(4 * (tries + 1)); continue
            raise RuntimeError(f"HTTP {e.code}: {e.read().decode('utf-8', 'replace')[:200]}")
        except urllib.error.URLError as e:
            if tries < 5: time.sleep(3); continue
            raise RuntimeError(str(e.reason))

def tidy(a, sr):
    a = np.asarray(a, dtype=np.float32).reshape(-1); peak = float(np.max(np.abs(a))) if len(a) else 0.0
    if peak <= 0: return a
    idx = np.where(np.abs(a) > peak * 0.02)[0]
    a = a[max(0, idx[0] - int(sr * 0.015)):min(len(a), idx[-1] + int(sr * 0.07))]
    a = a * (0.89 / peak)
    n = min(len(a), int(sr * 0.004)); a[:n] *= np.linspace(0, 1, n); a[-n:] *= np.linspace(1, 0, n)
    return a

def mp3(a, sr):
    enc = lameenc.Encoder(); enc.set_bit_rate(40); enc.set_in_sample_rate(sr); enc.set_channels(1); enc.set_quality(2)
    return bytes(enc.encode((np.clip(a, -1, 1) * 32767).astype(np.int16).tobytes())) + bytes(enc.flush())

idx_path = os.path.join(OUT, "index.json")
try: idx = json.load(open(idx_path, encoding="utf-8"))
except Exception: idx = {}
old = idx.get("packs", {}); new = {}; cache = {}; made = 0; fails = 0
for name, texts in packs.items():
    h = hashlib.sha1(json.dumps([texts, cfg], ensure_ascii=False).encode()).hexdigest()[:12]
    new[name] = h
    zpath = os.path.join(OUT, name + ".zip")
    if old.get(name) == h and os.path.exists(zpath): continue
    items = {}; buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w", zipfile.ZIP_STORED) as z:
        for i, t in enumerate(texts):
            if t not in cache:
                try:
                    a, sr = synth(t); cache[t] = mp3(tidy(a, sr), sr); made += 1; time.sleep(0.1)
                except Exception as e:
                    print("실패", t, str(e)[:160], flush=True); fails += 1
                    if fails >= 12: print("실패가 많아서 멈춰요"); sys.exit(1)
                    continue
            f = f"{i + 1:04d}.mp3"; z.writestr(f, cache[t]); items[t] = f
        z.writestr("index.json", json.dumps({"items": items}, ensure_ascii=False))
    open(zpath, "wb").write(buf.getvalue())
    print(name, len(items), "개", len(buf.getvalue()) // 1024, "KB", flush=True)
for f in os.listdir(OUT):
    if f.endswith(".zip") and f[:-4] not in new: os.remove(os.path.join(OUT, f))
json.dump({"packs": new}, open(idx_path, "w", encoding="utf-8"), ensure_ascii=False, sort_keys=True)
print("새로 만든 문장", made, "실패", fails)
sys.exit(1 if fails else 0)
