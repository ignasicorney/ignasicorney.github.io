#!/usr/bin/env python3
"""Casa — servidor per a la Raspberry Pi (01.01.2027).

Només escolta a 127.0.0.1; hi entra Tailscale («tailscale serve» i, si s'obre a internet, «tailscale funnel»). Totes les dades i els
fitxers es guarden xifrats (AES-256-GCM). La clau mestra és a l'atzar i es desa embolcallada
dues vegades: amb el codi d'accés i amb el codi de recuperació. Sense cap dels dos no es
pot llegir res, tampoc traient la targeta de la Pi.

Ús:  servidor.py            engega el servidor
     servidor.py codi       posa el codi per primer cop (o el canvia)
     servidor.py prova      comprova un codi sense canviar res
"""
import base64, getpass, hashlib, http.cookies, json, os, re, secrets, shutil, sys, threading, time, urllib.parse
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

AQUI = os.path.dirname(os.path.abspath(__file__))
DADES = os.environ.get("CASA_DADES", "/var/lib/casa/dades")
PORT = int(os.environ.get("CASA_PORT", "8790"))
CLAUS, ESTAT = os.path.join(DADES, "claus.json"), os.path.join(DADES, "casa.bin")
FITXERS, ABANS = os.path.join(DADES, "fitxers"), os.path.join(DADES, "anteriors")
DURADA = 30 * 86400          # una sessió dura 30 dies o fins que la Pi es reinicia
TIPUS = {"pdf": "application/pdf", "jpg": "image/jpeg", "jpeg": "image/jpeg", "png": "image/png", "webp": "image/webp",
         "docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
         "xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
         "pfx": "application/x-pkcs12", "p12": "application/x-pkcs12", "cer": "application/pkix-cert", "crt": "application/pkix-cert",
         "txt": "text/plain; charset=utf-8"}
PANY = threading.Lock()
SESSIONS = {}                # testimoni → (clau mestra, caducitat); només a la memòria
PROVA = threading.Lock()     # els codis es comproven d'un en un, sense aturar la resta
INTENTS = {}                 # adreça → (errors, bloquejada fins a)
ERRORS = []                  # hora de cada error, de tothom
CONEGUDES = set()            # adreces des d'on ja s'ha entrat bé: el límit general no les tanca fora
MINIM = 12


def escriu(cami, b):
    tmp = cami + ".tmp"
    with open(tmp, "wb") as f:
        f.write(b); f.flush(); os.fsync(f.fileno())
    os.replace(tmp, cami)


def xifra(k, b, què):
    n = os.urandom(12)
    return n + AESGCM(k).encrypt(n, b, què.encode())


def desxifra(k, b, què):
    return AESGCM(k).decrypt(b[:12], b[12:], què.encode())


def deriva(codi, sal):
    return hashlib.scrypt(codi.encode(), salt=sal, n=2**15, r=8, p=1, maxmem=2**26, dklen=32)


def embolcalla(codi, mestra):
    sal = os.urandom(16)
    return {"sal": base64.b64encode(sal).decode(), "clau": base64.b64encode(xifra(deriva(codi, sal), mestra, "clau")).decode()}


def obre_clau(codi, fitxer=None):
    """Clau mestra si el codi (o el de recuperació) és bo; si no, None."""
    with open(fitxer or CLAUS, encoding="utf-8") as f:
        c = json.load(f)
    for nom, prova in (("codi", codi), ("recuperacio", re.sub(r"[\s-]", "", codi).upper())):
        try:
            return desxifra(deriva(prova, base64.b64decode(c[nom]["sal"])), base64.b64decode(c[nom]["clau"]), "clau")
        except Exception:
            pass
    return None


def posa_codi():
    for d in (DADES, FITXERS, ABANS):
        os.makedirs(d, mode=0o700, exist_ok=True)
    if os.path.exists(CLAUS):
        mestra = obre_clau(getpass.getpass("Codi actual (o el de recuperació): "))
        if not mestra:
            sys.exit("Aquest codi no és correcte. No s'ha canviat res.")
    else:
        mestra = os.urandom(32)
    while True:
        a = getpass.getpass("Codi nou, de 12 caràcters o més (no es veu mentre l'escrius): ")
        if len(a) < MINIM:
            print("És massa curt."); continue
        if a != a.strip() or not a.isascii() or not a.isprintable():
            print("Fes servir només lletres sense accent, números, guions o punts, i cap espai al començament ni al final."); continue
        if a == getpass.getpass("Torna'l a escriure: "):
            break
        print("No coincideixen.")
    rec = "".join(secrets.choice("ABCDEFGHJKLMNPQRSTUVWXYZ23456789") for _ in range(24))
    escriu(CLAUS, json.dumps({"codi": embolcalla(a, mestra), "recuperacio": embolcalla(rec, mestra)}).encode())
    print("\n  CODI DE RECUPERACIÓ:  " + "-".join(rec[i:i + 6] for i in range(0, 24, 6)))
    print("  Apunta'l en paper o al gestor de contrasenyes. No es tornarà a ensenyar,\n  i sense cap dels dos codis les dades no es poden recuperar.\n")


def llegeix(k):
    if not os.path.exists(ESTAT):
        return {"rev": 0, "dades": None}
    with open(ESTAT, "rb") as f:
        return json.loads(desxifra(k, f.read(), "dades"))


class Casa(BaseHTTPRequestHandler):
    server_version, sys_version, protocol_version = "Casa", "", "HTTP/1.1"
    timeout = 60

    def log_message(self, *a):
        pass

    def respon(self, codi, cos=b"", tipus="application/json; charset=utf-8", extra=(), cau="no-store"):
        if not isinstance(cos, bytes):
            cos = json.dumps(cos, ensure_ascii=False).encode()
        self.send_response(codi)
        for a, b in (("Content-Type", tipus), ("Content-Length", str(len(cos))), ("Cache-Control", cau),
                     ("X-Content-Type-Options", "nosniff"), ("X-Frame-Options", "DENY"), ("Referrer-Policy", "no-referrer"),
                     ("X-Robots-Tag", "noindex"), ("Strict-Transport-Security", "max-age=31536000"), *extra):
            self.send_header(a, b)
        self.end_headers()
        self.wfile.write(cos)

    def clau(self):
        try:
            t = http.cookies.SimpleCookie(self.headers.get("Cookie", ""))["casa"].value
        except Exception:
            return None
        with PANY:
            s = SESSIONS.get(t)
            if s and s[1] < time.time():
                del SESSIONS[t]; s = None
        return s[0] if s else None

    def adreca(self):
        # Només Tailscale parla amb aquest port, i l'última adreça de la capçalera és la que hi posa ell
        return self.headers.get("X-Forwarded-For", "").split(",")[-1].strip() or "local"

    def cos(self, maxim):
        n = int(self.headers.get("Content-Length") or -1)
        if n < 0 or n > maxim:
            self.close_connection = True
            return None
        return self.rfile.read(n)

    def do_GET(self):
        p = urllib.parse.urlparse(self.path).path
        if p in ("/", "/index.html"):
            with open(os.path.join(AQUI, "index.html"), "rb") as f:
                return self.respon(200, f.read(), "text/html; charset=utf-8", [("Content-Security-Policy",
                    "default-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self'; worker-src 'self'; frame-src https://ignasicorney.github.io; base-uri 'none'; form-action 'self'; frame-ancestors 'none'")])
        if p[1:] in ("jspdf.umd.min.js", "pdf.min.mjs", "pdf.worker.min.mjs"):
            with open(os.path.join(AQUI, p[1:]), "rb") as f:
                return self.respon(200, f.read(), "text/javascript; charset=utf-8", cau="private, max-age=604800")
        k = self.clau()
        if p == "/api/estat":
            return self.respon(200, {"dins": bool(k)})
        if not k:
            return self.respon(401, {})
        if p == "/api/dades":
            with PANY:
                return self.respon(200, llegeix(k))
        m = re.fullmatch(r"/api/fitxers/([0-9a-f]{32})", p)
        if m and os.path.exists(os.path.join(FITXERS, m[1])):
            with open(os.path.join(FITXERS, m[1]), "rb") as f:
                b = desxifra(k, f.read(), m[1])
            n = int.from_bytes(b[:2], "big"); nom = b[2:2 + n].decode()
            ext = nom.rsplit(".", 1)[-1].lower()
            mode = "attachment" if ext in ("docx", "xlsx", "pfx", "p12", "cer", "crt") else "inline"
            return self.respon(200, b[2 + n:], TIPUS.get(ext, "application/octet-stream"),
                               [("Content-Disposition", mode + "; filename*=UTF-8''" + urllib.parse.quote(nom, safe=""))])
        self.respon(404, {})

    def escriptura(self):
        # Una altra web no pot posar aquesta capçalera sense permís: evita que escrigui en nom teu
        if self.headers.get("X-Casa") != "1":
            self.close_connection = True
            self.respon(403, {}); return False
        return True

    def do_POST(self):
        if not self.escriptura():
            return
        u = urllib.parse.urlparse(self.path)
        if u.path == "/api/entra":
            b, qui = self.cos(2000), self.adreca()
            with PROVA:
                ara = time.time()
                ERRORS[:] = [x for x in ERRORS if x > ara - 3600]
                n, fins = INTENTS.get(qui, (0, 0))
                if ara < fins or (len(ERRORS) >= 60 and qui not in CONEGUDES):
                    return self.respon(429, {})
                try:
                    codi = str(json.loads(b)["codi"])
                    k = obre_clau(codi) if len(codi) <= 200 else None
                except Exception:
                    k = None
                if not k:
                    n += 1
                    if len(INTENTS) > 5000:
                        INTENTS.clear()
                    INTENTS[qui] = (n, ara + min(86400, 60 * 2 ** (n - 5)) if n >= 5 else 0)
                    ERRORS.append(ara)
                    return self.respon(403, {})
                INTENTS.pop(qui, None); CONEGUDES.add(qui)
            t = secrets.token_urlsafe(32)
            with PANY:
                SESSIONS[t] = (k, time.time() + DURADA)
            return self.respon(200, {}, extra=[("Set-Cookie", f"casa={t}; Path=/; Max-Age={DURADA}; HttpOnly; Secure; SameSite=Strict")])
        k = self.clau()
        if not k:
            self.close_connection = True
            return self.respon(401, {})
        if u.path == "/api/surt":
            with PANY:
                SESSIONS.pop(http.cookies.SimpleCookie(self.headers.get("Cookie", ""))["casa"].value, None)
            return self.respon(200, {}, extra=[("Set-Cookie", "casa=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Strict")])
        if u.path == "/api/fitxers":
            nom = os.path.basename(urllib.parse.parse_qs(u.query).get("nom", [""])[0]).replace("\r", "").replace("\n", "")[:180]
            if nom.rsplit(".", 1)[-1].lower() not in TIPUS:
                self.close_connection = True
                return self.respon(415, {})
            b = self.cos(40_000_000)
            if b is None:
                return self.respon(413, {})
            i, n = secrets.token_hex(16), nom.encode()
            escriu(os.path.join(FITXERS, i), xifra(k, len(n).to_bytes(2, "big") + n + b, i))
            return self.respon(200, {"id": i})
        self.close_connection = True
        self.respon(404, {})

    def do_PUT(self):
        if not self.escriptura():
            return
        k = self.clau()
        if not k or self.path != "/api/dades":
            self.close_connection = True
            return self.respon(404 if k else 401, {})
        b = self.cos(5_000_000)
        try:
            o = json.loads(b); rev = int(o["rev"]); d = o["dades"]
            assert isinstance(d, dict)
        except Exception:
            return self.respon(400, {})
        with PANY:
            ara = llegeix(k)["rev"]
            if rev != ara:
                return self.respon(409, {"rev": ara})
            if os.path.exists(ESTAT):        # es guarden les 200 versions anteriors
                shutil.copyfile(ESTAT, os.path.join(ABANS, f"{ara:08d}.bin"))
                for v in sorted(os.listdir(ABANS))[:-200]:
                    os.remove(os.path.join(ABANS, v))
            escriu(ESTAT, xifra(k, json.dumps({"rev": ara + 1, "dades": d}, ensure_ascii=False).encode(), "dades"))
        self.respon(200, {"rev": ara + 1})


def prova_codi():
    """Diu si el codi que arriba per l'entrada obre les dades d'ara, sense canviar res. També el prova amb els claus.json antics
    que se li passin: en canviar el codi la clau mestra no canvia, i un codi anterior amb el seu claus.json encara serveix."""
    codi = sys.stdin.readline().rstrip("\r\n")
    for f in [CLAUS, *sys.argv[2:]]:
        try:
            k = obre_clau(codi, f)
            if k:
                llegeix(k)
                print(f); sys.exit(0)
        except Exception:
            pass
    sys.exit(1)


if __name__ == "__main__":
    os.umask(0o077)
    if sys.argv[1:2] == ["prova"]:
        prova_codi()
    if sys.argv[1:] == ["codi"]:
        posa_codi()
    else:
        if not os.path.exists(CLAUS):
            sys.exit("Encara no hi ha cap codi: executa «servidor.py codi».")
        ThreadingHTTPServer(("127.0.0.1", PORT), Casa).serve_forever()
