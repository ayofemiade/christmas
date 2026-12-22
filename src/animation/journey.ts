// The journey as data: where the visitor is, what the camera does there, and which words belong to the place.
// Lengths are in screens of scrolling. The words themselves live in content/story.ts and are never written here.
import { BEATS, type Line } from "@/content/story";

export type Shape = "wide" | "phone";
export type Act = {
  /** The run of drawings to play. It ends on the still with the same name. */
  run: string;
  /** How far into the step the visitor has to be. */
  at: number;
  /** Time has passed since the last picture, so it dissolves into the first drawing. */
  melt?: boolean;
};
type Common = { id: string; len: number; start: number; scene: number };
/** The camera stands still and people act. */
export type Rest = Common & {
  kind: "rest";
  still: string;
  acts: Act[];
  star?: string;
  creep: number;
};
/** The camera travels. Two travels dissolve into one another half way. */
export type Go = Common & { kind: "go"; travels: string[] };
/** The present soaks away into paper, or comes back. */
export type Wash = Common & { kind: "wash"; wash: string };
/** Close to what somebody holds, and out again. */
export type Dive = Common & {
  kind: "dive";
  from: string;
  to: string;
  point: Record<Shape, [number, number]>;
};
export type Step = Rest | Go | Wash | Dive;

export type Place = "low" | "left" | "right" | "sky" | "high";
export type Words = Pick<Line, "who" | "text"> & {
  scene: number;
  /** Where on the journey they come and go, in screens. */
  from: number;
  to: number;
  place: Place;
  tone?: "ink";
  last?: boolean;
};

/** One number for the pace of the whole story. */
const PACE = 0.62;
type Said = [beat: string, line: number, from: number, to: number, place?: Place];
type Plan = (
  | { rest: string; acts?: Act[]; star?: string; creep?: number }
  | { go: string[] }
  | { wash: string }
  | { dive: [string, string]; point: Record<Shape, [number, number]> }
) & { len: number; scene?: number; says?: Said[] };

const act = (run: string, at: number, melt?: boolean): Act => ({ run, at, ...(melt && { melt }) });
const STAR_IN_HAND: Record<Shape, [number, number]> = { wide: [0.513, 0.455], phone: [0.52, 0.4] };

// prettier-ignore
const PLAN: Plan[] = [
  // 1. A little town on Christmas Eve
  { scene: 1, rest: "1.1b", len: 2.1, creep: 0, says: [["1A", 0, 0.85, 2.9]] },
  { go: ["1.1-1.2"], len: 2.6, says: [["1B", 0, 1.45, 2.95]] },
  { rest: "1.2a", len: 0.5 },
  { go: ["1.2-1.3"], len: 1.4, says: [["1B", 1, 0.95, 2.2]] },
  { rest: "1.3a", len: 0.9 },
  { go: ["1.3-1.4a"], len: 3 },
  { go: ["1.4a-1.4b"], len: 1.5 },
  { rest: "1.4b", len: 0.9, acts: [act("1.4c", 0.05)] },
  { go: ["1.4c-2.1a"], len: 2.2 },
  // 2. A little warmth
  { scene: 2, rest: "2.1a", len: 0.35, creep: 0 },
  { go: ["2.1a-2.1b"], len: 0.8 },
  { rest: "2.1b", len: 1, acts: [act("2.1b", 0.05)] },
  { go: ["2.1b-2.2a"], len: 2.3 },
  { rest: "2.2a", len: 2.3, creep: 0, acts: [act("2.2b", 0.7), act("2.2c", 1.05)], says: [["2B", 0, 0.05, 1.05], ["2B", 1, 1.25, 2.3]] },
  { go: ["2.2c-2.3a"], len: 2.2 },
  { rest: "2.3a", len: 1.1, says: [["2C", 0, -0.2, 1.2]] },
  { go: ["2.3a-2.4a"], len: 1.5 },
  { rest: "2.4a", len: 1.2, acts: [act("2.4b", 0.4, true)] },
  { go: ["2.4b-3.1a"], len: 2.6 },
  // 3. The question
  { scene: 3, rest: "3.1a", len: 0.7, acts: [act("3.1a", 0.02)] },
  { go: ["3.1a-3.2a"], len: 1.1 },
  { rest: "3.2a", len: 1.4, acts: [act("3.2a", 0.35)], says: [["3A", 0, -0.1, 1.35]] },
  { go: ["3.2a-3.3a"], len: 1 },
  { rest: "3.3a", len: 2, acts: [act("3.3b", 1)], says: [["3B", 0, 0.05, 1.3]] },
  { go: ["3.3b-3.4a"], len: 1.4 },
  { rest: "3.4a", len: 0.4, creep: 0 },
  // 4. A memory
  { scene: 4, wash: "wash-1", len: 1.6 },
  { rest: "4.1a", len: 1.2, creep: 0, says: [["4A", 0, -0.1, 1.5]] },
  { go: ["4.1a-4.1b"], len: 1.1 },
  { rest: "4.1b", len: 1.4, creep: 0, acts: [act("4.1b", 0.02)], says: [["4A", 1, -0.1, 1.35]] },
  { go: ["4.1b-4.2a"], len: 2.1 },
  { rest: "4.2a", len: 1.9, creep: 0, acts: [act("4.2b", 0.15)], says: [["4B", 0, 0.25, 1.95]] },
  { go: ["4.2b-4.3a"], len: 2.1 },
  { rest: "4.3a", len: 1.3, creep: 0, says: [["4C", 0, -0.2, 1.2]] },
  // 5. The little star. The camera rests while the star is given and hung.
  { scene: 5, wash: "wash-2", len: 1.6 },
  { rest: "5.1a", len: 1.2, creep: 0, acts: [act("5.1b", 0.1)] },
  { go: ["5.1b-5.2a"], len: 1.2 },
  { rest: "5.2a", len: 1.1, creep: 0, acts: [act("5.2a", 0.05)] },
  { dive: ["5.2a", "5.3a"], point: STAR_IN_HAND, len: 0.9 },
  { rest: "5.3a", len: 1.5, creep: 0, says: [["5B", 0, -0.1, 1.4]] },
  { dive: ["5.3a", "5.4s"], point: { wide: [0.55, 0.5], phone: [0.55, 0.42] }, len: 0.9 },
  { rest: "5.4b", len: 5, creep: 0, star: "5.5c", acts: [act("5.4b", 0.1), act("5.5a", 1.5), act("5.5b", 2.5), act("5.5c", 3.5)] },
  { go: ["5.5c-5.6a"], len: 1.3 },
  { rest: "5.6a", len: 1.2, creep: 0, star: "5.6a" },
  // 6. The light we leave on
  { scene: 6, go: ["5.6a-6.1a"], len: 2.7 },
  { rest: "6.1a", len: 1.2, says: [["6A", 0, -0.35, 1.2, "right"]] },
  { go: ["6.1a-6.2a"], len: 2.1 },
  { rest: "6.2a", len: 1.1, says: [["6A", 1, -0.2, 1.1, "left"]] },
  { go: ["6.2a-x", "x-6.3a"], len: 1.5 },
  { rest: "6.3a", len: 1.2, creep: 0, star: "6.3a", says: [["6B", 0, 0, 1.2]] },
  { go: ["6.3a-6.4a"], len: 1.3 },
  { go: ["6.4a-6.4c"], len: 2.8, says: [["6C", 0, 0.1, 2.7]] },
  // Back over the roofs, to where the story began.
  { go: ["6.4c-6.5"], len: 2.6 },
  { rest: "6.5", len: 1.7, creep: 0, says: [["6D", 0, -0.1, 99, "sky"]] },
];

export const STEPS: Step[] = [];
export const WORDS: Words[] = [];
let start = 0;
let scene = 1;
for (const plan of PLAN) {
  scene = plan.scene ?? scene;
  const common = { len: plan.len * PACE, start, scene };
  if ("rest" in plan)
    STEPS.push({
      ...common,
      kind: "rest",
      id: plan.rest,
      still: plan.rest,
      acts: (plan.acts ?? []).map((a) => ({ ...a, at: a.at * PACE })),
      creep: plan.creep ?? 0.03,
      ...(plan.star && { star: plan.star }),
    });
  else if ("go" in plan)
    STEPS.push({ ...common, kind: "go", id: plan.go.join("+"), travels: plan.go });
  else if ("wash" in plan) STEPS.push({ ...common, kind: "wash", id: plan.wash, wash: plan.wash });
  else
    STEPS.push({
      ...common,
      kind: "dive",
      id: plan.dive.join(">"),
      from: plan.dive[0],
      to: plan.dive[1],
      point: plan.point,
    });
  for (const [beat, line, from, to, place = "low"] of plan.says ?? []) {
    const { who, text } = BEATS.find((b) => b.id === beat)!.words[line];
    WORDS.push({
      ...(who && { who }),
      text,
      scene,
      from: start + from * PACE,
      to: start + to * PACE,
      place,
      ...((scene === 4 || beat === "5B") && { tone: "ink" as const }),
      ...(beat === "6D" && { last: true }),
    });
  }
  start += common.len;
}
/** The whole way, in screens. */
export const LENGTH = start;
/** Where each scene begins, for links such as #scene-3. */
export const SCENE_STARTS = [1, 2, 3, 4, 5, 6].map(
  (n) => STEPS.find((step) => step.scene === n)!.start,
);

const clamp = (v: number) => Math.min(1, Math.max(0, v));
export const soft = (t: number) => clamp(t) ** 2 * (3 - 2 * clamp(t));
/** Slower near the places, but a turn of the wheel always moves something. */
export const ease = (p: number) => 0.28 * p + 0.72 * soft(p);
/** Which step the playhead is in, and how far through it. */
export function locate(s: number) {
  let i = STEPS.findIndex((step) => s < step.start + step.len);
  if (i < 0) i = STEPS.length - 1;
  return { i, p: clamp((s - STEPS[i].start) / STEPS[i].len) };
}
/** How strongly a passage is seen at one place: in, steady, out. */
export function presence({ from, to, last }: Pick<Words, "from" | "to" | "last">, s: number) {
  const edge = 0.13;
  return Math.min(soft((s - from) / edge), last ? 1 : soft((to - s) / edge));
}
