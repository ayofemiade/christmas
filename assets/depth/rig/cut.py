# cut.py: turns layers.mjs output into the two layers of a resting picture.  python cut.py DIR id cut [tag]
# back_ID: the approved still, with what the front layer hides painted in from the plate (only near its edge).
# front_ID: the near things alone, cut where the model says, with their ink outline kept on them.
import sys, json
import numpy as np
from PIL import Image, ImageFilter
d, id, cut = sys.argv[1], sys.argv[2], float(sys.argv[3]); tag = sys.argv[4] if len(sys.argv) > 4 else ""
metres = lambda v: 0.3 * 400 ** (v / 255)
still = np.asarray(Image.open(f"{d}/full_{id}{tag}.png").convert("RGB"), float)
plate = np.asarray(Image.open(f"{d}/plate_{id}{tag}_{int(cut)}.png").convert("RGB"), float)
z = np.asarray(Image.open(f"{d}/depth_{id}{tag}.png"))[..., 0]
near = (metres(z.astype(float)) < cut) & (z < 255)
grow = lambda m, n: np.asarray(Image.fromarray((m * 255).astype("uint8")).filter(ImageFilter.MaxFilter(n))) > 127
blur = lambda m, r: np.asarray(Image.fromarray((m * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(r)), float) / 255
# the front keeps a 2 px ring, where its outline is drawn; the edge of that ring is softened by a pixel
a = np.clip(blur(grow(near, 5), 0.8) * 1.15, 0, 1); a[near] = 1
h, w = near.shape; ys, xs = np.where(a > 0.01)
x0, y0, x1, y1 = max(0, xs.min() - 2), max(0, ys.min() - 2), min(w, xs.max() + 3), min(h, ys.max() + 3)
front = np.dstack([still, a * 255]).astype("uint8")[y0:y1, x0:x1]
Image.fromarray(front, "RGBA").save(f"{d}/front_{id}{tag}.png")
# behind the front: the plate, far enough out for the largest move (2.5% of the width), blended into the still
k = blur(grow(near, 2 * int(w * 0.012) + 1), 3); k[grow(near, 9)] = 1
back = still * (1 - k[..., None]) + plate * k[..., None]
Image.fromarray(back.round().astype("uint8")).save(f"{d}/back_{id}{tag}.png")
json.dump({"box": [round(v, 5) for v in (x0 / w, y0 / h, (x1 - x0) / w, (y1 - y0) / h)], "size": [int(x1 - x0), int(y1 - y0)]}, open(f"{d}/front_{id}{tag}.json", "w"))
print(id, tag, "front box", x0, y0, x1, y1, "front px", int(near.sum()), "changed in back", int((k > 0.01).sum()))
# What the website gets: the two small pieces, and where they go. Only the part of the back that changed is sent.
import os
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..")
shape = "phone" if tag else "wide"; out = os.path.join(root, "public", "pictures", "3", shape)
ys, xs = np.where(k > 0.004); bx0, by0, bx1, by1 = xs.min() // 2 * 2, ys.min() // 2 * 2, min(w, xs.max() + 2), min(h, ys.max() + 2)
behind = Image.fromarray(back.round().astype("uint8")).crop((bx0, by0, bx1, by1)); fr = Image.fromarray(front, "RGBA")
for name, im in ((f"{id}-behind", behind), (f"{id}-front", fr)):
    im.save(os.path.join(out, name + ".avif"), quality=60, speed=4); im.save(os.path.join(out, name + ".webp"), quality=80, method=5)
    print(name, os.path.getsize(os.path.join(out, name + ".avif")) // 1024, "KB avif")
book = os.path.join(root, "assets", "depth", f"layers-{shape}.json"); data = json.load(open(book)) if os.path.exists(book) else {}
data[id] = {"behind": [round(v, 5) for v in (bx0 / w, by0 / h, (bx1 - bx0) / w, (by1 - by0) / h)], "front": json.load(open(f"{d}/front_{id}{tag}.json"))["box"]}
json.dump(data, open(book, "w"), indent=1); m = os.path.join(out, "map.json"); mp = json.load(open(m)); mp["layers"] = data; json.dump(mp, open(m, "w"), separators=(",", ":"))
