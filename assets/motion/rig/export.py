# export.py: turns the painted masters into the website's files. python assets/motion/rig/export.py DIR VERSION
# Stills are whole pictures. A run is a sheet of crops: only the part of the picture that changes, one drawing after another.
import glob, json, os, re, subprocess, sys
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as N
src, version = sys.argv[1], sys.argv[2]; root = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", ".."); data, weight = {}, {}; DATA = os.path.join(root, "assets", "motion", "motion.json")
moves = json.loads(subprocess.run(["node", "--input-type=module", "-e", "import {MOVES} from './assets/motion/rig/moves.mjs';console.log(JSON.stringify(Object.fromEntries(Object.entries(MOVES).map(([k,m])=>[k,{from:m.from,star:m.star,parts:m.parts.map(p=>({at:p.at}))}]))))"], cwd=root, capture_output=True, text=True, check=True).stdout)
BIG = {"6.1a": 1.4, "6.4b": 1.3, "6.4c": 2.2}
ONLY = sys.argv[3:]
for shape, tag in [s for s in (("wide", ""), ("phone", "-phone")) if not ONLY or s[0] in ONLY]:
    out = os.path.join(root, "public", "pictures", version, shape); os.makedirs(out, exist_ok=True); weight[shape] = {}
    load = lambda n: Image.open(os.path.join(src, n + tag + ".png")).convert("RGB")
    def put(im, name, q, kind="still"):
        im.save(os.path.join(out, name + ".avif"), quality=q, speed=4); im.save(os.path.join(out, name + ".webp"), quality=min(82, q + 18), method=5); weight[shape][kind] = weight[shape].get(kind, 0) + os.path.getsize(os.path.join(out, name + ".avif"))
    def differ(a, b): return np.asarray(Image.fromarray(np.abs(np.asarray(a, int) - np.asarray(b, int)).max(axis=2).astype("uint8")).filter(ImageFilter.BoxBlur(1)))
    def boxes(mask, w, h):
        """Where something changes, as one or two boxes that stand well apart."""
        cols = np.where(mask.sum(axis=0) > 1)[0]; gap = int(w * 0.07); found = []
        if not len(cols): return []
        cuts = [0, *(np.where(np.diff(cols) > gap)[0] + 1), len(cols)]
        for a, b in zip(cuts, cuts[1:]):
            x0, x1 = cols[a], cols[b - 1] + 1; rows = np.where(mask[:, x0:x1].sum(axis=1) > 0)[0]; p = 10
            if x1 - x0 < 5 or len(rows) < 5: continue
            found.append((max(0, x0 - p) // 2 * 2, max(0, rows[0] - p) // 2 * 2, min(w, x1 + p), min(h, rows[-1] + 1 + p)))
        return found
    def sheets(frames, base, name, q=55):
        w, h = base.size; mask = np.zeros((h, w), bool)
        for f in frames: mask |= differ(f, base) > 13
        mask = np.asarray(Image.fromarray((mask * 255).astype("uint8")).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.MaxFilter(5))) > 0; got = []
        for i, (x0, y0, x1, y1) in enumerate(boxes(mask, w, h)):
            bw, bh = (x1 - x0) // 2 * 2, (y1 - y0) // 2 * 2; n = len(frames); cols = max(1, min(n, 4000 // bw)); rows = -(-n // cols)
            while rows * bh > 4000 and cols < n: cols += 1; rows = -(-n // cols)
            sheet = Image.new("RGB", (cols * bw, rows * bh))
            for k, f in enumerate(frames): sheet.paste(f.crop((x0, y0, x0 + bw, y0 + bh)), ((k % cols) * bw, (k // cols) * bh))
            file = f"{name}{'ab'[i] if i < 2 else i}"; put(sheet, file, q, kind="run"); got.append({"file": file, "box": [round(float(v), 5) for v in (x0 / w, y0 / h, bw / w, bh / h)], "size": [int(bw), int(bh)], "cols": int(cols), "mb": round(cols * rows * bw * bh * 4 / 1e6)})
        return got
    S = data[shape] = {"stills": {}, "runs": {}, "blinks": {}, "stars": {}}; stills = {}
    for f in sorted(glob.glob(os.path.join(src, "still_*.json"))):
        n = os.path.basename(f)[6:-5]
        if n.endswith("-phone") != bool(tag): continue
        n = n.replace("-phone", "")
        if n == "5.1s": continue
        info = json.load(open(f)); stills[n] = load("still_" + n)
        if info.get("star"): info["star"]["R"] = round(info["star"]["R"] / BIG.get(n, 1), 5)
        if info.get("smoke") or info.get("star"): S["stills"][n] = {k: v for k, v in info.items() if v}
    # the two pictures half-way between the square and the memory of it
    w, h = stills["1.1a"].size; Y, X = np.mgrid[0:h, 0:w]
    for name, a, b, (cx, cy), (r0, r1), inside in (("3.4b", "3.4a", "4.1a", (0.58, 0.66), (0.12, 0.62), False), ("4.3b", "4.3a", "5.1a", (0.45, 0.6), (0.14, 0.62), True)):
        fx, fy = max(cx, 1 - cx) * w * 2**0.5, max(cy, 1 - cy) * h * 2**0.5; d = np.hypot((X - cx * w) / fx, (Y - cy * h) / fy); m = np.clip((d - r0) / (r1 - r0), 0, 1); m = (1 - m if inside else m)[..., None]; m = 1 - (1 - m) * 0.7
        stills[name] = Image.fromarray((np.asarray(stills[a], float) * (1 - m) + np.asarray(stills[b], float) * m).astype("uint8"))
    tall = os.path.join(src, "insert_5.3a-phone.png"); stills["5.3a"] = Image.open(tall).convert("RGB") if tag and os.path.exists(tall) else Image.open(os.path.join(root, "assets", "final", "stills", shape, "5.3a.avif")).convert("RGB")
    for n, im in stills.items(): put(im, n, 64)
    for n in ("6.4a", "6.4b"): put(load(f"still_{n}-wide"), n + "-wide", 60)
    for n, m in moves.items():
        base, parts = stills[m["from"]], []
        for i, p in enumerate(m["parts"]):
            frames = [load(f"run_{n}_{i}_{k:02d}") for k in range(len(p["at"]))]; parts.append({"at": p["at"], "sheets": sheets(frames, base, f"{n}-{i}")}); base = frames[-1]
        S["runs"][n] = {"from": m["from"], "parts": parts, **({"star": m["star"]} if m.get("star") else {})}
    for f in sorted(glob.glob(os.path.join(src, f"blink_*_0_00{tag}.png"))):
        n = os.path.basename(f).split("_")[1]; got = sheets([load(f"blink_{n}_0_0{k}") for k in (0, 1)], stills[n], f"{n}-blink")
        if got: S["blinks"][n] = got
    for f in sorted(glob.glob(os.path.join(src, f"star_*{tag}.png"))):
        if not tag and "-phone" in f: continue
        n = re.search(r"star_([^-]+?)(-phone)?\.png", os.path.basename(f))[1]; im = Image.open(f).convert("RGBA"); b = im.getchannel("A").getbbox(); b = (b[0] - 2, b[1] - 2, b[2] + 2, b[3] + 2); put(im.crop(b), f"{n}-star", 75, kind="star")
        if n == "6.4a" and version == "3": put(Image.alpha_composite(stills[n].convert("RGBA"), im).convert("RGB"), n, 64) # nobody stops here any more, so the star need not swing
        S["stars"][n] = [round(v, 5) for v in (b[0] / w, b[1] / h, (b[2] - b[0]) / w, (b[3] - b[1]) / h)]
    # layers: what is there in one picture and not in the other
    def layer(a, b, name, lo=7, hi=24, close=9):
        d = differ(a, b).astype(float); m = np.clip((d - lo) / (hi - lo), 0, 1); m = Image.fromarray((m * 255).astype("uint8"))
        if close: m = m.filter(ImageFilter.MaxFilter(close)).filter(ImageFilter.MinFilter(close))
        m = m.filter(ImageFilter.GaussianBlur(0.7)); im = a.copy().convert("RGBA"); im.putalpha(m); return im
    def shape_of(im, green, pink):
        """An object cut out along its exact edge. It was painted twice in flat colours to find it."""
        d = np.abs(np.asarray(green, int) - np.asarray(pink, int)).max(axis=2); lab, n = N.label(N.binary_opening(d > 90)); m = lab == 1 + np.argmax(N.sum(d > 90, lab, range(1, n + 1)))
        m = N.binary_fill_holes(N.binary_closing(np.pad(m, 12, mode="edge"), iterations=4))[12:-12, 12:-12]; m = np.clip(N.gaussian_filter(N.binary_dilation(m) * 1.0, 0.9), 0, 1) * 255
        # and a soft shadow that rolls along beneath it
        H = m.shape[0]; low = np.zeros_like(m); k = H // 90; low[k:] = m[:-k]; low = N.gaussian_filter(low, H / 170) * 0.42 * (np.arange(H)[:, None] > H * 0.6); a = m / 255; s = low / 255 * (1 - a); t = a + s
        rgb = (np.asarray(im, float) * a[..., None] + np.array([43, 38, 70]) * s[..., None]) / np.maximum(t, 1e-3)[..., None]
        return Image.fromarray(np.dstack([rgb, t * 255]).clip(0, 255).astype("uint8"), "RGBA")
    bare = load("layer_1.2bare"); put(bare, "1.2-bare", 64); put(layer(stills["1.2a"], bare, "tree"), "1.2-tree", 64, kind="layer")
    empty, bus = load("layer_1.4empty"), load("layer_1.4bus"); put(empty, "1.4-empty", 64); put(shape_of(bus, load("mask_1.4green"), load("mask_1.4pink")), "1.4-bus", 64, kind="layer"); put(bus, "1.4-closed", 64)
    bough = load("layer_1.3bare"); put(bough, "1.3-bare", 64); put(layer(stills["1.3a"], bough, "branch", close=7), "1.3-branch", 64, kind="layer")
    dark = load("layer_1.1dark"); put(dark, "1.1-dark", 64); d = differ(stills["1.1a"], dark).astype(float); ys, xs = np.where(d > 60); order = np.argsort(xs); pts = np.stack([xs, ys * 1.4], 1)[order].astype(float); c = pts[[int(len(pts) * q) for q in (0.08, 0.28, 0.5, 0.72, 0.92)]]
    for _ in range(25): near = np.argmin(((pts[:, None] - c[None]) ** 2).sum(2), 1); c = np.stack([pts[near == k].mean(0) if (near == k).any() else c[k] for k in range(5)])
    whose = np.argmin(np.stack([(X - q[0]) ** 2 + (Y * 1.4 - q[1]) ** 2 for q in c]), 0); light = np.clip((d - 5) / 14, 0, 1); half = (w * 3 // 4, h * 3 // 4)
    for k in range(5): m = np.asarray(Image.fromarray(((whose == k) * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(10)), float) / 255; im = stills["1.1a"].copy().convert("RGBA"); im.putalpha(Image.fromarray((m * light * 255).astype("uint8"))); put(im.resize(half), f"1.1-lit{k}", 55, kind="layer")
    print(shape, {k: round(v / 1e6, 2) for k, v in weight[shape].items()}, "largest sheet", max(s["mb"] for r in S["runs"].values() for p in r["parts"] for s in p["sheets"]), "MB in memory")
if ONLY: data = {**json.load(open(DATA)), **data}
json.dump(data, open(DATA, "w"), separators=(",", ":"))
