# glow.py: the tree's lights turned down, as a crop of the still, for the lights to breathe.  python glow.py DIR STILLS ids...
# DIR holds glow_ID.png from layers.mjs (GLOW=0.55); STILLS the approved still masters (still_ID.png).
import json, os, sys
import numpy as np
from PIL import Image
d, stills, ids = sys.argv[1], sys.argv[2], sys.argv[3:]
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..")
out = os.path.join(root, "public", "pictures", "3", "wide"); book = os.path.join(root, "assets", "depth", "glow-wide.json")
data = json.load(open(book)) if os.path.exists(book) else {}
for id in ids:
    a = np.asarray(Image.open(f"{stills}/still_{id}.png").convert("RGB"), int); b = Image.open(f"{d}/glow_{id}.png").convert("RGB")
    h, w = a.shape[:2]; m = np.abs(a - np.asarray(b, int)).max(2) > 3; ys, xs = np.where(m)
    x0, y0, x1, y1 = xs.min() // 2 * 2, ys.min() // 2 * 2, min(w, xs.max() + 2), min(h, ys.max() + 2)
    crop = b.crop((x0, y0, x1, y1)); crop.save(os.path.join(out, f"{id}-dim.avif"), quality=62, speed=4); crop.save(os.path.join(out, f"{id}-dim.webp"), quality=82, method=5)
    data[id] = [round(v, 5) for v in (x0 / w, y0 / h, (x1 - x0) / w, (y1 - y0) / h)]
    print(id, crop.size, os.path.getsize(os.path.join(out, f"{id}-dim.avif")) // 1024, "KB avif")
json.dump(data, open(book, "w")); m = os.path.join(out, "map.json"); mp = json.load(open(m)); mp["glow"] = data; json.dump(mp, open(m, "w"), separators=(",", ":"))
