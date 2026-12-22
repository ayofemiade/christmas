# small.py: the snow's depth pictures, half the size they were painted, the nearest of each 2 by 2 kept, so a flake
# never shows on the edge of something in front of it.   python small.py DIR
import glob, os, sys
import numpy as np
from PIL import Image
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..")
for f in sorted(glob.glob(os.path.join(sys.argv[1], "small_*.png"))):
    name = os.path.basename(f)[6:-4]; shape = "phone" if name.endswith("-phone") else "wide"; id = name.replace("-phone", "")
    z = np.asarray(Image.open(f))[..., 0]; h, w = z.shape; z = z[: h // 2 * 2, : w // 2 * 2].reshape(h // 2, 2, w // 2, 2).min(axis=(1, 3))
    out = os.path.join(root, "public", "pictures", "3", shape, "d"); os.makedirs(out, exist_ok=True)
    Image.fromarray(z).convert("RGB").save(os.path.join(out, id + ".webp"), lossless=True, method=6)
print(sum(os.path.getsize(p) for p in glob.glob(os.path.join(root, "public", "pictures", "3", "*", "d", "*.webp"))) // 1024, "KB in all")
# the list of places with a depth picture goes into map.json (and assets/journey/rig/export.py keeps it there)
import json
for shape in ("wide", "phone"):
    ids = sorted(os.path.basename(p)[:-5] for p in glob.glob(os.path.join(root, "public", "pictures", "3", shape, "d", "*.webp")))
    json.dump(ids, open(os.path.join(root, "assets", "depth", f"snow-{shape}.json"), "w"))
    m = os.path.join(root, "public", "pictures", "3", shape, "map.json"); mp = json.load(open(m)); mp["depth"] = ids; json.dump(mp, open(m, "w"), separators=(",", ":"))
