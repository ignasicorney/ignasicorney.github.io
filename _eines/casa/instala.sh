#!/usr/bin/env bash
# CASA — instal·lació a la Raspberry Pi (01.01.2027)
# Es pot tornar a executar sempre que calgui: actualitza el programa i no toca les dades.
set -euo pipefail
ORIGEN=${CASA_ORIGEN:-https://raw.githubusercontent.com/ignasicorney/ignasicorney.github.io/main/_eines/casa}
PORT_TS=8444   # Tailscale només pot obrir a internet els ports 443, 8443 i 10000: aquest queda sempre tancat
err() { echo "✖ $*" >&2; exit 1; }

[ "$(id -u)" -ne 0 ] || err "Executa-ho amb el teu usuari, no com a root."
command -v tailscale >/dev/null || err "No hi trobo Tailscale."
tailscale status >/dev/null 2>&1 || err "Tailscale no està connectat."

echo "▸ Preparant el sistema…"
if ! python3 -c "import cryptography" 2>/dev/null; then sudo apt-get update -qq && sudo apt-get install -y -qq python3-cryptography; fi
id casa >/dev/null 2>&1 || sudo useradd --system --home-dir /var/lib/casa --shell /usr/sbin/nologin casa
sudo install -d -m 755 /opt/casa
sudo install -d -m 700 -o casa -g casa /var/lib/casa /var/lib/casa/dades /var/lib/casa/copies

echo "▸ Baixant Casa…"
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
for f in servidor.py index.html jspdf.umd.min.js pdf.min.mjs pdf.worker.min.mjs; do curl -fsSL "$ORIGEN/$f" -o "$TMP/$f" || err "No s'ha pogut baixar $f."; done
python3 -m py_compile "$TMP/servidor.py" || err "El programa s'ha baixat malament."
sudo install -m 644 "$TMP/servidor.py" "$TMP/index.html" "$TMP/jspdf.umd.min.js" "$TMP/pdf.min.mjs" "$TMP/pdf.worker.min.mjs" /opt/casa/

if ! sudo test -f /var/lib/casa/dades/claus.json; then
  echo; echo "▸ Ara tria el codi d'accés a Casa."
  sudo -u casa python3 /opt/casa/servidor.py codi </dev/tty
  read -rp "Quan hagis apuntat el codi de recuperació, prem Retorn. " _ </dev/tty
fi

echo "▸ Engegant el servei…"
sudo tee /etc/systemd/system/casa.service >/dev/null <<'U'
[Unit]
Description=Casa (gestor domèstic)
After=network.target
[Service]
User=casa
ExecStart=/usr/bin/python3 /opt/casa/servidor.py
Restart=always
RestartSec=5
NoNewPrivileges=yes
ProtectSystem=strict
ProtectHome=yes
PrivateTmp=yes
PrivateDevices=yes
ReadWritePaths=/var/lib/casa
MemoryMax=600M
[Install]
WantedBy=multi-user.target
U
sudo tee /etc/systemd/system/casa-copia.service >/dev/null <<'U'
[Unit]
Description=Còpia diària de Casa (ja xifrada)
[Service]
Type=oneshot
User=casa
UMask=0077
ExecStart=/bin/sh -c 'cd /var/lib/casa && tar -cf copies/.nova dades && mv copies/.nova copies/casa-$$(date +%%d).tar'
U
sudo tee /etc/systemd/system/casa-copia.timer >/dev/null <<'U'
[Unit]
Description=Còpia diària de Casa
[Timer]
OnCalendar=*-*-* 04:20
Persistent=true
[Install]
WantedBy=timers.target
U
sudo systemctl daemon-reload
sudo systemctl enable -q casa.service casa-copia.timer
sudo systemctl restart casa.service
sudo systemctl start casa-copia.timer
ok=""; for _ in $(seq 20); do curl -fsS http://127.0.0.1:8790/api/estat >/dev/null 2>&1 && { ok=1; break; }; sleep 0.5; done
[ -n "$ok" ] || err "El servei no respon. Passa'm el que surti amb: sudo journalctl -u casa -n 30"

sudo tailscale serve --bg --https=$PORT_TS http://127.0.0.1:8790 >/dev/null || err "Tailscale no ha pogut publicar Casa dins la teva xarxa."
NOM=$(tailscale status --json | python3 -c 'import json,sys; print(json.load(sys.stdin)["Self"]["DNSName"].rstrip("."))')
echo; echo "✔ Casa ja funciona:  https://$NOM:$PORT_TS/"
echo "  Obre-la amb Tailscale engegat, posa-hi el codi i tria la còpia que has baixat del prototip."
