#!/usr/bin/env python3
"""Llista els episodis de «Català fàcil» (canal de YouTube @3catcampus) per a la
fitxa de vídeos dels jocs (jocs/catala-facil/): títol, descripció, durada, data,
número de capítol, nivell i la transcripció amb temps (subtítols en català).

Sortida: <dir>/episodis.json i <dir>/transcripcions/<id>.json ([[segon, text], …])
Ús: python _eines/catala_facil.py jocs/dades/catala-facil
"""
import glob, json, os, re, subprocess, sys, time

CANAL = "https://www.youtube.com/@3catcampus"
SORT = sys.argv[1] if len(sys.argv) > 1 else "jocs/dades/catala-facil"
TR = os.path.join(SORT, "transcripcions")
os.makedirs(TR, exist_ok=True)
FP = os.path.join(SORT, "episodis.json")


REG = []   # registre d'errors, es desa al repositori per poder-lo consultar
# Títols en català (sense «lang=ca» YouTube els tradueix a l'anglès) i clients del reproductor
# que no demanen iniciar sessió des dels servidors de GitHub
CLIENTS = ["tv_simply", "web_embedded", "mweb", "default"]
XA = "youtube:lang=ca"


BLOQ = [False]   # YouTube demana «confirma que no ets un bot»: no cal insistir-hi


def ytj(*args, client=None):
    if BLOQ[0] and client:
        return None
    xa = XA + (";player_client=" + client if client else "")
    r = subprocess.run(["yt-dlp", "--no-warnings", "--extractor-args", xa, "-J", *args], capture_output=True, text=True)
    if r.returncode != 0:
        REG.append("yt-dlp %s %s: %s" % (client or "", args[-1], r.stderr.strip()[-300:]))
        if "bot" in r.stderr and client:
            BLOQ[0] = True
        print("yt-dlp:", r.stderr[-500:], file=sys.stderr)
        return None
    try:
        return json.loads(r.stdout)
    except Exception:
        return None


def es_cf(t):
    t = (t or "").lower()
    return "català fàcil" in t or "catala facil" in t or "#catalàfàcil" in t or "#catalafacil" in t


# ---- números ordinals en català («vint-i-unè capítol») ----
UN = {1: "unè", 2: "dosè", 3: "tresè", 4: "quatrè", 5: "cinquè", 6: "sisè", 7: "setè", 8: "vuitè", 9: "novè"}
SOL = {1: "primer", 2: "segon", 3: "tercer", 4: "quart", 5: "cinquè", 6: "sisè", 7: "setè", 8: "vuitè", 9: "novè",
       10: "desè", 11: "onzè", 12: "dotzè", 13: "tretzè", 14: "catorzè", 15: "quinzè", 16: "setzè", 17: "dissetè",
       18: "divuitè", 19: "dinovè", 20: "vintè", 30: "trentè", 40: "quarantè", 50: "cinquantè", 60: "seixantè",
       70: "setantè"}
DES = {20: "vint-i-", 30: "trenta-", 40: "quaranta-", 50: "cinquanta-", 60: "seixanta-"}
ORD = {v: k for k, v in SOL.items()}
for d, pre in DES.items():
    for u, w in UN.items():
        ORD[pre + w] = d + u
ORD["desè"] = ORD["dessè"] = 10


def capitol(desc):
    t = (desc or "").lower().replace("’", "'")
    m = re.search(r"([a-zàèéíòóúïü\-]+) (?:capítol|episodi)", t)
    if m and m.group(1) in ORD:
        return ORD[m.group(1)]
    m = re.search(r"(?:capítol|episodi) (\d{1,2})\b", t)
    return int(m.group(1)) if m else None


def nivell_de(text, num):
    t = (text or "").lower()
    for clau, nom in (("acollida", "Acollida"), ("iniciació", "Iniciació"), ("inicial", "Iniciació"), ("base", "Base")):
        if clau in t:
            return nom
    if num:
        return "Acollida" if num <= 12 else "Iniciació" if num <= 24 else "Base"
    return ""


# ---- transcripció amb temps a partir dels subtítols VTT ----
def segons(h):
    p = h.replace(",", ".").split(":")
    p = [float(x) for x in p]
    while len(p) < 3:
        p.insert(0, 0)
    return p[0] * 3600 + p[1] * 60 + p[2]


def llegeix_vtt(fitx):
    cues, t0, linies = [], None, []

    def tanca():
        if t0 is not None and linies:
            cues.append((t0, [re.sub(r"<[^>]+>", "", l).strip() for l in linies]))

    for l in open(fitx, encoding="utf-8"):
        l = l.rstrip("\n")
        if "-->" in l:
            tanca()
            t0, linies = segons(l.split("-->")[0].strip()), []
        elif l == "":
            tanca()
            t0, linies = None, []
        elif t0 is not None:
            linies.append(l)
    tanca()
    # Els subtítols automàtics repeteixen la línia anterior a cada indicació: ens quedem amb el que és nou
    sortida, vist = [], ""
    for t, ls in cues:
        ls = [x for x in ls if x]
        if not ls:
            continue
        nou = ls[-1] if len(ls) > 1 and ls[0] == vist else " ".join(ls)
        if nou and nou != vist and not (sortida and sortida[-1][1] == nou):
            sortida.append([round(t, 1), nou])
        vist = ls[-1]
    return sortida


def subtitols(vid):
    desti = os.path.join(TR, vid + ".json")
    if os.path.exists(desti) and os.path.getsize(desti) > 100:
        return json.load(open(desti, encoding="utf-8")).get("font", "manual")
    for f in glob.glob("/tmp/cf_*"):
        os.remove(f)
    # Primer els subtítols fets a mà; si no n'hi ha, els automàtics
    if BLOQ[0]:
        return ""
    for opcio, font in (("--write-subs", "manual"), ("--write-auto-subs", "automàtic")):
      for c in CLIENTS:
        r = subprocess.run(["yt-dlp", "--no-warnings", "--extractor-args", XA + ";player_client=" + c,
                            "--skip-download", opcio, "--sub-langs", "ca,ca-ES,ca-orig",
                            "--sub-format", "vtt", "-o", "/tmp/cf_%(id)s.%(ext)s",
                            "https://www.youtube.com/watch?v=" + vid], capture_output=True, text=True)
        if r.returncode != 0:
            REG.append("subtítols %s %s %s: %s" % (font, c, vid, r.stderr.strip()[-300:]))
            if "bot" in r.stderr:
                BLOQ[0] = True
                return ""
            time.sleep(1)
            continue
        fitx = glob.glob("/tmp/cf_%s*.vtt" % vid)
        if fitx:
            linies = llegeix_vtt(fitx[0])
            if linies:
                json.dump({"font": font, "linies": linies}, open(desti, "w", encoding="utf-8"), ensure_ascii=False)
                return font
        break   # el client ha funcionat però no hi ha subtítols d'aquest tipus
    return ""


anteriors = {}
if os.path.exists(FP):
    try:
        anteriors = {v["id"]: v for v in json.load(open(FP, encoding="utf-8"))["episodis"]}
    except Exception:
        pass

# 1. Llistes del canal: les de «Català fàcil» donen el nivell i l'ordre
llistes = [{"id": e.get("id"), "titol": e.get("title")}
           for e in ((ytj("--flat-playlist", CANAL + "/playlists") or {}).get("entries") or [])]
print("Llistes del canal:", [l["titol"] for l in llistes])

videos, ordre = {}, []
for ll in llistes:
    if not es_cf(ll["titol"]):
        continue
    p = ytj("--flat-playlist", "https://www.youtube.com/playlist?list=" + ll["id"]) or {}
    for i, e in enumerate(p.get("entries") or []):
        vid = e.get("id")
        if not vid:
            continue
        v = videos.setdefault(vid, {"id": vid, "titol": e.get("title"), "durada": e.get("duration"), "llistes": []})
        v["llistes"].append({"titol": ll["titol"], "pos": i + 1})
        if vid not in ordre:
            ordre.append(vid)
    time.sleep(1)

# 2. Vídeos del canal: els que diuen «Català fàcil» al títol o a la descripció
tots = (ytj("--flat-playlist", CANAL + "/videos") or {}).get("entries") or []
print("Vídeos al canal:", len(tots))
for e in tots:
    vid = e.get("id")
    if not vid or vid in videos:
        continue
    a = anteriors.get(vid)
    if es_cf(e.get("title")) or (a and a.get("es_cf")):
        videos[vid] = {"id": vid, "titol": e.get("title"), "durada": e.get("duration"), "llistes": []}
        ordre.append(vid)
    elif False and a is None and (e.get("duration") or 0) >= 120:   # desactivat: YouTube bloqueja GitHub i feia perdre 40 minuts
        info = ytj("--skip-download", "https://www.youtube.com/watch?v=" + vid)
        time.sleep(1)
        if info and es_cf((info.get("description") or "") + " " + " ".join(info.get("tags") or [])):
            videos[vid] = {"id": vid, "titol": info.get("title"), "durada": info.get("duration"), "llistes": [],
                           "descripcio": info.get("description") or "", "data": info.get("upload_date")}
            ordre.append(vid)
print("Episodis de Català fàcil:", len(videos))

# 3. Detall i subtítols de cada episodi
for vid in ordre:
    v, a = videos[vid], anteriors.get(vid, {})
    if not v.get("descripcio"):
        if a.get("descripcio") and a.get("titol") == v.get("titol"):
            v["descripcio"], v["data"] = a["descripcio"], a.get("data")
        else:
            info = None
            for c in CLIENTS:
                info = ytj("--skip-download", "https://www.youtube.com/watch?v=" + vid, client=c)
                time.sleep(1)
                if info:
                    break
            if info:
                v["descripcio"] = info.get("description") or ""
                v["data"] = info.get("upload_date")
                v["durada"] = info.get("duration") or v.get("durada")
                v["titol"] = info.get("title") or v.get("titol")
    v["es_cf"] = True
    v["subtitols"] = subtitols(vid)
    time.sleep(1)

# Ordre de publicació: la pestanya de vídeos del canal va del més nou al més antic
pos_canal = {e.get("id"): i for i, e in enumerate(tots)}
eps = [videos[i] for i in ordre]
eps.sort(key=lambda e: (e.get("data") or "", -pos_canal.get(e["id"], -1)))
for i, e in enumerate(eps):
    e["num"] = i + 1
    ll = [l["titol"] for l in e["llistes"]]
    nom = re.sub(r"^Català fàcil,?\s*", "", ll[0]).strip() if ll else "Vida quotidiana i cultura"
    e["nivell"] = nom[:1].upper() + nom[1:]
open(os.path.join(SORT, "registre.txt"), "w", encoding="utf-8").write(time.strftime("%d.%m.%Y %H:%M") + "\n" + "\n".join(REG[:200]) + "\n")
json.dump({"actualitzat": time.strftime("%Y-%m-%d"), "llistes": llistes, "episodis": eps},
          open(FP, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("Desats", len(eps), "episodis;", sum(1 for e in eps if e.get("subtitols")), "amb transcripció")
