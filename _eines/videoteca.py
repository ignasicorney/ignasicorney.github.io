#!/usr/bin/env python3
"""Llegeix les llistes de YouTube de _data/videoteca_llistes.yml (arxiu personal, una per any)
i de _data/videoteca_tvbe.yml (fons de TVBE) i en desa
els vídeos a _data/videoteca.json, ordenats per la data que porten al títol (al davant,
enganxada, com «090228carnaval» = aammdd, o al final), en ordre cronològic (de gener a desembre). La data es treu del títol i es mostra en format dd.mm.aaaa.

Només hi surten els vídeos públics o ocults («no llistats»): els privats no es poden
reproduir fora de YouTube. Si una llista no es pot llegir, es conserva el que ja hi havia.
Els títols corregits a mà des de la web són a _data/videoteca_titols.json i no es toquen aquí."""
import json, re, subprocess, sys
from datetime import date

FONS = {"anys": "_data/videoteca_llistes.yml", "tvbe": "_data/videoteca_tvbe.yml"}
SORTIDA = "_data/videoteca.json"
try:   # dates posades a mà: {"_dates": {"id del vídeo": "dd.mm.aaaa"}}
    DATES = json.load(open("_data/videoteca_titols.json", encoding="utf-8")).get("_dates", {})
except Exception:
    DATES = {}
MESOS = {m: i for i, noms in enumerate((
    "gener enero", "febrer febrero", "març marzo", "abril", "maig mayo", "juny junio", "juliol julio",
    "agost agosto", "setembre septiembre", "octubre", "novembre noviembre", "desembre diciembre"), 1)
    for m in noms.split()}
SEP = r"\s*[-./_ ]\s*"
INI, FI = r"(?<!\d)", r"\s*[\])]?\s*[.]?\s*$"
FORMATS = [  # (patró, ordre dels grups)
    (INI + r"(\d{4})" + SEP + r"(\d{1,2})" + SEP + r"(\d{1,2})" + FI, "amd"),
    (INI + r"(\d{1,2})" + SEP + r"(\d{1,2})" + SEP + r"(\d{4})" + FI, "dma"),
    (INI + r"(\d{1,2})\s+(?:de\s+|d['’]\s*)?(" + "|".join(MESOS) + r")\s+(?:de\s+|del\s+)?(\d{4})" + FI, "dma"),
    (INI + r"(\d{4})(\d{2})(\d{2})" + FI, "amd"),
    (INI + r"(\d{2})(\d{2})(\d{4})" + FI, "dma"),
    (INI + r"(\d{1,2})" + SEP + r"(\d{1,2})" + SEP + r"(\d{2})" + FI, "dma"),
    (INI + r"(\d{2})" + SEP + r"(\d{1,2})" + SEP + r"(\d{1,2})" + FI, "amd"),
    (INI + r"(\d{2})(\d{2})(\d{2})" + FI, "dma"),
    (INI + r"(\d{2})(\d{2})(\d{2})" + FI, "amd"),
]

DAVANT = [  # data al començament del títol, enganxada o no
    (r"^\s*(\d{4})[-./_ ]?(\d{2})[-./_ ]?(\d{2})(?!\d)", "amd"),
    (r"^\s*(\d{2})[-./_ ]?(\d{2})[-./_ ]?(\d{2})(?!\d)", "amd"),
    (r"^\s*(\d{1,2})[-./_ ](\d{1,2})[-./_ ](\d{4})(?!\d)", "dma"),
    (r"^\s*(\d{2})(\d{2})(\d{4})(?!\d)", "dma"),
]


def separa_data(titol, any_llista):
    """Torna (títol sense la data, data o None). Mana la lectura que cau dins l'any de la llista."""
    t = re.sub(r"\.(mp4|mov|avi|mpe?g|m4v|mkv|wmv)$", "", titol.strip(), flags=re.I)
    trobades = []
    for patro, ordre in FORMATS + DAVANT:
        m = re.search(patro, t, flags=re.I)
        if not m:
            continue
        v = dict(zip(ordre, m.groups()))
        a = int(v["a"])
        if a < 100:   # 09 → 2009, 93 → 1993
            a += 2000 if 2000 + a <= date.today().year + 1 else 1900
        mes = MESOS.get(v["m"].lower()) or int(v["m"])
        try:
            trobades.append((date(a, mes, int(v["d"])), t[m.end():] if patro.startswith("^") else t[:m.start()]))
        except ValueError:
            pass
    trobades = [x for x in trobades if 1950 <= x[0].year <= date.today().year + 1]
    if not trobades:
        return neteja(t), None
    d, resta = next((x for x in trobades if x[0].year == any_llista), trobades[0])
    return neteja(resta) or neteja(t), d


def neteja(t):
    if " " not in t.strip():
        t = t.replace("_", " ")
    t = re.sub(r"[\s\-–—_.,:;|/(\[]+$", "", t)
    t = re.sub(r"(\s+(de|del|el|dia))+$", "", t, flags=re.I)
    t = re.sub(r"\s+", " ", t).strip(" -–—_.,:;|")
    return t[:1].upper() + t[1:]


def baixa(llista):
    r = subprocess.run(["yt-dlp", "--no-warnings", "--flat-playlist", "--extractor-args", "youtube:lang=ca",
                        "-J", "https://www.youtube.com/playlist?list=" + llista], capture_output=True, text=True)
    if r.returncode != 0:
        print("⚠️", llista, r.stderr.strip()[-400:])
        return None
    return json.loads(r.stdout)


def disponible(e):
    return bool(e and e.get("id") and e.get("title")) and e.get("availability") != "private" \
        and not re.match(r"^\[.*\]$", e["title"].strip())


def llegeix_llistes(fitxer):
    """{carpeta: id de la llista}. La carpeta és un any (número) o un nom."""
    llistes = {}
    for l in open(fitxer, encoding="utf-8"):
        m = re.match(r"""^\s*(?:"([^"]+)"|'([^']+)'|([^"'#:]+?))\s*:\s*["']?(?:\S*[?&]list=)?([\w-]+)""", l)
        if m:
            nom = (m.group(1) or m.group(2) or m.group(3)).strip()
            llistes[int(nom) if re.fullmatch(r"\d{4}", nom) else nom] = m.group(4)
    return llistes


def episodi(titol):
    """Número d'episodi: «Capítol 3», «ep. 3», «programa 3», «E03», «#3» o un número al davant («03 …»)."""
    m = re.search(r"\b(?:cap[ií]tol|cap|episodi|programa|ep|e|n[uú]m)\.?\s*(\d{1,3})(?!\d)|#\s*(\d{1,3})(?!\d)|^(\d{1,3})(?!\d)",
                  titol, flags=re.I)
    return int(next(g for g in m.groups() if g)) if m else None


def ordena_episodis(videos):
    numeros = [episodi(v["titol"]) for v in videos]
    if all(n is not None for n in numeros):
        videos[:] = [v for _, v in sorted(zip(numeros, videos), key=lambda x: x[0])]
    elif all(v["_o"] for v in videos):
        videos.sort(key=lambda v: v["_o"])


def llegeix_fons(fitxer, anterior):
    llistes = llegeix_llistes(fitxer)
    abans = {a["any"]: a for a in anterior}
    carpetes = []
    # Els anys, del més nou al més antic; després, les carpetes amb nom, tal com són al fitxer
    ordre = sorted((a for a in llistes if isinstance(a, int)), reverse=True) + [a for a in llistes if isinstance(a, str)]
    for a in ordre:
        antic = abans.get(a)
        if antic and antic["llista"] != llistes[a]:
            antic = None
        j = baixa(llistes[a])
        bons = [e for e in (j or {}).get("entries") or [] if disponible(e)]
        if not bons and antic and antic["videos"]:
            print(f"⚠️ {a}: no se n'ha pogut llegir cap vídeo; es conserva el que hi havia")
            carpetes.append(antic)
            continue
        videos, vistos = [], set()
        for e in bons:
            if e["id"] in vistos:
                continue
            vistos.add(e["id"])
            titol, d = separa_data(e["title"], a)
            if e["id"] in DATES:   # data posada a mà, mana sobre la del títol
                d = date(*map(int, reversed(DATES[e["id"]].split("."))))
            if not d:
                print(f"⚠️ {a}: sense data al títol: {e['title']}")
            elif isinstance(a, int) and d.year != a:
                print(f"⚠️ {a}: la data no és de l'any de la llista: {e['title']}")
            videos.append({"id": e["id"], "titol": titol, "data": d.strftime("%d.%m.%Y") if d else "",
                           "_o": d.isoformat() if d else ""})
        if isinstance(a, int):
            videos.sort(key=lambda v: v["_o"] or "9999")   # de gener a desembre; sense data, al final
        else:
            ordena_episodis(videos)
        for v in videos:
            del v["_o"]
        print(f"{a}: {len(videos)} vídeos visibles (la llista en té {(j or {}).get('playlist_count')})")
        carpetes.append({"any": a, "llista": llistes[a], "videos": videos})
    return recol_loca(carpetes)


# Vídeos que van a part dins de la carpeta d'un any, amb títol propi: (any, títol del grup, patró del títol, títol nou, data)
GRUPS = [(2015, "Debat electoral", r"^(?:debat\s*electoral\W*)?bloc\s*0?(\d+)$", "Bloc {}", "16.05.2015")]


def agrupa(v):
    for a, grup, patro, nou, data in GRUPS:
        m = re.match(patro, v["titol"], flags=re.I)
        if m or v.get("grup") == grup:
            v["grup"] = grup
            v["data"] = v["data"] or data
            if m:
                v["titol"] = nou.format(int(m.group(1)))
            return a
    return None


def recol_loca(carpetes):
    """Cada vídeo va a la carpeta de l'any que porta al títol, sigui quina sigui la llista de YouTube
    on és (si aquell any té carpeta). Sense data, es queda a l'any de la seva llista. Cap de repetit."""
    per_any = {c["any"]: c for c in carpetes if isinstance(c["any"], int)}
    desti, vistos = {a: [] for a in per_any}, set()
    for c in per_any.values():
        for v in c["videos"]:
            if v["id"] in vistos:
                continue
            vistos.add(v["id"])
            a = agrupa(v) or (int(v["data"][-4:]) if v["data"] else c["any"])
            if a != c["any"] and a in per_any:
                print(f"➡️ {v['titol']} ({v['data']}): és a la llista de {c['any']} i va a la carpeta de {a}")
            desti[a if a in per_any else c["any"]].append(v)
    for a, videos in desti.items():
        videos.sort(key=lambda v: (v.get("grup", ""), v["titol"] if v.get("grup") else "",
                                   v["data"].split(".")[::-1] if v["data"] else ["9999"]))   # els grups, al final
        per_any[a]["videos"] = videos
        print(f"Carpeta {a}: {len(videos)} vídeos")
    return carpetes


def main():
    try:
        abans = json.load(open(SORTIDA, encoding="utf-8"))
    except Exception:
        abans = {}
    dades = {clau: llegeix_fons(fitxer, abans.get(clau, [])) for clau, fitxer in FONS.items()}
    with open(SORTIDA, "w", encoding="utf-8") as f:
        json.dump(dades, f, ensure_ascii=False, indent=1)
        f.write("\n")


if __name__ == "__main__":
    main()
