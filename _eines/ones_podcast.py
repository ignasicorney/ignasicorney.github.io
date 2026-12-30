#!/usr/bin/env python3
"""30.12.2026: l'ona de so del reproductor del pòdcast (/latdg/). Anchor no deixa que la pàgina llegeixi el so,
i per això es calcula aquí, una sola vegada per episodi, i es desa a latdg/ones/<nom de l'mp3>.bin.
Format: 20 mostres per segon, 9 bytes cada una: 1 de volum (0-255) i 8 amb 16 bandes, de greus a aguts (4 bits cada una).
Ús: ones_podcast.py latdg/episodis.json latdg/ones [màxim d'episodis]"""
import json, os, subprocess, sys, tempfile, urllib.parse, urllib.request
import numpy as np

FPS, SR, N, BANDES = 20, 24000, 1024, 16


def nom(a):
    return urllib.parse.unquote(a).split("?")[0].rsplit("/", 1)[-1].rsplit(".", 1)[0]


def calcula(fitxer):
    cru = subprocess.run(["ffmpeg", "-v", "error", "-i", fitxer, "-ac", "1", "-ar", str(SR), "-f", "s16le", "-"],
                         stdout=subprocess.PIPE, check=True).stdout
    s = np.frombuffer(cru[:len(cru) // 2 * 2], "<i2").astype(np.float32) / 32768
    pas = SR // FPS
    n = len(s) // pas
    if n < FPS:
        raise ValueError("àudio massa curt")
    volum = np.abs(s[:n * pas]).reshape(n, pas).max(1)
    s = np.concatenate([np.zeros(N // 2, np.float32), s, np.zeros(N, np.float32)])
    finestra = np.blackman(N).astype(np.float32)
    talls = 60 * 160 ** (np.arange(BANDES + 1) / BANDES) / (SR / N)
    bandes = np.zeros((n, BANDES), np.float32)
    for i0 in range(0, n, 2000):
        idx = (np.arange(i0, min(n, i0 + 2000)) * pas + pas // 2)[:, None] + np.arange(N)
        m = np.abs(np.fft.rfft(s[idx] * finestra, axis=1)) / N
        for b in range(BANDES):
            x0 = int(talls[b]); x1 = max(x0 + 1, int(np.ceil(talls[b + 1])))
            bandes[i0:i0 + len(m), b] = m[:, x0:x1].max(1)
    for i in range(1, n):  # el mateix esmorteïment que fa el navegador a la sala de control
        bandes[i] = .6 * bandes[i - 1] + .4 * bandes[i]
    db = (20 * np.log10(np.maximum(bandes, 1e-9)) + 100) / 70
    q = np.round(np.clip((db - .25) / .65, 0, 1) * 15).astype(np.uint8)
    surt = np.zeros((n, 1 + BANDES // 2), np.uint8)
    surt[:, 0] = np.round(np.clip(volum, 0, 1) * 255)
    surt[:, 1:] = q[:, ::2] << 4 | q[:, 1::2]
    return surt.tobytes()


def main():
    episodis = json.load(open(sys.argv[1], encoding="utf-8"))["episodis"]
    carpeta = sys.argv[2]
    maxim = int(sys.argv[3]) if len(sys.argv) > 3 else 999
    os.makedirs(carpeta, exist_ok=True)
    fets = errors = 0
    for e in episodis:
        desti = os.path.join(carpeta, nom(e["a"]) + ".bin")
        if os.path.exists(desti) or fets + errors >= maxim:
            continue
        try:
            with tempfile.NamedTemporaryFile(suffix=".mp3") as f:
                req = urllib.request.Request(e["a"], headers={"User-Agent": "Mozilla/5.0 (LaTdG reproductor)"})
                with urllib.request.urlopen(req, timeout=120) as r:
                    while tros := r.read(1 << 20):
                        f.write(tros)
                f.flush()
                dades = calcula(f.name)
            open(desti, "wb").write(dades)
            fets += 1
            print(f"〰️ {e['t']}: {len(dades) // 9 / FPS:.0f} s ({e['dur']}), {len(dades) // 1024} kB")
        except Exception as x:
            errors += 1
            print(f"⚠️ {e['t']}: {x}")
    print(f"{fets} ones noves, {errors} errors")
    if errors and not fets:
        sys.exit(1)


if __name__ == "__main__":
    main()
