# export.py: turns the PNG masters into the pictures kept in the project. Run after build.mjs: python assets/final/rig/export.py
import glob, os, sys, tempfile
from PIL import Image
src = sys.argv[1] if len(sys.argv) > 1 else os.path.join(tempfile.gettempdir(), "final-masters")
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "stills"); total = {}
for kind in ("wide", "phone"): os.makedirs(os.path.join(out, kind), exist_ok=True)
for f in sorted(glob.glob(os.path.join(src, "*.png"))):
    name = os.path.basename(f)[:-4]; kind = "phone" if name.endswith("-phone") else "wide"; im = Image.open(f).convert("RGB")
    to = os.path.join(out, kind, name.replace("-phone", "")); im.save(to + ".avif", quality=66, speed=4)
    total.setdefault(kind, []).append(os.path.getsize(to + ".avif") / 1024)
for kind, s in total.items(): print(kind, len(s), "pictures,", round(sum(s)), "KB, largest", round(max(s)), "KB, middle", round(sorted(s)[len(s) // 2]), "KB")
