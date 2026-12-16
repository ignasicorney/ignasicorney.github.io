"""Converteix el full de preguntes del «Bisbal què?» de L'aguait (xlsx) en jocs/dades/bisbalque.js.

Ús: python _eines/bisbalque.py Joc_preguntes_Laguait.xlsx

Format del full: «#NNN pregunta» i, a sota, les opcions «a) …», «b) …», «c) …»; la bona és en negreta.
La columna B de la fila de la pregunta pot portar una nota o un enllaç, que es mostra després de respondre.
Quan l'editor enviï el full actualitzat, cal pujar ULTIMA (darrera pregunta ja publicada) i tornar-ho a executar.
"""
import json, re, sys, openpyxl

ULTIMA = 346  # fins al joc núm. 33 (revisat amb l'Ignasi el 16.12.2026)

TREU = {
    # Incompletes (falta una opció)
    111: "incompleta", 276: "incompleta",
    # Caduquen: càrrecs, partits, composició de plens, categories esportives, coses «d'enguany»
    18: "categoria", 30: "càrrec", 31: "càrrec", 32: "govern", 72: "categoria", 80: "categoria", 120: "enguany",
    132: "mandat", 168: "càrrec", 171: "regidors", 182: "canvia", 198: "canvia", 207: "plantilla", 208: "canvia",
    209: "càrrec", 210: "càrrec", 230: "regidors", 231: "govern", 238: "categoria", 239: "càrrec", 240: "fins ara",
    279: "càrrec", 301: "habitants", 306: "govern", 323: "partits", 324: "partits",
    # Lletres de cançons i himnes
    118: "lletra", 140: "lletra", 330: "lletra",
    # Joc 33: descartades en la revisió
    342: "descartada", 346: "descartada",
    # Repetida (= 75)
    154: "repetida",
}
# Preguntes reformulades perquè no reprodueixin la lletra d'una cançó: núm. -> (pregunta, bona, falsa, falsa)
REFORMULA = {
    336: ("Segons el seu himne, quins són els colors del Bisbal Bàsquet?", "blanc, roig i negre", "blanc, groc i negre", "blanc, verd i negre"),
}
CORREGEIX = [  # (text que hi ha, text correcte)
    ("Peratalalda", "Peratallada"), ("Grammophone", "Gramophone"), ("l'himne l'Atlètic", "l'himne de l'Atlètic"),
    ("frequència", "freqüència"), ("  ", " "), (" dóna ", " dona "), ("Cruílles", "Cruïlles"), (" ?", "?"),
]

def neteja(t):
    t = str(t).strip()
    for a, b in CORREGEIX: t = t.replace(a, b)
    # el municipi sempre sencer
    t = re.sub(r"Cruïlles, Monells i Sant Sadurní(?! de l'Heura)", "Cruïlles, Monells i Sant Sadurní de l'Heura", t)
    return t

def llegeix(cami):
    ws = openpyxl.load_workbook(cami).active
    Q, cur = [], None
    for r in range(1, ws.max_row + 1):
        a, b = ws.cell(r, 1), ws.cell(r, 2)
        if a.value is None: continue
        v = str(a.value).strip()
        m = re.match(r"#(\d+)\s*(.*)", v, re.S)
        if m:
            cur = {"n": int(m.group(1)), "q": neteja(m.group(2)), "ops": [], "bona": [], "nota": neteja(b.value) if b.value else None}
            Q.append(cur); continue
        m = re.match(r"([a-d])\)\s*(.*)", v, re.S)
        if m and cur is not None:
            o = neteja(m.group(2))
            cur["ops"].append(o)
            if a.font.b and o: cur["bona"].append(o)
    return Q

def main(cami):
    Q, out, fora = llegeix(cami), [], []
    for q in Q:
        motiu = TREU.get(q["n"])  # (el full repeteix els números 55 i 56 amb preguntes diferents: cap de les dues no es treu)
        if q["n"] > ULTIMA: motiu = "no publicada"
        elif not motiu and (len(q["ops"]) != 3 or len(q["bona"]) != 1 or len(set(q["ops"])) != 3 or not all(q["ops"])): motiu = "incompleta"
        if motiu: fora.append((q["n"], motiu)); continue
        o = [q["n"], q["q"], q["bona"][0]] + [x for x in q["ops"] if x != q["bona"][0]]
        if q["n"] in REFORMULA: o = [q["n"]] + list(REFORMULA[q["n"]])
        if q["nota"]: o.append(q["nota"])
        out.append(o)
    js = ("// Preguntes del joc «Bisbal què?», cedides per L'aguait (https://laguait.cat/bisbalque/).\n"
          "// Generat amb _eines/bisbalque.py a partir del full de l'editor. Format: [núm., pregunta, bona, falsa, falsa, nota?]\n"
          "window.BISBALQUE = " + json.dumps(out, ensure_ascii=False, indent=0) + ";\n")
    open("jocs/dades/bisbalque.js", "w", encoding="utf-8").write(js)
    print(len(Q), "preguntes al full ·", len(out), "incorporades ·", len(fora), "fora:", fora)

if __name__ == "__main__":
    main(sys.argv[1])
