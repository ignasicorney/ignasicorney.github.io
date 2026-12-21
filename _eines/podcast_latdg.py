#!/usr/bin/env python3
"""Llegeix l'RSS del pòdcast La Torre de Guaita i en desa els episodis a latdg/episodis.json
(el llegeix el reproductor de https://ignasicorney.github.io/latdg/)."""
import html, json, re, sys, urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime

RSS = "https://anchor.fm/s/115b6ee58/podcast/rss"
SORTIDA = sys.argv[1] if len(sys.argv) > 1 else "latdg/episodis.json"
IT = "{http://www.itunes.com/dtds/podcast-1.0.dtd}"


def net(t, maxim=400):
    t = re.sub(r"<br\s*/?>|</p>", "\n", t or "", flags=re.I)
    t = html.unescape(re.sub(r"<[^>]+>", "", t))
    t = re.sub(r"[ \t]+", " ", t)
    t = re.sub(r"\n\s*\n+", "\n", t).strip()
    return t if len(t) <= maxim else t[:maxim].rsplit(" ", 1)[0] + "…"


def durada(v):
    v = (v or "").strip()
    if not v:
        return ""
    if v.isdigit():
        s = int(v)
        h, m, s = s // 3600, s % 3600 // 60, s % 60
    else:
        p = [int(x) for x in v.split(":")]
        while len(p) < 3:
            p.insert(0, 0)
        h, m, s = p
    return f"{h}:{m:02d}:{s:02d}" if h else f"{m}:{s:02d}"


# El paràmetre «nc» salta la memòria cau de l'RSS (sense ell, s'hi pot quedar hores la versió antiga)
req = urllib.request.Request(RSS + "?nc=" + str(int(datetime.now(timezone.utc).timestamp())),
                             headers={"User-Agent": "Mozilla/5.0 (LaTdG reproductor)", "Cache-Control": "no-cache", "Pragma": "no-cache"})
arrel = ET.fromstring(urllib.request.urlopen(req, timeout=60).read())
canal = arrel.find("channel")
img = canal.find(IT + "image")
episodis = []
for it in canal.findall("item"):
    enc = it.find("enclosure")
    if enc is None or not enc.get("url"):
        continue
    try:
        data = parsedate_to_datetime(it.findtext("pubDate")).astimezone(timezone.utc).isoformat()
    except Exception:
        data = ""
    eimg = it.find(IT + "image")
    episodis.append({
        "t": (it.findtext("title") or "").strip(),
        "d": data,
        "a": enc.get("url"),
        "dur": durada(it.findtext(IT + "duration")),
        "desc": net(it.findtext("description") or it.findtext(IT + "summary")),
        "img": eimg.get("href") if eimg is not None else "",
    })
episodis.sort(key=lambda e: e["d"], reverse=True)

# "vist": quan l'acció ha vist l'episodi per primer cop a l'RSS (per saber quant triga l'RSS a recollir-lo)
try:
    abans = {e["a"]: e.get("vist", "") for e in json.load(open(SORTIDA, encoding="utf-8"))["episodis"]}
except Exception:
    abans = None
ara = datetime.now(timezone.utc).replace(microsecond=0).isoformat()
for e in episodis:
    if abans is not None:
        e["vist"] = abans.get(e["a"]) or ara
if not episodis:
    sys.exit("L'RSS no té episodis: no es toca el fitxer")

dades = {
    "titol": (canal.findtext("title") or "La Torre de Guaita").strip(),
    "imatge": img.get("href") if img is not None else "",
    "episodis": episodis,
}
with open(SORTIDA, "w", encoding="utf-8") as f:
    json.dump(dades, f, ensure_ascii=False, separators=(",", ":"))
print(f"{len(episodis)} episodis desats a {SORTIDA}")
