#!/usr/bin/env python3
"""21.12.2026 · Desa el text de la sinopsi de cada episodi (L'aguait) a latdg/sinopsis.json,
perquè el reproductor de /latdg/ pugui cercar dins dels continguts. Només demana les que falten.
Llegeix l'API de WordPress de L'aguait (tipus «podcast»); si L'aguait no respon a la màquina
de GitHub, ho prova a través del Worker latdg-lector."""
import html, json, re, sys, urllib.parse, urllib.request

EPISODIS = sys.argv[1] if len(sys.argv) > 1 else "latdg/episodis.json"
SORTIDA = sys.argv[2] if len(sys.argv) > 2 else "latdg/sinopsis.json"
API = "https://laguait.cat/wp-json/wp/v2/podcast?per_page=100&_fields=slug,date,content&page="
LECTOR = "https://latdg-lector.ignasicorney.workers.dev/?url="


def baixa(url):
    for u in (url, LECTOR + urllib.parse.quote(url, safe="")):
        try:
            req = urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0 (LaTdG reproductor)"})
            return json.loads(urllib.request.urlopen(req, timeout=40).read().decode("utf-8"))
        except Exception as e:
            print("No s'ha pogut llegir", u[:90], "·", e)
    return None


def text(h):
    h = re.split(r'<style|<div class="tdg-peu"', h)[0]
    h = re.sub(r"<br\s*/?>|</p>", "\n", h, flags=re.I)
    t = html.unescape(re.sub(r"<[^>]+>", "", h))
    t = re.sub(r"[ \t]+", " ", t)
    t = re.sub(r"\n\s*\n+", "\n", t).strip()
    return re.sub(r"\n?🔎 La TdG ampliada\.?$", "", t).strip()


def slug(e):
    m = re.search(r"laguait\.cat/podcast/([^/\s<>\"]+)", e.get("desc", ""))
    if m:
        return m.group(1).rstrip(".,;)")
    d = e.get("d", "")[:10]  # AAAA-MM-DD (data UTC de l'RSS; el matí coincideix amb la local)
    return f"la-tdg-{d[8:10]}-{d[5:7]}-{d[0:4]}" if d else ""


episodis = json.load(open(EPISODIS, encoding="utf-8"))["episodis"]
try:
    sin = json.load(open(SORTIDA, encoding="utf-8"))
except Exception:
    sin = {}
falten = {s for s in (slug(e) for e in episodis) if s and s not in sin}
# Si l'adreça de L'aguait té una errada (p. ex. el 07.09.2026 és «la-tdg-05-09-2026»), s'aparella per la data
per_data = {e["d"][:10]: slug(e) for e in episodis if slug(e) in falten and e.get("d")}
if not falten:
    print("Totes les sinopsis ja hi són")
    sys.exit(0)
for pagina in range(1, 6):
    llista = baixa(API + str(pagina))
    if not llista:
        break
    for p in llista:
        clau = p.get("slug") if p.get("slug") in falten else per_data.get((p.get("date") or "")[:10])
        if clau in falten:
            t = text((p.get("content") or {}).get("rendered", ""))
            if t:
                sin[clau] = t
                falten.discard(clau)
    if not falten or len(llista) < 100:
        break
with open(SORTIDA, "w", encoding="utf-8") as f:
    json.dump(sin, f, ensure_ascii=False, separators=(",", ":"))
print(f"{len(sin)} sinopsis desades; en falten {len(falten)}: {', '.join(sorted(falten)) or '-'}")
