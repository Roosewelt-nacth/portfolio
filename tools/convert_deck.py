"""Turn each Sola Busca scan into two transparent masks: NN.webp (tone: soft shading) and NN-l.webp (line: the dark engraving).
Run with: python -I convert_deck.py <src_dir> <out_dir> [crop_pct]. Colours are applied in CSS, so one file serves both themes."""
import sys, os
import numpy as np
from PIL import Image, ImageFilter
src, out = sys.argv[1], sys.argv[2]
crop = float(sys.argv[3]) if len(sys.argv) > 3 else 0.0
os.makedirs(out, exist_ok=True)
def smooth(x, a, b):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)
JOBS = [(f'{i:02d}', f'{i:02d}.jpg') for i in range(22)] + [('53', '77.jpg')]   # 53 = the golden card (Sola Busca court card no. 77)
for key, srcname in JOBS:
    i = int(key)
    fn = os.path.join(src, srcname)
    try: im = Image.open(fn).convert('L')
    except Exception: continue
    w, h = im.size
    if w != 474:
        im = im.resize((474, round(h * 474 / w)), Image.LANCZOS); w, h = im.size
    if crop:
        dx, dy = int(w * crop), int(h * crop)
        im = im.crop((dx, dy, w - dx, h - dy))
    a = np.asarray(im, dtype=np.float32)
    lo, hi = np.percentile(a, 1.5), np.percentile(a, 97)
    d = np.clip((hi - a) / max(hi - lo, 1), 0, 1)          # 0 = paper, 1 = darkest ink
    tone = np.clip(d ** 1.25, 0, 1)
    line = smooth(d, 0.5, 0.85)
    for name, alpha in ((f'{i:02d}.webp', tone), (f'{i:02d}-l.webp', line)):
        rgba = np.zeros(alpha.shape + (4,), dtype=np.uint8)
        rgba[..., 3] = (alpha * 255).astype(np.uint8)
        Image.fromarray(rgba, 'RGBA').save(os.path.join(out, name), 'WEBP', quality=75, alpha_quality=(25 if name.endswith('l.webp') is False else 35), method=6)
print('ok', len(os.listdir(out)))
