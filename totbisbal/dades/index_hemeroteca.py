# Genera totbisbal/dades/hemeroteca.json: un sol índex perquè el cercador de l'hemeroteca
# (bot) pugui buscar a tot l'arxiu de totbisbal amb una sola petició.
# Cada element: [secció, enllaç, data, títol, entradeta, text normalitzat]
import json, re, sys, unicodedata, glob, os
D = sys.argv[1]
def norm(s):
    s = unicodedata.normalize("NFD", str(s or "").lower())
    s = "".join(c for c in s if not unicodedata.combining(c))
    s = re.sub(r"[‘’´`]", "'", s)
    return re.sub(r"\s+", " ", s).strip()
def j(n): return json.load(open(os.path.join(D, n + ".json"), encoding="utf-8"))
B = "https://ignasicorney.github.io/totbisbal"
out = []
for sec in ["noticies", "articles", "entrevistes", "reportatges"]:
    txt = j("text-" + sec)
    for x in j(sec):
        autor = x[3] if sec != "noticies" else ""
        out.append([sec, f"{B}/{sec}/{x[0]}.html", x[1][:10], x[2], x[4] or "",
                    norm(" ".join([x[2], x[3] or "", x[4] or "", txt.get(str(x[0]), "")]))])
for x in j("videoteca"):
    out.append(["videoteca", f"{B}/videoteca/#v{x[0]}", x[1][:10], x[2], x[3] or "", norm(x[2] + " " + (x[3] or ""))])
for x in j("agenda"):
    t = " ".join(str(v) for v in x[4:11] if v)
    out.append(["agenda", f"{B}/agenda/", x[1][:10], x[4], (x[6] or "") , norm(t)])
for f in sorted(glob.glob(os.path.join(D, "premsa-*.json"))):
    for x in json.load(open(f, encoding="utf-8")):
        out.append(["premsa", x[2], x[0][:10], x[1], x[3] or "", norm(x[1] + " " + (x[4] or ""))])
json.dump(out, open(os.path.join(D, "hemeroteca.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
from collections import Counter
print(len(out), Counter(o[0] for o in out))
