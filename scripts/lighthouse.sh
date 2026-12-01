#!/usr/bin/env bash
# Auditoría Lighthouse (rendimiento, accesibilidad, buenas prácticas, SEO) de varias páginas.
# Uso: npm run build && npm run lighthouse [-- /ruta/ /otra-ruta/]
# Necesita Google Chrome o Chromium. Si no hay navegador, avisa y termina sin error.
set -u
CHROME="${CHROME_PATH:-$(command -v google-chrome || command -v chromium || command -v chromium-browser || true)}"
if [ -z "$CHROME" ]; then echo "Lighthouse: no hay navegador disponible, se omite."; exit 0; fi
export CHROME_PATH="$CHROME"

PUERTO=4399
python3 -m http.server $PUERTO --directory dist > /tmp/sf-preview.log 2>&1 &
PID=$!
trap 'kill $PID 2>/dev/null' EXIT
sleep 2

# Qué páginas se miden:
# - Si se pasan rutas como argumento (npm run lighthouse -- /glosario/ /cuentos/x/), solo esas.
# - Si no: portada, algunos listados, la primera ficha de cada sección y, además, las fichas nuevas o
#   cambiadas en esta rama respecto a main (así cada revisión mide lo que ha tocado).
if [ "$#" -gt 0 ]; then
  PAGINAS="$*"
else
  BASE="/ /empieza/ /falacias/ /para/9-12/ /glosario/ /falacias/causa-falsa/"
  PRIMERAS="$(for D in src/content/*/; do ls "$D"*.md 2>/dev/null | head -1; done)"
  CAMBIADAS="$( { git diff --name-only origin/main -- src/content 2>/dev/null; git ls-files --others --exclude-standard -- src/content 2>/dev/null; } | grep '\.md$' )"
  FICHAS="$(printf '%s\n%s\n' "$PRIMERAS" "$CAMBIADAS" | grep -v '^$' | sed -E 's#src/content/([^/]+)/([^/]+)\.md#/\1/\2/#')"
  PAGINAS="$(printf '%s\n' $BASE $FICHAS | awk '!visto[$0]++')"
fi
echo "| Página | Rendimiento | Accesibilidad | Buenas prácticas | SEO |"
echo "|---|---|---|---|---|"
for P in $PAGINAS; do
  timeout 180 npx -y lighthouse@latest "http://localhost:$PUERTO$P" --quiet \
    --chrome-flags="--headless=new --no-sandbox" --output=json --output-path=/tmp/sf-lh.json >/dev/null 2>&1 \
    && node -e "const c=require('/tmp/sf-lh.json').categories;const s=k=>c[k]?Math.round(c[k].score*100):'—';console.log('| $P | '+[s('performance'),s('accessibility'),s('best-practices'),s('seo')].join(' | ')+' |')" \
    || echo "| $P | error | | | |"
done
