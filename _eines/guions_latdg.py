#!/usr/bin/env python3
"""21.12.2026 · Text del guió de cada episodi per a la cerca del reproductor de /latdg/.
L'script del guió (La TdG, GuioCerca.js) desa cada matí el text a latdg/tauler
(cerca/guions/AAAA-MM-DD.txt); aquí es recull a latdg/guions.json ({"AAAA-MM-DD": text}).
Els dies anteriors al 21.12.2026 venen dels guions de l'hemeroteca (càrrega inicial).
Els dies de «_provisional» (text del panell de notícies perquè no hi havia guió)
es tornen a provar per si el guió hi arriba."""
import json, re, sys, urllib.request

EPISODIS = sys.argv[1] if len(sys.argv) > 1 else "latdg/episodis.json"
SORTIDA = sys.argv[2] if len(sys.argv) > 2 else "latdg/guions.json"
BASE = "https://raw.githubusercontent.com/latdg/tauler/main/cerca/guions/"


def net(t):
    t = re.sub(r"\{\{[^}]*\}\}", "", t)
    t = re.sub(r"\[\d+\]", "", t)
    t = re.sub(r"[ \t]+", " ", t)
    return re.sub(r"\n\s*\n+", "\n", t).strip()


dies = {e["d"][:10] for e in json.load(open(EPISODIS, encoding="utf-8"))["episodis"] if e.get("d")}
try:
    g = json.load(open(SORTIDA, encoding="utf-8"))
except Exception:
    g = {}
prov = set(g.get("_provisional", []))
nous = 0
for dia in sorted(d for d in dies if d not in g or d in prov):
    try:
        req = urllib.request.Request(BASE + dia + ".txt", headers={"User-Agent": "LaTdG reproductor"})
        t = net(urllib.request.urlopen(req, timeout=30).read().decode("utf-8"))
    except Exception:
        continue
    if t:
        g[dia] = t
        prov.discard(dia)
        nous += 1
g["_provisional"] = sorted(prov)
with open(SORTIDA, "w", encoding="utf-8") as f:
    json.dump(dict(sorted(g.items())), f, ensure_ascii=False, separators=(",", ":"))
print(f"Guions: {nous} de nous; sense guió: {', '.join(sorted(dies - set(g))) or '-'}; provisionals: {', '.join(sorted(prov)) or '-'}")
