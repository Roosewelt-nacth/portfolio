"""Fetch the remaining Sola Busca trump scans as standard-size (330 px) thumbnails, as Wikimedia asks of automated clients.
Honest generic user agent, a few seconds between requests, back off on any non-200."""
import hashlib, subprocess, time, os
from PIL import Image
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sb'))
UA = 'PortfolioCardFetcher/1.0 (personal website, one-off download of 22 public-domain images)'
def ok(fn):
    try:
        Image.open(fn).verify(); return True
    except Exception:
        return False
for i in range(22):
    fn = f'{i:02d}.jpg'
    if os.path.exists(fn) and ok(fn):
        continue
    name = f'Sola_Busca_tarot_card_{i:02d}.jpg'
    h = hashlib.md5(name.encode()).hexdigest()
    url = f'https://thumb.wikimedia.org/wikipedia/commons/thumb/{h[0]}/{h[:2]}/{name}/330px-{name}'
    wait = 15
    for t in range(4):
        subprocess.run(['curl', '-s', '-A', UA, '-o', fn, url])
        if ok(fn):
            break
        print('retry', i, flush=True)
        time.sleep(wait)
        wait *= 2
    time.sleep(4)
    print('done', i, ok(fn), flush=True)
print('missing', [i for i in range(22) if not ok(f'{i:02d}.jpg')], flush=True)
