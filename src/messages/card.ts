// The card to keep: a 1080 × 1350 picture of the letter, made on this device. Nothing is sent anywhere (D13).
// It is the same letter as on the page: the same paper, picture, type and order, laid out for a picture.
import { DATELINE, greeting, measure } from "./letter";
import type { Draft } from "./rules";
import { LOOKS, picture } from "./styles";

const W = 1080;
const H0 = 1350;
const EDGE = 64; // night around the paper
const PAD = 76; // paper around the words
const X0 = EDGE + PAD;
const WIDE = W - X0 * 2;
const INK = "#2b211d";
const SOFT = "rgba(43, 33, 29, 0.66)";
const HAIR = "rgba(43, 33, 29, 0.2)";
const RTL = /^[^A-Za-z]*[\u0590-\u08FF]/;
/** Where each picture is cropped, as on the page. */
const FOCUS = { calm: [0.5, 0.58], joyful: [0.5, 0.34], tender: [0.66, 0.38] } as const;
const SIZES = { short: 56, middle: 42, long: 34 } as const;
const STAR = "M0-9 2.4-3.1 8.6-2.8 3.7 1.1 5.4 7.3 0 3.9-5.3 7.4-3.7 1.2-8.5-2.7-2.5-3.2Z";

function load(src: string) {
  return new Promise<HTMLImageElement>((done, fail) => {
    const img = new Image();
    img.onload = () => done(img);
    img.onerror = fail;
    img.src = src;
  });
}

/** Lines that fit `width`, keeping the writer's own line breaks. Words too long for a line are broken. */
function wrap(ink: CanvasRenderingContext2D, text: string, width: number) {
  const lines: string[] = [];
  for (const para of text.split("\n")) {
    let line = "";
    for (const word of para.split(/(\s+)/)) {
      const next = line + word;
      if (ink.measureText(next).width <= width || !line.trim()) {
        line = next;
        while (ink.measureText(line).width > width && line.length > 1) {
          // one long word, or a script written without spaces
          let cut = line.length - 1;
          while (cut > 1 && ink.measureText(line.slice(0, cut)).width > width) cut--;
          lines.push(line.slice(0, cut));
          line = line.slice(cut);
        }
      } else {
        lines.push(line.trimEnd());
        line = word.trimStart();
      }
    }
    lines.push(line.trimEnd());
  }
  return lines;
}

/** Small capitals spaced out, as the page sets its labels. */
function spaced(ink: CanvasRenderingContext2D, text: string, x: number, y: number, gap: number) {
  const chars = [...text.toUpperCase()];
  const width = chars.reduce((w, c) => w + ink.measureText(c).width + gap, -gap);
  const align = ink.textAlign;
  let at = align === "center" ? x - width / 2 : align === "right" ? x - width : x;
  ink.textAlign = "left";
  for (const c of chars) {
    ink.fillText(c, at, y);
    at += ink.measureText(c).width + gap;
  }
  ink.textAlign = align;
}

/** The paper: warm, lit from the top left, with a faint grain. */
function paper(ink: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
  ink.save();
  ink.shadowColor = "rgba(6, 4, 20, 0.6)";
  ink.shadowBlur = 70;
  ink.shadowOffsetY = 26;
  ink.fillStyle = "#f3e9d6";
  ink.fillRect(x, y, w, h);
  ink.restore();
  const light = ink.createRadialGradient(x + w * 0.15, y, 0, x + w * 0.15, y, w * 1.1);
  light.addColorStop(0, "rgba(255, 246, 228, 0.85)");
  light.addColorStop(1, "rgba(255, 246, 228, 0)");
  ink.fillStyle = light;
  ink.fillRect(x, y, w, h);
  const warm = ink.createRadialGradient(
    x + w / 2,
    y + h * 1.15,
    0,
    x + w / 2,
    y + h * 1.15,
    h * 0.9,
  );
  warm.addColorStop(0, "rgba(190, 150, 100, 0.22)");
  warm.addColorStop(1, "rgba(190, 150, 100, 0)");
  ink.fillStyle = warm;
  ink.fillRect(x, y, w, h);
  // grain, from a small tile so it costs little
  const tile = document.createElement("canvas");
  tile.width = tile.height = 160;
  const t = tile.getContext("2d")!;
  const dots = t.createImageData(160, 160);
  for (let i = 0; i < dots.data.length; i += 4) {
    dots.data[i] = 70;
    dots.data[i + 1] = 50;
    dots.data[i + 2] = 30;
    dots.data[i + 3] = Math.random() * 22;
  }
  t.putImageData(dots, 0, 0);
  ink.fillStyle = ink.createPattern(tile, "repeat")!;
  ink.fillRect(x, y, w, h);
}

export async function drawCard(letter: Draft, site: string): Promise<Blob> {
  const named = getComputedStyle(document.documentElement).getPropertyValue("--font-letter").trim();
  const family = `${named ? `${named}, ` : ""}${getComputedStyle(document.body).fontFamily}`;
  await Promise.all(
    ["450 40px", "italic 400 40px", "600 20px"].map((f) =>
      document.fonts.load(`${f} ${family}`).catch(() => []),
    ),
  );
  const art = await load(picture(letter.style, "wide")).catch(() => undefined);
  const measureInk = document.createElement("canvas").getContext("2d")!;
  const hello = greeting(letter);
  const plateH = Math.round((WIDE * 9) / 16);
  // From the top of the paper: picture, caption, date, greeting. Then the words, the name, and the foot.
  const top = EDGE + 64 + plateH + 52 + 66 + (hello ? 78 : 0);
  const sign = letter.from ? 112 : 0;
  const bottom = 230; // the foot, and the air above it
  const paras = letter.text.split(/\n[^\S\n]*\n\s*/);
  const kind = measure(letter.text);
  const leadOf = (n: number) => n * (kind === "short" ? 1.42 : 1.56);
  const set = (n: number) => {
    measureInk.font = `450 ${n}px ${family}`;
    const lines: string[] = [];
    paras.forEach((para, k) => {
      if (k) lines.push("");
      lines.push(...wrap(measureInk, para, WIDE));
    });
    const height = lines.reduce((h, l) => h + (l ? leadOf(n) : leadOf(n) * 0.7), 0);
    return { lines, height };
  };
  // The size the letter's length asks for, a little smaller if that would not fit. Rather than smaller
  // still, the card grows longer: the words are never made hard to read to keep the picture's shape.
  const room = H0 - EDGE - bottom - top - sign - 40;
  const asked: number = SIZES[kind];
  let size = asked;
  let { lines, height } = set(size);
  while (height > room && size > asked - 4) ({ lines, height } = set((size -= 2)));
  const lead = leadOf(size);
  const H = Math.max(H0, top + 40 + height + sign + bottom + EDGE);
  // A short note sits a little lower, so it is not left at the top of an empty page.
  const lower = H === H0 && kind === "short" ? Math.max(0, room - height) * 0.35 : 0;

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ink = canvas.getContext("2d")!;
  // the night around it, a little warmer where the paper lies
  ink.fillStyle = "#1c1a38";
  ink.fillRect(0, 0, W, H);
  const glow = ink.createRadialGradient(W / 2, H * 0.35, 0, W / 2, H * 0.35, H * 0.7);
  glow.addColorStop(0, "rgba(90, 62, 50, 0.6)");
  glow.addColorStop(1, "rgba(28, 26, 56, 0)");
  ink.fillStyle = glow;
  ink.fillRect(0, 0, W, H);
  paper(ink, EDGE, EDGE, W - EDGE * 2, H - EDGE * 2);

  // the picture, set in like a print
  let y = EDGE + 64;
  ink.fillStyle = "#1c1a38";
  ink.fillRect(X0, y, WIDE, plateH);
  if (art) {
    const [fx, fy] = FOCUS[letter.style];
    const k = Math.max(WIDE / art.width, plateH / art.height);
    const sw = WIDE / k;
    const sh = plateH / k;
    ink.drawImage(art, (art.width - sw) * fx, (art.height - sh) * fy, sw, sh, X0, y, WIDE, plateH);
  }
  ink.strokeStyle = "rgba(43, 33, 29, 0.3)";
  ink.lineWidth = 1.5;
  ink.strokeRect(X0, y, WIDE, plateH);
  y += plateH + 52;
  ink.fillStyle = SOFT;
  ink.textAlign = "center";
  ink.font = `500 19px ${family}`;
  spaced(ink, LOOKS[letter.style].caption, W / 2, y, 4.2);

  const rtl = RTL.test(letter.text);
  const start = rtl ? W - X0 : X0;
  const end = rtl ? X0 : W - X0;
  ink.direction = rtl ? "rtl" : "ltr";
  y += 66;
  ink.textAlign = rtl ? "left" : "right";
  ink.font = `italic 400 28px ${family}`;
  ink.fillText(DATELINE, end, y);
  ink.textAlign = rtl ? "right" : "left";
  ink.fillStyle = INK;
  y += lower;
  if (hello) {
    y += 78;
    ink.font = `italic 400 46px ${family}`;
    ink.fillText(hello, start, y);
  }

  y += 40 + size * 0.95;
  ink.font = `450 ${size}px ${family}`;
  for (const line of lines) {
    if (!line) {
      y += lead * 0.7;
      continue;
    }
    ink.fillText(line, start, y);
    y += lead;
  }

  ink.textAlign = rtl ? "left" : "right";
  if (letter.from) {
    y += 40;
    ink.fillStyle = SOFT;
    ink.font = `500 18px ${family}`;
    spaced(ink, "From", end, y, 4);
    y += 62;
    ink.fillStyle = INK;
    ink.font = `italic 400 52px ${family}`;
    ink.fillText(letter.from, end, y);
  }

  // the foot: a rule with the paper star, and the story's name
  ink.direction = "ltr";
  const fy = H - EDGE - 120;
  ink.strokeStyle = HAIR;
  ink.lineWidth = 1.5;
  ink.beginPath();
  ink.moveTo(X0, fy);
  ink.lineTo(W / 2 - 34, fy);
  ink.moveTo(W / 2 + 34, fy);
  ink.lineTo(W - X0, fy);
  ink.stroke();
  ink.save();
  ink.translate(W / 2, fy);
  ink.scale(1.9, 1.9);
  ink.strokeStyle = "rgba(43, 33, 29, 0.7)";
  ink.lineWidth = 1;
  ink.lineJoin = "round";
  ink.stroke(new Path2D(STAR));
  ink.restore();
  ink.fillStyle = SOFT;
  ink.textAlign = "center";
  ink.font = `500 17px ${family}`;
  spaced(ink, "The Light We Leave On", W / 2, fy + 56, 5);
  ink.font = `400 17px ${family}`;
  ink.fillText(site, W / 2, fy + 86);
  return new Promise((done, fail) =>
    canvas.toBlob((b) => (b ? done(b) : fail(new Error("card"))), "image/png"),
  );
}
