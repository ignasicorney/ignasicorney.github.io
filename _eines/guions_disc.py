#!/usr/bin/env python3
"""21.12.2026 · Text del guió definitiu de cada episodi per a la cerca del reproductor de /latdg/.
Llegeix la carpeta laTdG/guions del disc dur (WebDAV) i desa el text a latdg/guions.json
({"AAAA-MM-DD": text}). Si un dia té més d'un guió, s'agafa el darrer desat al disc.
Només torna a baixar un guió si ha canviat (mateix fitxer i mateixa data de desat = no es toca).
Els dies d'episodi sense guió al disc es transcriuen de l'àudio (laTdG/programes/MM.AAAA/AAAAMMDD.mp3)
i queden a «_pendents» (la cerca encara no els fa servir) fins que l'Ignasi els valida; un cop
validats passen a la clau del dia i a «_transcrits».
Necessita els secrets MEDIA_SERVER_USER i MEDIA_SERVER_PASSWORD (els del disc dur)."""
import base64, email.utils, io, json, os, re, sys, unicodedata, urllib.error, urllib.parse, urllib.request
import xml.etree.ElementTree as ET

BASE = "http://egfb567.glddns.com:8081/disk1_part1"
USUARI, CONTRA = os.environ.get("MEDIA_SERVER_USER", ""), os.environ.get("MEDIA_SERVER_PASSWORD", "")
EPISODIS = sys.argv[1] if len(sys.argv) > 1 else "latdg/episodis.json"
SORTIDA = sys.argv[2] if len(sys.argv) > 2 and not sys.argv[2].startswith("--") else "latdg/guions.json"
AUTH = "Basic " + base64.b64encode((USUARI + ":" + CONTRA).encode()).decode()
NOM = re.compile(r"^Guió de(?:l |\s*l')(\d\d)\.(\d\d)\.(\d{4})(?:-\d+)?\.docx$")
D = "{DAV:}"
PROPFIND = (b'<?xml version="1.0" encoding="utf-8"?><D:propfind xmlns:D="DAV:"><D:prop>'
            b'<D:resourcetype/><D:getlastmodified/></D:prop></D:propfind>')


def url(rel, carpeta=False):
    return BASE + "/" + "/".join(urllib.parse.quote(p, safe="") for p in rel.split("/")) + ("/" if carpeta else "")


def carpeta(rel):
    """[(nom, és_carpeta, segons)] dels fills directes de la carpeta."""
    req = urllib.request.Request(url(rel, True), data=PROPFIND, method="PROPFIND",
                                 headers={"Authorization": AUTH, "Depth": "1", "Content-Type": "application/xml; charset=utf-8"})
    cos = urllib.request.urlopen(req, timeout=120).read()
    propi = urllib.parse.urlparse(url(rel, True)).path.rstrip("/")
    fills = []
    for r in ET.fromstring(cos).iter(D + "response"):
        href = (r.findtext(D + "href") or "").strip()
        cami = urllib.parse.urlparse(href).path.rstrip("/")
        if not href or urllib.parse.unquote(cami) == urllib.parse.unquote(propi):
            continue
        nom = unicodedata.normalize("NFC", urllib.parse.unquote(cami.split("/")[-1]))
        es_c = r.find(f".//{D}collection") is not None or href.endswith("/")
        t = 0
        m = r.findtext(f".//{D}getlastmodified")
        if m:
            try:
                t = int(email.utils.parsedate_to_datetime(m.strip()).timestamp())
            except Exception:
                pass
        fills.append((nom, es_c, t))
    return fills


def net(t):
    t = re.sub(r"\{\{[^}]*\}\}", "", t)
    t = re.sub(r"\[\d+\]", "", t)
    t = re.sub(r"[ \t]+", " ", t)
    return re.sub(r"\n\s*\n+", "\n", t).strip()


def text_docx(dades):
    import docx
    d = docx.Document(io.BytesIO(dades))
    parts = [p.text for p in d.paragraphs]
    for taula in d.tables:
        for fila in taula.rows:
            parts.append(" · ".join(c.text.strip() for c in fila.cells if c.text.strip()))
    return net("\n".join(parts))


if not USUARI:
    sys.exit("Falten els secrets del disc dur (MEDIA_SERVER_USER i MEDIA_SERVER_PASSWORD): no es llegeixen els guions")
dies = {e["d"][:10] for e in json.load(open(EPISODIS, encoding="utf-8"))["episodis"] if e.get("d")}
tria = {}
arrel = carpeta("laTdG/guions")
for c in ["laTdG/guions"] + ["laTdG/guions/" + n for n, es_c, _ in arrel if es_c]:
    for n, es_c, t in (arrel if c == "laTdG/guions" else carpeta(c)):
        m = None if es_c else NOM.match(n)
        if m:
            dia = f"{m[3]}-{m[2]}-{m[1]}"
            if dia in dies and (dia not in tria or t > tria[dia][0]):
                tria[dia] = (t, c + "/" + n)
try:
    g = json.load(open(SORTIDA, encoding="utf-8"))
except Exception:
    g = {}
fets = g.pop("_fitxers", {})
g.pop("_provisional", None)
if "--nomes-falten" in sys.argv:  # quants dies caldria transcriure (per saber si cal instal·lar Whisper)
    pend = g.get("_pendents", {})
    print(len([d for d in dies - set(tria) if d not in g and d not in pend]))
    sys.exit(0)
nous = 0
for dia, (t, cami) in sorted(tria.items()):
    clau = f"{cami}|{t}"
    if fets.get(dia) == clau and dia in g:
        continue
    try:
        req = urllib.request.Request(url(cami), headers={"Authorization": AUTH})
        text = text_docx(urllib.request.urlopen(req, timeout=600).read())
    except Exception as e:
        print("⚠️", cami, e)
        continue
    if text:
        g[dia], fets[dia] = text, clau
        nous += 1
# Dies d'episodi sense guió al disc ni text: transcripció de l'àudio de l'episodi
pendents = g.pop("_pendents", {})
falten = sorted(d for d in dies - set(tria) if d not in g and d not in pendents)
transcrits = set(g.pop("_transcrits", []))
if falten:
    import subprocess
    import numpy as np
    from faster_whisper import WhisperModel
    model = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8")
    for dia in falten:
        a, m, d = dia.split("-")
        cami = f"laTdG/programes/{m}.{a}/{a}{m}{d}.mp3"
        try:
            req = urllib.request.Request(url(cami), headers={"Authorization": AUTH})
            open("/tmp/ep.mp3", "wb").write(urllib.request.urlopen(req, timeout=600).read())
            pcm = subprocess.run(["ffmpeg", "-nostdin", "-loglevel", "error", "-i", "/tmp/ep.mp3", "-ac", "1", "-ar", "16000",
                                  "-f", "s16le", "-"], check=True, capture_output=True).stdout
            segs, _ = model.transcribe(np.frombuffer(pcm, np.int16).astype(np.float32) / 32768.0,
                                       language="ca", vad_filter=True, beam_size=5)
            text = "\n".join(x.text.strip() for x in segs if x.text.strip())
        except Exception as e:
            print("⚠️", cami, e)
            continue
        if text:
            pendents[dia] = text
            print(f"🎙️ {cami} transcrit ({len(text)} caràcters): pendent de validar")
for d in tria:  # si després hi posen el guió, mana el guió
    transcrits.discard(d)
    pendents.pop(d, None)
g["_transcrits"] = sorted(transcrits)
g["_pendents"] = pendents
g["_fitxers"] = fets
with open(SORTIDA, "w", encoding="utf-8") as f:
    json.dump(dict(sorted(g.items())), f, ensure_ascii=False, separators=(",", ":"))
print(f"Guions del disc: {nous} de nous o canviats; dies d'episodi sense guió al disc: {', '.join(sorted(dies - set(tria))) or '-'}")
