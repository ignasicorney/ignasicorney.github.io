#!/usr/bin/env bash
# =============================================================================
# BUCLE DEL PÒDCAST — 21.12.2026
# L'horari de GitHub («schedule») no arriba o arriba hores tard (el 21.12.2026
# no va arrencar cap vegada). Com fa latdg/bots, el workflow es queda en marxa
# unes 5 h 50 min i es torna a llançar ell mateix. Cada 5 minuts, de 08.00 a
# 11.15 (hora de la Bisbal) i mentre l'episodi del dia no hi sigui, llegeix
# l'RSS i, si hi ha episodi nou, el desa a latdg/episodis.json. També desa el
# text de les sinopsis de L'aguait (latdg/sinopsis.json) per a la cerca.
# =============================================================================
set -u
DURADA=${DURADA:-21000}   # 5 h 50 min
PAS=300
FI=$((SECONDS + DURADA))

cal_mirar() {
  python3 - <<'PY'
import json, sys
from datetime import datetime
from zoneinfo import ZoneInfo
ara = datetime.now(ZoneInfo("Europe/Madrid"))
if not (8 <= ara.hour < 11 or (ara.hour == 11 and ara.minute < 15)):
    sys.exit(1)
try:
    d = json.load(open("latdg/episodis.json", encoding="utf-8"))["episodis"][0]["d"]
    if datetime.fromisoformat(d).astimezone(ara.tzinfo).date() != ara.date():
        sys.exit(0)
    # 21.12.2026: l'episodi ja hi és; es continua mirant mentre falti la sinopsi del dia
    sin = json.load(open("latdg/sinopsis.json", encoding="utf-8"))
    sys.exit(1 if ara.strftime("la-tdg-%d-%m-%Y") in sin else 0)
except Exception:
    sys.exit(0)
PY
}

mira() {
  git pull -q --rebase 2>/dev/null || true
  cal_mirar || return 0
  echo "$(date '+%H.%M') · es llegeix l'RSS"
  python3 _eines/podcast_latdg.py latdg/episodis.json || return 0
  python3 _eines/sinopsis_latdg.py latdg/episodis.json latdg/sinopsis.json || true
  python3 _eines/guions_latdg.py latdg/episodis.json latdg/guions.json || true
  git add latdg/episodis.json latdg/sinopsis.json latdg/guions.json
  git diff --cached --quiet && return 0
  git commit -qm "Pòdcast La TdG: episodis actualitzats"
  for i in 1 2 3; do git pull -q --rebase && git push -q && { echo "🎙️ Episodi nou desat."; return 0; }; sleep 5; done
}

# En arrencar, una vegada: les sinopsis que faltin (només demana les que no hi són).
sinopsis_inicial() {
  python3 _eines/sinopsis_latdg.py latdg/episodis.json latdg/sinopsis.json || true
  python3 _eines/guions_latdg.py latdg/episodis.json latdg/guions.json || true
  git add latdg/sinopsis.json latdg/guions.json
  git diff --cached --quiet && return 0
  git commit -qm "Pòdcast La TdG: sinopsis i guions per a la cerca"
  for i in 1 2 3; do git pull -q --rebase && git push -q && return 0; sleep 5; done
}

git config user.name "github-actions[bot]"
git config user.email "41898283+github-actions[bot]@users.noreply.github.com"
sinopsi_fet=""
while :; do
  [ -z "$sinopsi_fet" ] && { sinopsis_inicial; sinopsi_fet=1; }
  mira
  ara=$(date +%s)
  espera=$(( PAS - (ara % PAS) + 20 ))
  [ $((SECONDS + espera + 60)) -ge $FI ] && break
  sleep "$espera"
done
