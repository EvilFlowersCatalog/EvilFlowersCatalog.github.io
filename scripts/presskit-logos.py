"""
Draw the ELVIRA logo files for the press kit (static/presskit/).

The logo is the site's own mark: the word ELVIRA set in Literata, as in the
header, and the red E of the favicon. The letters are written out as SVG
paths, so the files look the same on a computer without Literata.

    python3 -m venv .venv && .venv/bin/pip install fonttools brotli
    .venv/bin/python scripts/presskit-logos.py

PNG copies need rsvg-convert (librsvg); the script prints the commands.
"""

from pathlib import Path

from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parent.parent
FONT = ROOT / 'node_modules/@fontsource-variable/literata/files/literata-latin-standard-normal.woff2'
OUT = ROOT / 'static/presskit'

# Colours from src/css/custom.css
INK = '#1e1b1a'
ACCENT = '#a80331'
WHITE = '#ffffff'


def instance(wght, opsz):
    font = TTFont(FONT)
    return instantiateVariableFont(font, {'wght': wght, 'opsz': opsz})


def outline(font, text, tracking=0.0):
    """Return (path data, bounds) for text in font units, y pointing down."""
    cmap = font.getBestCmap()
    glyphs = font.getGlyphSet()
    upem = font['head'].unitsPerEm
    pen = SVGPathPen(glyphs)
    bounds = BoundsPen(glyphs)
    x = 0
    for i, ch in enumerate(text):
        name = cmap[ord(ch)]
        glyph = glyphs[name]
        matrix = (1, 0, 0, -1, x, 0)
        glyph.draw(TransformPen(pen, matrix))
        glyph.draw(TransformPen(bounds, matrix))
        x += glyph.width
        if i < len(text) - 1:
            x += tracking * upem
    return pen.getCommands(), bounds.bounds


def svg(width, height, body, title):
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width:g} {height:g}" '
        f'width="{width:g}" height="{height:g}" role="img" aria-label="{title}">\n'
        f'<title>{title}</title>\n{body}\n</svg>\n'
    )


def wordmark(font, colour, background=None):
    # Header: weight 650, tracking 0.04em, at about 23 px (optical size 24).
    d, (x0, y0, x1, y1) = outline(font, 'ELVIRA', tracking=0.04)
    pad = 0
    w, h = x1 - x0 + 2 * pad, y1 - y0 + 2 * pad
    bg = f'<rect width="{w:g}" height="{h:g}" fill="{background}"/>\n' if background else ''
    body = f'{bg}<path transform="translate({pad - x0:g} {pad - y0:g})" fill="{colour}" d="{d}"/>'
    return svg(w, h, body, 'ELVIRA')


def icon(font):
    # The favicon: a white E on a red rounded square.
    size, radius = 512, 64
    d, (x0, y0, x1, y1) = outline(font, 'E')
    cap = y1 - y0
    scale = 310 / cap  # cap height of the E in favicon-512.png
    gw, gh = (x1 - x0) * scale, cap * scale
    tx = (size - gw) / 2 - x0 * scale
    ty = (size - gh) / 2 - y0 * scale
    body = (
        f'<rect width="{size}" height="{size}" rx="{radius}" fill="{ACCENT}"/>\n'
        f'<path transform="translate({tx:.2f} {ty:.2f}) scale({scale:.5f})" fill="{WHITE}" d="{d}"/>'
    )
    return svg(size, size, body, 'ELVIRA')


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    word = instance(650, 24)
    (OUT / 'elvira-wordmark.svg').write_text(wordmark(word, INK))
    (OUT / 'elvira-wordmark-red.svg').write_text(wordmark(word, ACCENT))
    (OUT / 'elvira-wordmark-white.svg').write_text(wordmark(word, WHITE))

    heavy = instance(900, 12)
    (OUT / 'elvira-icon.svg').write_text(icon(heavy))

    print('Now render the PNG copies:')
    for name in ('elvira-wordmark', 'elvira-wordmark-red', 'elvira-wordmark-white'):
        print(f'  rsvg-convert -w 2400 -o static/presskit/{name}.png static/presskit/{name}.svg')
    print('  rsvg-convert -w 1024 -o static/presskit/elvira-icon.png static/presskit/elvira-icon.svg')


if __name__ == '__main__':
    main()
