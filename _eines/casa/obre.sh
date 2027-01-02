#!/usr/bin/env bash
# CASA — l'obre a internet, amb codi, igual que l'arbre (02.01.2027)
# Per tornar-la a tancar:  sudo tailscale funnel --https=8443 off
set -euo pipefail
PORT=8443
err() { echo "✖ $*" >&2; exit 1; }
BASE=https://raw.githubusercontent.com/ignasicorney/ignasicorney.github.io/main/_eines/casa
bash <(curl -fsSL "$BASE/instala.sh") || err "No s'ha pogut actualitzar Casa."
NOM=$(tailscale status --json | python3 -c 'import json,sys; print(json.load(sys.stdin)["Self"]["DNSName"].rstrip("."))')
ALTRE=$(sudo tailscale serve status --json | python3 -c '
import json,sys
c=json.load(sys.stdin) or {}
for h,w in (c.get("Web") or {}).items():
    if h.endswith(":'$PORT'"):
        for v in (w.get("Handlers") or {}).values():
            if v.get("Proxy")!="http://127.0.0.1:8790": print(v.get("Proxy") or "una altra web")
')
[ -z "$ALTRE" ] || err "El port $PORT ja el fa servir $ALTRE. No he canviat res: passa'm aquest missatge."
echo
echo "Ara Casa s'obrirà a internet. Qualsevol podrà arribar a la pantalla del codi,"
echo "i el codi serà l'única cosa que protegirà els DNI, els informes mèdics i els rebuts."
echo "Per això primer l'has de canviar: fes-lo llarg (12 caràcters o més) i que no l'usis enlloc més."
read -rp "Vols continuar? Escriu sí o no: " R </dev/tty
case "$R" in [sS]*) ;; *) echo "D'acord, continua tancada."; exit 0;; esac
sudo -u casa python3 /opt/casa/servidor.py codi </dev/tty || err "No s'ha canviat el codi, i per això no l'he oberta."
trap 'echo; echo "(Ctrl+C no copia: aquí s'\''ignora. Apunta el codi en paper i prem Retorn.)"' INT
echo "Apunta el codi de recuperació EN PAPER. No el copiïs amb Ctrl+C ni en facis cap captura."
until read -rp "Quan el tinguis apuntat, prem Retorn. " _ </dev/tty; do :; done
trap - INT
clear || true
sudo systemctl restart casa.service
sudo tailscale funnel --bg --https=$PORT http://127.0.0.1:8790 || err "Tailscale no l'ha pogut obrir. Passa'm aquest missatge."
echo; echo "✔ Casa ja s'obre des de qualsevol lloc:  https://ignasicorney.github.io/casa"
echo "  (o directament https://$NOM:$PORT/)"
echo "  Per tancar-la: sudo tailscale funnel --https=$PORT off"
