// The card to keep: a 1080 × 1350 picture made on this device. Nothing is sent anywhere (D13).
import type { Draft } from "./rules";
import { picture } from "./styles";

const W = 1080;
const TOP = 608; // the painting, 16:9
const SIDE = 96;
const PAPER = { calm: "#f7efe0", joyful: "#f9ecd9", tender: "#eeeae2" } as const;
const INK = "#2b211d";
const RTL = /^[^A-Za-z]*[\u0590-\u08FF]/;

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

export async function drawCard(letter: Draft, site: string): Promise<Blob> {
  const family = getComputedStyle(document.body).fontFamily;
  await Promise.all(
    ["500 46px", "italic 400 34px", "600 30px"].map((f) =>
      document.fonts.load(`${f} ${family}`).catch(() => []),
    ),
  );
  const art = await load(picture(letter.style, "wide")).catch(() => undefined);
  const measure = document.createElement("canvas").getContext("2d")!;
  const width = W - SIDE * 2;
  // The largest size that lets the whole message fit; past the smallest, the card grows instead.
  let size = 46;
  let lines: string[] = [];
  for (; size >= 30; size -= 2) {
    measure.font = `500 ${size}px ${family}`;
    lines = wrap(measure, letter.text, width);
    if (lines.length * size * 1.5 <= 1350 - TOP - 330) break;
  }
  size = Math.max(size, 30);
  const lead = size * 1.5;
  const H = Math.max(1350, TOP + 210 + lines.length * lead + 220);
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ink = canvas.getContext("2d")!;
  ink.fillStyle = "#1c1a38";
  ink.fillRect(0, 0, W, TOP);
  if (art) ink.drawImage(art, 0, 0, W, TOP);
  ink.fillStyle = PAPER[letter.style];
  ink.fillRect(0, TOP, W, H - TOP);
  // the paper's edge lies a little over the painting
  ink.fillStyle = "rgb(43 33 29 / 0.18)";
  ink.fillRect(0, TOP, W, 3);
  const rtl = RTL.test(letter.text);
  ink.direction = rtl ? "rtl" : "ltr";
  ink.textAlign = rtl ? "right" : "left";
  const x = rtl ? W - SIDE : SIDE;
  ink.fillStyle = INK;
  ink.textBaseline = "alphabetic";
  let y = TOP + 120;
  if (letter.to) {
    ink.font = `italic 400 34px ${family}`;
    ink.fillText(`For ${letter.to}`, x, y);
    y += 80;
  } else y += 20;
  ink.font = `500 ${size}px ${family}`;
  for (const line of lines) {
    ink.fillText(line, x, y);
    y += lead;
  }
  if (letter.from) {
    ink.font = `italic 400 34px ${family}`;
    ink.fillText(`From ${letter.from}`, x, y + 36);
  }
  ink.direction = "ltr";
  ink.textAlign = "center";
  ink.font = `600 22px ${family}`;
  ink.fillStyle = "rgb(43 33 29 / 0.62)";
  ink.fillText(`The Light We Leave On · ${site}`, W / 2, H - 64);
  return new Promise((done, fail) =>
    canvas.toBlob((b) => (b ? done(b) : fail(new Error("card"))), "image/png"),
  );
}
