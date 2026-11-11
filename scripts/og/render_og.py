"""Génère les images Open Graph statiques (1200 × 630) dans public/og/.

Usage, depuis la racine du dépôt, avec Playwright pour Python installé :
    python scripts/og/render_og.py

Les polices sont lues dans node_modules (pnpm install préalable).
L'étude de cas Les Cocottes de Diane n'a pas d'image ici : son image OG est
dérivée de sa capture au build par Astro (getImage).
"""

import tempfile
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
FONTS = ROOT / "node_modules" / "@fontsource-variable"
OUT = ROOT / "public" / "og"

CARDS = {
    "default": {
        "bg": "#f4f5f8",
        "fg": "#0e1426",
        "muted": "#4f586b",
        "accent": "#2e43e0",
        "title": "Arthur<br>Dubos",
        "subtitle": "Développeur web fullstack, en Normandie.",
        "detail": "Une boutique Click &amp; Collect en production, une caisse Android utilisée en festival.",
    },
    "samhain-pos": {
        "bg": "#12100e",
        "fg": "#f5f5f4",
        "muted": "#bdb6ae",
        "accent": "#f59e0b",
        "title": "Samhain<br>POS",
        "subtitle": "Une caisse Android hors ligne, utilisée pendant un festival de quatre jours.",
        "detail": "Étude de cas, Arthur Dubos",
    },
}

TEMPLATE = """<!doctype html><html lang="fr"><head><meta charset="utf-8"><style>
@font-face{{font-family:'Instrument';font-weight:400 700;font-stretch:75% 100%;
  src:url('{font}') format('woff2')}}
html,body{{margin:0;width:1200px;height:630px;background:{bg};color:{fg}}}
body{{box-sizing:border-box;padding:64px 72px;display:grid;grid-template-rows:1fr auto;
  border-bottom:16px solid {accent}}}
h1{{margin:0;font:650 140px/0.95 'Instrument';font-stretch:92%;letter-spacing:-0.035em}}
p{{margin:0;font:450 34px/1.3 'Instrument';max-width:900px}}
.detail{{margin-top:14px;font:600 24px/1.3 'Instrument';color:{muted}}}
.url{{position:absolute;top:64px;right:72px;font:600 24px 'Instrument';color:{muted}}}
</style></head><body>
<span class="url">arthurdubos.fr</span>
<h1>{title}</h1>
<div><p>{subtitle}</p><p class="detail">{detail}</p></div>
</body></html>"""


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    font = FONTS / "instrument-sans/files/instrument-sans-latin-standard-normal.woff2"
    if not font.exists():
        raise SystemExit(f"Police introuvable : {font} (lancer pnpm install)")
    fonts = {"font": font.as_uri()}
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page(viewport={"width": 1200, "height": 630})
        # Les pages HTML intermédiaires vivent hors de public/ : rien ne peut être publié par erreur.
        with tempfile.TemporaryDirectory() as tmp:
            for name, card in CARDS.items():
                html_path = Path(tmp) / f"{name}.html"
                html_path.write_text(TEMPLATE.format(**fonts, **card), encoding="utf-8")
                page.goto(html_path.as_uri())
                page.evaluate("document.fonts.ready")
                page.screenshot(path=str(OUT / f"{name}.png"))
        browser.close()


if __name__ == "__main__":
    main()
