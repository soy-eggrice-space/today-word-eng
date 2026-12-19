import base64, json, os, subprocess, sys, time, urllib.request, urllib.error

KEY = os.environ.get("GOOGLE_TTS_KEY", "").strip()
if not KEY:
    print("no key"); sys.exit(1)
ev = json.load(open(os.environ["GITHUB_EVENT_PATH"], encoding="utf-8"))["inputs"]
job = json.loads(base64.b64decode(ev["payload"]).decode("utf-8"))
pub = base64.b64decode(ev["pub"])
os.makedirs("out", exist_ok=True)
os.makedirs("work", exist_ok=True)
open("work/pub.pem", "wb").write(pub)


def synth(text):
    body = {"input": {"text": text},
            "voice": {"languageCode": job["voice"][:5], "name": job["voice"]},
            "audioConfig": {"audioEncoding": "LINEAR16", "sampleRateHertz": 24000,
                            "speakingRate": job.get("rate", 1.0), "pitch": job.get("pitch", 0.0)}}
    for tries in range(5):
        req = urllib.request.Request("https://texttospeech.googleapis.com/v1/text:synthesize",
                                     data=json.dumps(body).encode(),
                                     headers={"X-Goog-Api-Key": KEY, "Content-Type": "application/json"})
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                return base64.b64decode(json.loads(r.read())["audioContent"])
        except urllib.error.HTTPError as e:
            if e.code in (429, 500, 503) and tries < 4:
                time.sleep(4 * (tries + 1)); continue
            raise RuntimeError(f"HTTP {e.code}")
        except urllib.error.URLError:
            if tries < 4:
                time.sleep(3); continue
            raise RuntimeError("network")


ok = 0
for i, line in enumerate(job["lines"]):
    try:
        open(f"work/{i:02d}.wav", "wb").write(synth(line)); ok += 1
    except Exception as e:
        print("fail", i, str(e)[:40])
    time.sleep(0.15)
if ok != len(job["lines"]):
    sys.exit(1)
subprocess.run(["tar", "-C", "work", "-czf", "work/a.tgz"] + [f"{i:02d}.wav" for i in range(ok)], check=True)
subprocess.run(["openssl", "rand", "-out", "work/k.bin", "32"], check=True)
subprocess.run(["openssl", "enc", "-aes-256-cbc", "-pbkdf2", "-salt", "-in", "work/a.tgz", "-out", "out/a.enc",
                "-pass", "file:work/k.bin"], check=True)
subprocess.run(["openssl", "pkeyutl", "-encrypt", "-pubin", "-inkey", "work/pub.pem", "-in", "work/k.bin",
                "-out", "out/k.enc"], check=True)
print("made", ok)
