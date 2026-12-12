#!/usr/bin/env python3
"""Subtítols de «Català fàcil» des de 3Cat (YouTube bloqueja els servidors de GitHub).

Busca els capítols de la sèrie a 3cat.cat, en baixa els subtítols en català i els
aparella amb els episodis de YouTube de episodis.json per la durada (és el mateix
vídeo). Escriu transcripcions/<id de YouTube>.json i completa episodis.json.

Ús: python _eines/catala_facil_3cat.py jocs/dades/catala-facil
"""
import glob, json, os, re, subprocess, sys, time, urllib.request

SORT = sys.argv[1] if len(sys.argv) > 1 else "jocs/dades/catala-facil"
TR = os.path.join(SORT, "transcripcions")
os.makedirs(TR, exist_ok=True)
FP = os.path.join(SORT, "episodis.json")
REG = []
UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131 Safari/537.36",
      "Accept-Language": "ca,es;q=0.8"}

PAGINES = [
    "https://www.3cat.cat/tv3/sx3/catala-facil/capitols/",
    "https://www.3cat.cat/tv3/sx3/catala-facil/",
    "https://www.3cat.cat/3cat/catala-facil/capitols/",
    "https://www.3cat.cat/3cat/coleccio/30698/",
    "https://www.3cat.cat/campus/",
]


def baixa(url):
    try:
        req = urllib.request.Request(url, headers=UA)
        return urllib.request.urlopen(req, timeout=40).read().decode("utf-8", "replace")
    except Exception as e:
        REG.append("pàgina %s: %s" % (url, e))
        return ""


# ---- 1. identificadors dels vídeos de 3Cat
ids = []
for u in PAGINES:
    html = baixa(u)
    trobats = re.findall(r"/video/(\d{6,8})/", html) + re.findall(r'"id"\s*:\s*(\d{7})\b', html)
    # també les temporades que la pàgina enllaça
    for t in set(re.findall(r'href="(/[^"]*catala-facil[^"]*(?:temporada|capitols)[^"]*)"', html)):
        trobats += re.findall(r"/video/(\d{6,8})/", baixa("https://www.3cat.cat" + t))
    REG.append("pàgina %s: %d identificadors" % (u, len(set(trobats))))
    for i in trobats:
        if i not in ids:
            ids.append(i)
# Més capítols: variants de les pàgines (temporades, paginació) i l'API de 3Cat amb l'identificador del programa
BASE = "https://www.3cat.cat/3cat/catala-facil/capitols/"
variants = [BASE + q for q in ("?temporada=3", "?temporada=PUTEMP_3", "?pagina=2", "?pagina=3", "?temporada=3&pagina=2",
                                "temporada/3/", "temporada-3/", "?ordre=capitol&pagina=2")]
html0 = baixa(BASE)
pistes = sorted(set(re.findall(r'(?:href|"url")\s*[=:]\s*"([^"]*(?:temporada|pagina|page)[^"]*)"', html0)))[:40]
REG.append("pistes de navegació: " + " | ".join(pistes))
for x in pistes:
    if x.startswith("/"):
        variants.append("https://www.3cat.cat" + x)
progs = set(re.findall(r'"(?:programatv_id|programa_id|id_programa|programaId|idPrograma)"\s*:\s*"?(\d+)', html0))
apis = sorted(set(re.findall(r'https?://api[^"\s]*3cat\.cat[^"\s]*', html0)))[:20]
REG.append("programes: %s · API vistes: %s" % (sorted(progs), " | ".join(apis)))
for pid in progs:
    for q in ("https://api.3cat.cat/videos?_format=json&programatv_id=%s&items_pagina=200&ordre=capitol&version=2.0" % pid,
              "https://api.3cat.cat/videos?_format=json&programatv_id=%s&items_pagina=200&pagina=2&ordre=capitol&version=2.0" % pid):
        variants.append(q)
for u in variants:
    html = baixa(u)
    nous = [i for i in re.findall(r"/video/(\d{6,8})/", html) + re.findall(r'"id"\s*:\s*"?(\d{7})\b', html) if i not in ids]
    REG.append("variant %s: %d nous" % (u, len(set(nous))))
    for i in nous:
        if i not in ids:
            ids.append(i)
print("Identificadors de 3Cat:", len(ids))


# ---- 2. dades i subtítols de cada vídeo (yt-dlp sap llegir 3cat.cat)
def segons(h):
    p = [float(x) for x in h.replace(",", ".").split(":")]
    while len(p) < 3:
        p.insert(0, 0)
    return p[0] * 3600 + p[1] * 60 + p[2]


def llegeix_sub(fitx):
    cues, t0, linies = [], None, []

    def tanca():
        if t0 is not None and linies:
            cues.append([round(t0, 1), " ".join(re.sub(r"<[^>]+>", "", l).strip() for l in linies).strip()])

    for l in open(fitx, encoding="utf-8", errors="replace"):
        l = l.rstrip("\r\n")
        if "-->" in l:
            tanca()
            t0, linies = segons(l.split("-->")[0].strip().split(" ")[0]), []
        elif l.strip() == "":
            tanca()
            t0, linies = None, []
        elif t0 is not None:
            linies.append(l)
    tanca()
    out = []
    for t, x in cues:
        if x and not (out and out[-1][1] == x):
            out.append([t, x])
    return out


videos3 = []
for i in ids:
    url = "https://www.3cat.cat/3cat/catala-facil/video/%s/" % i
    r = subprocess.run(["yt-dlp", "--no-warnings", "-J", url], capture_output=True, text=True)
    if r.returncode != 0:
        REG.append("3Cat %s: %s" % (i, r.stderr.strip()[-250:]))
        continue
    info = json.loads(r.stdout)
    titol = info.get("title") or ""
    serie = " ".join(str(info.get(k) or "") for k in ("series", "description", "uploader", "album"))
    if "fàcil" not in (titol + serie).lower() and "facil" not in (titol + serie).lower():
        continue
    for f in glob.glob("/tmp/c3_*"):
        os.remove(f)
    subprocess.run(["yt-dlp", "--no-warnings", "--skip-download", "--write-subs", "--sub-langs", "all",
                    "-o", "/tmp/c3_%(id)s.%(ext)s", url], capture_output=True, text=True)
    fitx = [f for f in glob.glob("/tmp/c3_*") if f.endswith((".vtt", ".srt"))]
    fitx.sort(key=lambda f: (".ca" not in f, f))
    linies = llegeix_sub(fitx[0]) if fitx else []
    videos3.append({"id3": i, "titol": titol, "descripcio": info.get("description") or "",
                    "durada": info.get("duration") or 0, "linies": linies})
    REG.append("3Cat %s · %s · %ss · %d línies" % (i, titol, info.get("duration"), len(linies)))
    time.sleep(0.5)
print("Vídeos de Català fàcil a 3Cat:", len(videos3), "· amb subtítols:", sum(1 for v in videos3 if v["linies"]))

# ---- 3. aparellar amb YouTube: durada semblant (6 s com a molt) i, sobretot, contingut.
# Molts capítols duren gairebé el mateix, i per això es compara el títol de YouTube amb el
# text dels subtítols de 3Cat i es busca el millor repartiment global (algorisme hongarès).
import unicodedata
import numpy as np
from scipy.optimize import linear_sum_assignment
STOP = set("catala facil 3catcampus campus quina quan fem servir diferencia entre vol dir com que els les per una amb "
           "del dels son esta important tan significa sempre alguna cosa catalunya".split())


def paraules(x):
    x = unicodedata.normalize("NFD", (x or "").lower())
    x = "".join(c for c in x if unicodedata.category(c) != "Mn")
    return [w for w in re.findall(r"[a-z]{3,}", x) if w not in STOP]


d = json.load(open(FP, encoding="utf-8"))
eps = d["episodis"]
cos = [set(paraules(" ".join(t for _, t in v["linies"]) + " " + v["titol"] + " " + v["descripcio"])) for v in videos3]
C = np.full((len(eps), len(videos3)), 1e6)
for k, e in enumerate(eps):
    tw = paraules(str(e.get("titol", "")).split("|")[0])
    for j, v in enumerate(videos3):
        dif = abs((e.get("durada") or 0) - (v["durada"] or 0))
        if not v["durada"] or dif > 6:
            continue
        ov = sum(1 for w in tw if w in cos[j] or (len(w) >= 5 and any(b.startswith(w[:5]) for b in cos[j]))) / max(1, len(tw))
        C[k, j] = -ov * 100 + dif * 2
usat3 = set()
for f in glob.glob(os.path.join(TR, "*.json")):
    os.remove(f)
for e in eps:
    for c in ("id3cat", "titol3cat", "titolCurt", "temporada", "capitol"):
        e.pop(c, None)
    e["subtitols"] = ""
if len(eps) and len(videos3):
    for k, j in zip(*linear_sum_assignment(C)):
        if C[k, j] >= 1e5:
            continue
        usat3.add(j)
        e, v = eps[k], videos3[j]
        e["id3cat"], e["titol3cat"] = v["id3"], v["titol"]
        if not e.get("descripcio"):
            e["descripcio"] = v["descripcio"]
        if v["linies"]:
            json.dump({"font": "3Cat", "linies": v["linies"]},
                      open(os.path.join(TR, e["id"] + ".json"), "w", encoding="utf-8"), ensure_ascii=False)
            e["subtitols"] = "3Cat"
        REG.append("aparellat: %s ⇄ %s (%.0f)" % (e["titol"][:60], v["titol"], -C[k, j]))
for j, v in enumerate(videos3):
    if j not in usat3:
        REG.append("sense parella a YouTube: %s (%ss)" % (v["titol"], v["durada"]))
# Títol curt de 3Cat («T1xC3 - La meva família»), nivell per temporada i ordre de la sèrie
NIV = {1: "Acollida", 2: "Iniciació", 3: "Base"}
for e in eps:
    m = re.match(r"T(\d+)xC(\d+)\s*-\s*(.+)", e.get("titol3cat") or "")
    if m:
        e["temporada"], e["capitol"], e["titolCurt"] = int(m.group(1)), int(m.group(2)), m.group(3).strip()
        e["nivell"] = NIV.get(e["temporada"], e.get("nivell"))
    else:
        e["nivell"] = "Altres"
eps.sort(key=lambda e: (e.get("temporada") or 9, e.get("capitol") or 999, e.get("num") or 0))
for i, e in enumerate(eps):
    e["num"] = i + 1
d["episodis"] = eps
json.dump(d, open(FP, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
open(os.path.join(SORT, "registre-3cat.txt"), "w", encoding="utf-8").write(
    time.strftime("%d.%m.%Y %H:%M") + "\n" + "\n".join(REG) + "\n")
print("Episodis amb transcripció:", sum(1 for e in eps if e.get("subtitols")))
