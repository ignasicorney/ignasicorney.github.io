#!/usr/bin/env python3
"""Llegeix les llistes de YouTube de _data/videoteca_llistes.yml (una per any) i en desa
els vídeos a _data/videoteca.json, ordenats per la data que porten al títol (al davant,
enganxada, com «090228carnaval» = aammdd, o al final), en ordre cronològic (de gener a desembre). La data es treu del títol i es mostra en format dd.mm.aaaa.

Només hi surten els vídeos públics o ocults («no llistats»): els privats no es poden
reproduir fora de YouTube. Si una llista no es pot llegir, es conserva el que ja hi havia.
Els títols corregits a mà des de la web són a _data/videoteca_titols.json i no es toquen aquí."""
import json, re, subprocess, sys
from datetime import date

LLISTES = "_data/videoteca_llistes.yml"
SORTIDA = "_data/videoteca.json"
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
        a += 2000 if a < 100 else 0
        mes = MESOS.get(v["m"].lower()) or int(v["m"])
        try:
            trobades.append((date(a, mes, int(v["d"])), t[m.end():] if patro.startswith("^") else t[:m.start()]))
        except ValueError:
            pass
    trobades = [x for x in trobades if 1990 <= x[0].year <= date.today().year + 1]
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


def main():
    llistes = {}
    for l in open(LLISTES, encoding="utf-8"):
        m = re.match(r"""^\s*["']?(\d{4})["']?\s*:\s*["']?(?:\S*[?&]list=)?([\w-]+)""", l)
        if m:
            llistes[int(m.group(1))] = m.group(2)
    try:
        abans = {a["any"]: a for a in json.load(open(SORTIDA, encoding="utf-8"))["anys"]}
    except Exception:
        abans = {}
    anys = []
    for a in sorted(llistes, reverse=True):
        antic = abans.get(a)
        if antic and antic["llista"] != llistes[a]:
            antic = None
        j = baixa(llistes[a])
        bons = [e for e in (j or {}).get("entries") or [] if disponible(e)]
        if not bons and antic and antic["videos"]:
            print(f"⚠️ {a}: no se n'ha pogut llegir cap vídeo; es conserva el que hi havia")
            anys.append(antic)
            continue
        videos, vistos = [], set()
        for e in bons:
            if e["id"] in vistos:
                continue
            vistos.add(e["id"])
            titol, d = separa_data(e["title"], a)
            if not d:
                print(f"⚠️ {a}: sense data al títol: {e['title']}")
            elif d.year != a:
                print(f"⚠️ {a}: la data no és de l'any de la llista: {e['title']}")
            videos.append({"id": e["id"], "titol": titol, "data": d.strftime("%d.%m.%Y") if d else "",
                           "_o": d.isoformat() if d else ""})
        videos.sort(key=lambda v: v.pop("_o") or "9999")   # de gener a desembre; sense data, al final
        print(f"{a}: {len(videos)} vídeos visibles (la llista en té {(j or {}).get('playlist_count')})")
        anys.append({"any": a, "llista": llistes[a], "videos": videos})
    with open(SORTIDA, "w", encoding="utf-8") as f:
        json.dump({"anys": anys}, f, ensure_ascii=False, indent=1)
        f.write("\n")


if __name__ == "__main__":
    main()
