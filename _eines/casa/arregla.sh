#!/usr/bin/env bash
# CASA — arregla el codi d'accés (02.01.2027)
# Primer prova els codis que tens. Només si no n'hi ha cap de bo, aparta les dades (no les esborra) i comença amb un codi nou.
set -euo pipefail
BASE=${CASA_ORIGEN:-https://raw.githubusercontent.com/ignasicorney/ignasicorney.github.io/main/_eines/casa}
LLOC=/var/lib/casa; PROG=/opt/casa/servidor.py
err() { echo "✖ $*" >&2; exit 1; }
trap 'echo; echo "(Ctrl+C aquí s'\''ignora, perquè no quedi res a mitges.)"' INT
llegeix() { RES=""; until read -rp "$1" RES </dev/tty; do :; done; }   # no va dins de $(…): allà Ctrl+C ho pararia tot
obre() { printf '%s\n' "$1" | sudo -u casa python3 "$PROG" prova; }

echo "Això arregla el codi de Casa. En començar es tancarà la sessió que tens oberta."
llegeix "Ja tens la còpia sencera (casa-copia-sencera.json) a Baixades? Escriu sí o no: "; R=$RES
case "$R" in [sS]*) ;; *) echo "D'acord, no he tocat res. Baixa-la primer."; exit 0;; esac

bash <(curl -fsSL "$BASE/instala.sh") || err "No s'ha pogut actualitzar Casa. Les dades són com estaven."

echo; echo "▸ Provem els codis que tens. Aquí veuràs el que escrius, i no es bloqueja."
BO=""
while :; do
  llegeix "Escriu el teu codi o el de recuperació (o prem Retorn si no en tens cap més): "; C=$RES
  [ -n "$C" ] || break
  if obre "$C"; then BO=1; echo "✔ Aquest és bo."; break; else echo "  Aquest no obre Casa."; fi
done

if [ -n "$BO" ]; then
  echo "Les dades es queden com estan. Ara pots posar un codi nou, si vols."
  llegeix "Vols canviar-lo? Escriu sí o no: "; R=$RES
  case "$R" in [sS]*) NOU="";; *) clear || true; echo "✔ Fet. Entra a Casa amb aquest mateix codi: https://ignasicorney.github.io/casa"; exit 0;; esac
else
  echo; echo "Cap codi no és bo. Apartaré les dades d'ara sense esborrar-les i tornarem a posar la còpia."
  llegeix "Continuo? Escriu sí o no: "; R=$RES
  case "$R" in [sS]*) NOU=1;; *) echo "D'acord, les dades són com estaven."; exit 0;; esac
  VELL="$LLOC/dades-$(date +%Y%m%d-%H%M%S)"
  sudo systemctl stop casa.service
  sudo mv "$LLOC/dades" "$VELL"
  sudo install -d -m 700 -o casa -g casa "$LLOC/dades"
fi

echo; echo "▸ Ara tria el codi. No es veu mentre l'escrius, i te'l demanarà dues vegades."
[ -n "$NOU" ] || echo "  Primer et demanarà el codi actual: és el que acabes de provar."
until sudo -u casa python3 "$PROG" codi </dev/tty; do echo "  Torna-hi."; done
echo "Apunta el codi de recuperació EN PAPER, sense fer-ne cap captura."
llegeix "Quan el tinguis apuntat, prem Retorn. "
clear || true
echo "▸ Comprovem que els has apuntat bé. Aquí veuràs el que escrius."
for Q in "el codi nou" "el codi de recuperació"; do
  until llegeix "Escriu $Q: "; obre "$RES"; do echo "  No és aquest. Torna-ho a provar."; done
  echo "  ✔ Correcte."
done
clear || true
sudo systemctl restart casa.service
ok=""; for _ in $(seq 20); do curl -fsS http://127.0.0.1:8790/api/estat >/dev/null 2>&1 && { ok=1; break; }; sleep 0.5; done
[ -n "$ok" ] || err "El servei no respon. Passa'm el que surti amb: sudo journalctl -u casa -n 30"
echo "✔ Codi nou a punt. Entra a Casa: https://ignasicorney.github.io/casa"
[ -z "$NOU" ] || echo "  Prem «Recupera una còpia» i tria casa-copia-sencera.json, a Baixades. No tanquis la pàgina fins que digui «Tot afegit»."
