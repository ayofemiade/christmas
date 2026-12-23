// Snow and chimney smoke, drawn fresh on every frame. Speeds and sizes are for a picture 1080 high.
type Flake = {
  x: number;
  y: number;
  size: number;
  speed: number;
  phase: number;
  light: number;
  /** 0 far away to 1 close to the eye */
  near: number;
  /** 0 when something in the town stands in front of it */
  seen: number;
};
/**
 * How far everything in a resting picture is, so a flake can pass behind it. `data` is a small grey picture of the
 * distance (see assets/depth/rig/layers.mjs), `at` where that picture lies on the stage, from 0 to 1.
 */
export type Depth = {
  data: Uint8Array;
  w: number;
  h: number;
  at: { x: number; y: number; w: number; h: number };
  near: number;
  far: number;
};
/** A soft round puff, painted once and then reused. */
function puff(color: string) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 64;
  const ink = canvas.getContext("2d")!;
  const soft = ink.createRadialGradient(32, 32, 0, 32, 32, 32);
  soft.addColorStop(0, `rgb(${color} / 1)`);
  soft.addColorStop(0.45, `rgb(${color} / 0.55)`);
  soft.addColorStop(1, `rgb(${color} / 0)`);
  ink.fillStyle = soft;
  ink.fillRect(0, 0, 64, 64);
  return canvas;
}

/** A chimney on the canvas. x and y from 0 to 1, k is about its width against the height. */
export type Puff = { key: number; x: number; y: number; k: number };
export type Weather = ReturnType<typeof createWeather>;

export function createWeather(canvas: HTMLCanvasElement) {
  const ink = canvas.getContext("2d");
  const smoke = puff("214 205 222");
  const soft = puff("255 250 240");
  /** A few flakes very close to the eye: big, soft, out of focus, and quick. Never more than a handful. */
  const close = Array.from({ length: 9 }, (_, i) => ({
    x: Math.random(),
    y: Math.random(),
    size: 7 + (i % 3) * 3,
    speed: 95 + (i % 4) * 22,
    phase: Math.random() * 6.28,
  }));
  const flakes: Flake[] = Array.from({ length: 300 }, () => {
    const near = Math.random() ** 2.2; // most are far away
    return {
      x: Math.random(),
      y: Math.random(),
      size: 0.8 + near * 3,
      speed: 18 + near * 44,
      phase: Math.random() * 6.28,
      light: 0.32 + near * 0.6,
      near,
      seen: 1,
    };
  });
  /** Brightness in this many steps: too fine to see on a moving flake. */
  const SHADES = 32;
  const shades: number[][] = Array.from({ length: SHADES }, () => []);
  let w = 0;
  let h = 0;
  let clock = 0;
  const fit = new ResizeObserver(() => {
    // Snow is soft: never more than about a full-HD canvas of it, however large the screen.
    const sharp = Math.min(devicePixelRatio, 1.5, 1920 / Math.max(1, canvas.clientWidth));
    w = canvas.width = Math.round(canvas.clientWidth * sharp);
    h = canvas.height = Math.round(canvas.clientHeight * sharp);
  });
  fit.observe(canvas);

  /** A chimney that comes into view starts to smoke softly, and stops softly. */
  const columns = new Map<number, Puff & { light: number }>();

  /** What leaves on one side comes back on the other, so the snow stays even however the camera moves. */
  const wrap = (f: { x: number; y: number }) => {
    f.x = ((((f.x + 0.02) % 1.04) + 1.04) % 1.04) - 0.02;
    f.y = ((((f.y + 0.02) % 1.04) + 1.04) % 1.04) - 0.02;
  };
  /** amount 0 to 1. With `face`, hardly any snow falls where a face fills the picture. */
  function snow(dt: number, amount: number, face: boolean, depth: Depth | null) {
    const ease = Math.min(1, (dt || 0.016) * 10);
    // A flake is as far as its share of the picture's own distances: the nearest go in front of everyone,
    // the farthest pass behind the people and the near houses.
    const span = depth ? Math.log(depth.far / depth.near) : 0;
    const unit = Math.max(h, w * 0.5) / 1080;
    const count = (w > h ? flakes.length : 170) * amount;
    ink!.fillStyle = "#fffaf0";
    // Flakes of about the same brightness are filled together: a few fills a frame instead of one for every flake.
    for (const path of shades) path.length = 0;
    flakes.forEach((f, i) => {
      // Every flake keeps falling, seen or not, so it is one snowfall through the whole story.
      f.y += (f.speed * dt) / 1080;
      f.x += ((6 + f.speed * 0.12) * dt) / 1080;
      wrap(f);
      const here = Math.min(1, count - i);
      if (here <= 0) return;
      const x = f.x * w + Math.sin(clock * 0.7 + f.phase) * 7 * unit;
      const y = f.y * h;
      let hidden = false;
      if (depth) {
        const { at, data } = depth;
        const u = (x / w - at.x) / at.w;
        const v = (y / h - at.y) / at.h;
        if (u >= 0 && u < 1 && v >= 0 && v < 1) {
          const grey = data[((v * depth.h) | 0) * depth.w + ((u * depth.w) | 0)];
          const away = depth.far * Math.exp(-span * f.near);
          hidden = grey < 255 && 0.3 * 400 ** (grey / 255) < away;
        }
      }
      f.seen += ((hidden ? 0 : 1) - f.seen) * ease;
      let light = f.light * here * f.seen;
      if (face) {
        const far = Math.hypot(x - 0.48 * w, y - 0.4 * h) / (0.42 * h);
        light *= Math.min(1, Math.max(0, far * 2 - 1.2));
      }
      if (light < 0.02) return;
      shades[Math.min(SHADES - 1, Math.round(light * SHADES))].push(
        x,
        y,
        Math.max(0.6, f.size * unit),
      );
    });
    shades.forEach((path, n) => {
      if (!path.length) return;
      ink!.globalAlpha = n / SHADES;
      ink!.beginPath();
      for (let k = 0; k < path.length; k += 3) {
        ink!.moveTo(path[k] + path[k + 2], path[k + 1]);
        ink!.arc(path[k], path[k + 1], path[k + 2], 0, 6.29);
      }
      ink!.fill();
    });
    // the closest flakes, only in a full snowfall and on a wide screen: on a slow phone they cost too much
    if (amount > 0.9 && !face && w > h) {
      const k = (amount - 0.9) * 10;
      for (const f of close) {
        f.y += (f.speed * dt) / 1080;
        f.x += ((14 + f.speed * 0.1) * dt) / 1080;
        wrap(f);
        const r = f.size * unit * 1.6;
        ink!.globalAlpha = 0.26 * k;
        const x = f.x * w + Math.sin(clock * 0.5 + f.phase) * 16 * unit;
        ink!.drawImage(soft, x - r, f.y * h - r, r * 2, r * 2);
      }
    }
    ink!.globalAlpha = 1;
  }
  function column({ x, y, k: size, light }: Puff & { light: number }) {
    const k = size * h;
    for (let i = 0; i < 16; i++) {
      const t = (((clock / 9 + i / 16) % 1) + 1) % 1;
      const r = k * (0.16 + 0.62 * t);
      const px =
        x * w + k * (0.25 * t + 1.5 * t * t) + Math.sin(clock * 0.5 + i * 2.4) * k * 0.16 * t;
      ink!.globalAlpha = light * 0.34 * Math.min(1, t * 8) * (1 - t) ** 1.3;
      ink!.drawImage(smoke, px - r, y * h - k * 3.4 * t - r, r * 2, r * 2);
    }
    ink!.globalAlpha = 1;
  }
  let level = -1;
  return {
    draw(dt: number, amount: number, puffs: Puff[], face: boolean, depth: Depth | null = null) {
      if (!ink || !h) return;
      clock += dt;
      level = level < 0 ? amount : level + (amount - level) * Math.min(1, (dt || 0.016) * 3);
      ink.clearRect(0, 0, w, h);
      for (const puff of puffs)
        columns.set(puff.key, { ...puff, light: columns.get(puff.key)?.light ?? 0 });
      for (const [key, one] of columns) {
        const on = puffs.some((puff) => puff.key === key);
        one.light = Math.min(1, one.light + (on ? 1 : -2.5) * (dt || 0.016));
        if (one.light <= 0) columns.delete(key);
        else column(one);
      }
      if (level > 0.01) snow(dt, level, face, depth);
    },
    /** One breath in the cold, t from 0 to 1. */
    breath(x: number, y: number, t: number) {
      if (!ink || t <= 0 || t >= 1) return;
      const r = h * (0.012 + 0.04 * t);
      ink.globalAlpha = 0.4 * Math.min(1, t * 5) * (1 - t);
      ink.drawImage(smoke, (x + 0.02 * t) * w - r, (y - 0.02 * t) * h - r, r * 2, r * 2);
      ink.globalAlpha = 1;
    },
    /** The camera moved. Near flakes go past faster than far ones. */
    move(x: number, y: number, scale: number) {
      for (const f of flakes) {
        const near = 0.35 + f.size * 0.3;
        f.x += (x + f.x * (scale - 1)) * near;
        f.y += (y + f.y * (scale - 1)) * near;
        wrap(f);
      }
      for (const f of close) {
        f.x += (x + f.x * (scale - 1)) * 1.8;
        f.y += (y + f.y * (scale - 1)) * 1.8;
        wrap(f);
      }
    },
    stop: () => fit.disconnect(),
  };
}
