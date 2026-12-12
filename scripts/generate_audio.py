"""
Records every phrase of the app as a Kazakh MP3 (Microsoft neural voice kk-KZ-AigulNeural via edge-tts).

Run through `npm run audio` (needs internet once; the resulting MP3s are bundled and work offline):
    pip install edge-tts
    node scripts/collect-phrases.mjs
    python scripts/generate_audio.py

Only missing clips are recorded; clips no longer used are deleted.
To replace a clip with your own recording, overwrite src/assets/audio/<key>.mp3
(the key of each sentence is listed in src/assets/audio/phrases.txt).
"""
import asyncio, json, os, sys
import edge_tts

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PHRASES = os.path.join(ROOT, "scripts", "phrases.json")
OUT = os.path.join(ROOT, "src", "assets", "audio")
VOICE = os.environ.get("TTS_VOICE", "kk-KZ-AigulNeural")
RATE = os.environ.get("TTS_RATE", "-12%")  # a little slower for small children


async def record(sem, key, text):
    path = os.path.join(OUT, key + ".mp3")
    async with sem:
        for attempt in range(4):
            try:
                await edge_tts.Communicate(text, VOICE, rate=RATE).save(path + ".part")
                os.replace(path + ".part", path)
                print("ok ", key, text[:60])
                return
            except Exception as e:  # network hiccup: retry
                print("retry", key, e, file=sys.stderr)
                await asyncio.sleep(2 + attempt * 2)
        raise RuntimeError(f"failed: {text}")


async def main():
    os.makedirs(OUT, exist_ok=True)
    phrases = json.load(open(PHRASES, encoding="utf-8"))
    keys = {p["key"] for p in phrases}
    for f in os.listdir(OUT):
        if f.endswith(".mp3") and f[:-4] not in keys:
            os.remove(os.path.join(OUT, f))
            print("removed unused", f)
    todo = [p for p in phrases if not os.path.exists(os.path.join(OUT, p["key"] + ".mp3"))]
    print(f"{len(phrases)} phrases, {len(todo)} to record")
    sem = asyncio.Semaphore(4)
    await asyncio.gather(*(record(sem, p["key"], p["text"]) for p in todo))
    with open(os.path.join(OUT, "phrases.txt"), "w", encoding="utf-8") as f:
        for p in sorted(phrases, key=lambda p: p["text"]):
            f.write(f'{p["key"]}.mp3\t{p["text"]}\n')


if __name__ == "__main__":
    asyncio.run(main())
