# export.py: turns the painted travels into the website's files, and paints the two washes between now and then.
#   python assets/journey/rig/export.py DIR wide|phone
# DIR holds the folders made by build.mjs. Run assets/motion/rig/export.py for version 3 first: it makes the stations.
import glob, json, os, sys
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from PIL import Image
from scipy import ndimage as N
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..")
Q = 42
def keep(im, to, q=Q): os.makedirs(os.path.dirname(to), exist_ok=True); im.save(to + ".avif", quality=q, speed=4); im.save(to + ".webp", quality=q + 22, method=5); return os.path.getsize(to + ".avif"), os.path.getsize(to + ".webp")
def one(job):
    f, to = job; done = [to + e for e in (".avif", ".webp")]
    if all(os.path.exists(d) and os.path.getsize(d) and os.path.getmtime(d) > os.path.getmtime(f) for d in done): return tuple(map(os.path.getsize, done))
    return keep(Image.open(f).convert("RGB"), to)
def noise(h, w, seed):
    """Soft uneven noise, like water in paper."""
    r = np.random.default_rng(seed); out = np.zeros((h, w)); k = 1.0
    for s in (h / 3, h / 8, h / 20, h / 60): g = N.gaussian_filter(r.standard_normal((h, w)), s, mode="wrap"); out += k * g / g.std(); k *= 0.55
    return out / out.std()
def wash(A, B, centre, seed, n=16):
    """The colour soaks out of the first picture, then the second one is there. It starts at the branch and has a wet edge."""
    h, w = A.shape[:2]; y, x = np.mgrid[0:h, 0:w]; far = np.hypot((x - centre[0] * w) / h, (y - centre[1] * h) / h); d = far / far.max() + 0.07 * noise(h, w, seed); d = (d - d.min()) / (d.max() - d.min())
    grey = A @ np.array([0.35, 0.5, 0.15]); sepia = np.clip(grey[..., None] * np.array([0.62, 0.55, 0.45]) + np.array([86, 72, 54]), 0, 255); s = lambda v: np.clip(v, 0, 1) ** 2 * (3 - 2 * np.clip(v, 0, 1))
    for i in range(n):
        p = i / (n - 1); front = -0.02 + p * 1.46; first = s((front - d) / 0.2 + 0.0)[..., None]; second = s((front - 0.2 - d) / 0.24)[..., None]; edge = np.exp(-(((front - 0.2 - d) / 0.03) ** 2))[..., None] * 0.10 * (0 < i < n - 1)
        yield (A if i == 0 else B if i == n - 1 else np.clip((A * (1 - first) + sepia * first) * (1 - second) + B * second, 0, 255) * (1 - edge))
if __name__ == "__main__":
    src, shape = sys.argv[1:3]; out = os.path.join(root, "public", "pictures", "3", shape); info = json.load(open(os.path.join(root, "assets", "motion", "motion.json")))[shape]; travels, jobs = {}, []
    for f in sorted(glob.glob(os.path.join(src, shape, "*.json"))):
        name = os.path.basename(f)[:-5]; travels[name] = json.load(open(f)); jobs += [(p, os.path.join(out, "t", name, os.path.basename(p)[-6:-4])) for p in sorted(glob.glob(os.path.join(src, shape, name + "_[0-9][0-9].png")))]
    with ProcessPoolExecutor(6) as pool: sizes = list(pool.map(one, jobs))
    size = (1280, 720) if shape == "wide" else (552, 1200); still = lambda n: np.asarray(Image.open(os.path.join(out, n + ".webp")).convert("RGB").resize(size, Image.LANCZOS), float)
    for name, a, b, centre, seed in (("wash-1", "3.4a", "4.1a", (0.6, 0.62) if shape == "wide" else (0.62, 0.52), 4), ("wash-2", "4.3a", "5.1a", (0.46, 0.45) if shape == "wide" else (0.4, 0.44), 9)):
        A, B = still(a), still(b)
        if name == "wash-2": frames = list(wash(B, A, centre, seed))[::-1]; frames = [np.clip(f, 0, 255) for f in frames]
        else: frames = list(wash(A, B, centre, seed))
        for i, f in enumerate(frames): sizes.append(keep(Image.fromarray(f.astype("uint8")), os.path.join(out, "t", name, f"{i:02d}"), 46))
        travels[name] = {"n": len(frames)}
    last = os.path.join(src, shape, "6.4c-6.5_last.png")
    if os.path.exists(last): keep(Image.open(last).convert("RGB"), os.path.join(out, "6.5"), 60)
    for n in ("1.1a", "1.2-bare", "1.2-tree", "1.3-bare", "1.3-branch", "1.4-empty", "1.4-bus", "1.4-closed", "3.4b", "4.3b", "6.4a-wide", "6.4b-wide", "6.4b", "6.4a-star"):
        for e in ("avif", "webp"):
            if os.path.exists(f := os.path.join(out, f"{n}.{e}")): os.remove(f)
    info["stars"].pop("6.4a", None)  # painted into 6.4a itself
    # what assets/depth/rig/ made: layers to move with the mouse, depth for the snow, the tree's lights turned down
    extra = {key: json.load(open(f)) for name, key in (("layers", "layers"), ("snow", "depth"), ("glow", "glow")) if os.path.exists(f := os.path.join(root, "assets", "depth", f"{name}-{shape}.json"))}
    json.dump({**{k: info[k] for k in ("runs", "blinks", "stars", "stills")}, "travels": travels, **extra}, open(os.path.join(out, "map.json"), "w"), separators=(",", ":"))
    print(shape, len(sizes), "travel drawings,", [round(sum(s[i] for s in sizes) / 1e6, 1) for i in (0, 1)], "MB avif, webp")
