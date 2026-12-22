import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { align, between, project } from "@/animation/camera";
import { ease, LENGTH, locate, presence, STEPS, WORDS, type Shape } from "@/animation/journey";
import { mix } from "@/audio/town";
import { BEATS } from "@/content/story";

const bible = readFileSync("STORY_BIBLE.md", "utf8").replace(/[“”]/g, '"').replace(/[‘’]/g, "'");
const lines = BEATS.flatMap((beat) => beat.words.map((line) => line.text));

describe("the words", () => {
  it("are the approved ones, each once and in order", () => {
    expect(WORDS.map((line) => line.text)).toEqual(lines);
    for (const text of lines.filter((line) => !/tree\.\.\.$|^with one/.test(line)))
      expect(bible).toContain(text);
  });
  it("never share the screen, and stay long enough to be read", () => {
    WORDS.forEach((line, i) => {
      expect(line.to - line.from).toBeGreaterThan(0.5);
      if (i) expect(line.from).toBeGreaterThanOrEqual(WORDS[i - 1].to - 0.02);
      expect(presence(line, (line.from + Math.min(line.to, LENGTH)) / 2)).toBe(1);
    });
  });
  it("end with an invitation that stays", () => {
    expect(presence(WORDS.at(-1)!, LENGTH)).toBe(1);
  });
});

describe("the way", () => {
  it("has no gaps, and every place on it belongs to one step", () => {
    STEPS.forEach((step, i) => {
      if (i) expect(step.start).toBeCloseTo(STEPS[i - 1].start + STEPS[i - 1].len);
      expect(locate(step.start + step.len / 2).i).toBe(i);
    });
    expect(locate(0)).toEqual({ i: 0, p: 0 });
    expect(locate(LENGTH + 5)).toEqual({ i: STEPS.length - 1, p: 1 });
  });
  it("always moves when the visitor scrolls", () => {
    for (let p = 0; p < 1; p += 0.01) expect(ease(p + 0.01)).toBeGreaterThan(ease(p) + 0.002);
  });
  it("does not move the camera while the star is given and hung", () => {
    const given = STEPS.filter((s) => s.start >= STEPS.find((x) => x.id === "5.4b")!.start)[0];
    expect(given).toMatchObject({ kind: "rest", creep: 0 });
    expect(given.kind === "rest" && given.acts.map((a) => a.run)).toEqual([
      "5.4b",
      "5.5a",
      "5.5b",
      "5.5c",
    ]);
  });
});

describe("the camera", () => {
  const a = [0, 1.5, 10, 0, 2, 0, 40];
  const b = [1, 1.5, 8, 0, 2, 0, 40];
  it("sees what it looks at in the middle, higher on the tall phone picture", () => {
    expect(project(a, [0, 2, 0], "wide")).toMatchObject({ x: 0.5, y: 0.5 });
    expect(project(a, [0, 2, 0], "phone").y).toBeCloseTo(0.17 + (0.5 * 0.46) / 0.78);
  });
  it("lays a drawing over itself without moving it, and larger when nearer", () => {
    const same = align(a, a, "wide");
    expect([same.scale, same.x, same.y]).toEqual([1, 0, 0]);
    expect(align(a, between(a, b, 0.5), "phone").scale).toBeGreaterThan(1);
  });
});

describe.each<Shape>(["wide", "phone"])("the %s pictures", (shape) => {
  const folder = `public/pictures/3/${shape}`;
  const map = JSON.parse(readFileSync(`${folder}/map.json`, "utf8"));
  const there = (file: string) =>
    ["avif", "webp"]
      .filter((type) => !existsSync(`${folder}/${file}.${type}`))
      .map((type) => `${file}.${type}`);
  it("are all there", () => {
    const files = STEPS.flatMap((step): string[] => {
      if (step.kind === "dive") return [step.from, step.to];
      if (step.kind === "rest")
        return [
          step.still,
          ...(step.star ? [`${step.star}-star`] : []),
          ...step.acts.flatMap(({ run }) => [
            run,
            map.runs[run].from,
            ...map.runs[run].parts.flatMap((p: { sheets: { file: string }[] }) =>
              p.sheets.map((s) => s.file),
            ),
          ]),
        ];
      return (step.kind === "go" ? step.travels : [step.wash]).flatMap((id) => {
        const { cameras, n, smoke } = map.travels[id];
        if (cameras) expect(smoke).toHaveLength(cameras.length);
        return Array.from(
          { length: cameras?.length ?? n },
          (_, i) => `t/${id}/${String(i).padStart(2, "0")}`,
        );
      });
    });
    expect(files.flatMap(there)).toEqual([]);
  });
});

it("is almost silent in the memory, and the bus is only heard where the bus is", () => {
  expect(mix("4.1a", 4).wind).toBeLessThan(0.2);
  expect(STEPS.filter((step) => mix(step.id, step.scene).bus).map((step) => step.scene)).toEqual([
    1, 1, 1, 1,
  ]);
});
