#!/usr/bin/env python3
"""21.12.2026 · Transcriu l'àudio dels episodis indicats (dates AAAA-MM-DD) amb Whisper
large-v3-turbo, en català, i en desa el text a latdg/guions.json com si fos el guió del dia.
Per als dies que no tenen guió a l'hemeroteca."""
import json, sys, urllib.request
from faster_whisper import WhisperModel

DIES = sys.argv[1].split()
EPISODIS, GUIONS = "latdg/episodis.json", "latdg/guions.json"
ep = {e["d"][:10]: e for e in json.load(open(EPISODIS, encoding="utf-8"))["episodis"]}
model = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8")
g = json.load(open(GUIONS, encoding="utf-8"))
for dia in DIES:
    e = ep.get(dia)
    if not e:
        print("No hi ha episodi el", dia); continue
    req = urllib.request.Request(e["a"], headers={"User-Agent": "Mozilla/5.0 (LaTdG reproductor)"})
    open("/tmp/ep.mp3", "wb").write(urllib.request.urlopen(req, timeout=120).read())
    segs, _ = model.transcribe("/tmp/ep.mp3", language="ca", vad_filter=True, beam_size=5)
    text = "\n".join(s.text.strip() for s in segs if s.text.strip())
    if text:
        g[dia] = text
        g["_provisional"] = [d for d in g.get("_provisional", []) if d != dia]
        print(f"{e['t']} ({dia}): {len(text)} caràcters")
with open(GUIONS, "w", encoding="utf-8") as f:
    json.dump(dict(sorted(g.items())), f, ensure_ascii=False, separators=(",", ":"))
