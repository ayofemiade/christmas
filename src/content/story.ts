// The story as data: 19 beats, in their approved order. Words come from STORY_BIBLE.md and are never changed here.
// Where and when the words are seen on the journey is in animation/journey.ts.

export type Line = {
  /** Who says it. Left out for the narrator. */
  who?: string;
  text: string;
  /** Continues the sentence before it instead of starting a new line. */
  joins?: boolean;
};

export type Beat = {
  id: string;
  scene: number;
  /** For people who cannot see the picture. */
  seen: string;
  words: Line[];
};

export const SCENES = [
  "A little town on Christmas Eve",
  "A little warmth",
  "The question",
  "A memory",
  "The little star",
  "The light we leave on",
] as const;

export const BEATS: Beat[] = [
  {
    id: "1A",
    scene: 1,
    seen: "A small snowy town seen from above at dusk. Houses stand round a square with a tall lit Christmas tree in the middle. Night falls and the windows glow.",
    words: [
      {
        text: "Christmas Eve had arrived in a little town where every window seemed to hold a story.",
      },
    ],
  },
  {
    id: "1B",
    scene: 1,
    seen: "The old tree stands in the snowy square, covered in lights. Then, close up: one long green branch with no lights and no ornaments.",
    words: [
      { text: "Somewhere in the middle of it all stood an old Christmas tree..." },
      { text: "with one empty branch.", joins: true },
    ],
  },
  {
    id: "1C",
    scene: 1,
    seen: "The last bus stops at the edge of town. A young man, Elian, steps down with a travel bag and looks up the lane. Samuel, the driver, stays in the doorway.",
    words: [],
  },
  {
    id: "2A",
    scene: 2,
    seen: "Elian stands outside a bright bakery window full of bread. Inside, Clara, the baker, looks up and sees him.",
    words: [],
  },
  {
    id: "2B",
    scene: 2,
    seen: "Clara has come out to her doorstep. She holds out a warm pastry, and Elian takes it. A girl in a red coat, Mia, watches from across the snow with a sheet of paper in her hand.",
    words: [
      { who: "Clara", text: "Here. It's cold out." },
      { who: "Elian", text: "Thank you. That's very kind." },
    ],
  },
  {
    id: "2C",
    scene: 2,
    seen: "Clara holds an open hand towards the tree. Mia stands between them and it. She looks down at her paper and makes a fold. Later it is half a star, and she looks up at the tree.",
    words: [{ who: "Clara", text: "The tree's just there, in the square." }],
  },
  {
    id: "3A",
    scene: 3,
    seen: "Arthur, an old man in a green coat and flat cap, straightens an ornament on the tree. Mia comes up to him and points at the bare branch.",
    words: [{ who: "Mia", text: "Why does that one have nothing on it?" }],
  },
  {
    id: "3B",
    scene: 3,
    seen: "Arthur's face, close. The question has caught him. He looks along the empty branch, and his hand goes to his scarf. Then both of them, small beside the great tree, looking at it.",
    words: [{ who: "Arthur", text: "It was June's idea." }],
  },
  {
    id: "4A",
    scene: 4,
    seen: "The colour drains away and the same square appears in brown ink on warm paper, many years ago. A young Arthur and June stand there with one small case. Someone from the town comes to meet them and takes the case.",
    words: [
      { text: "Arthur remembered how June had once been a stranger here, too." },
      { text: "Someone had made room for them." },
    ],
  },
  {
    id: "4B",
    scene: 4,
    seen: "June stands under a younger tree with her hand held out to a bare branch. She keeps it there and turns to look back at young Arthur.",
    words: [{ who: "June", text: "Leave a little room. You never know who might need it." }],
  },
  {
    id: "4C",
    scene: 4,
    seen: "The bare branch, still in brown ink, with empty snow beneath it.",
    words: [{ text: "She wanted the tree to do the same for others." }],
  },
  {
    id: "5A",
    scene: 5,
    seen: "Colour comes back. Mia finishes her last fold beneath the same branch and looks up. Elian has come into the square. She holds out a small paper star, and he takes it in both hands.",
    words: [],
  },
  {
    id: "5B",
    scene: 5,
    seen: "The star in Elian's hands. It is folded from squared school paper, uneven and careful, with a length of red wool. There is blue handwriting in the middle.",
    words: [{ text: "There's room for you." }],
  },
  {
    id: "5C",
    scene: 5,
    seen: "Elian holds the star and looks at the empty branch, then at Arthur. Arthur nods and opens his hand towards it.",
    words: [],
  },
  {
    id: "5D",
    scene: 5,
    seen: "Arthur steadies the branch while Elian lifts the star, passes the red wool over it and lets go. The star hangs there. The branch is not empty any more.",
    words: [],
  },
  {
    id: "6A",
    scene: 6,
    seen: "Later. Clara stands at her door and sees the three of them by the tree, with the star. Then Samuel, off work, standing quietly beside his parked bus.",
    words: [{ text: "You never really know what someone is carrying." }, { text: "So be gentle." }],
  },
  {
    id: "6B",
    scene: 6,
    seen: "Arthur, hands folded, looking at the star on June's branch.",
    words: [{ text: "Make room." }],
  },
  {
    id: "6C",
    scene: 6,
    seen: "Arthur, Mia and Elian stand together under the star. The view draws back until the whole square can be seen, with the pale star between them.",
    words: [{ text: "And if you can, be the reason someone feels a little less alone." }],
  },
  {
    id: "6D",
    scene: 6,
    seen: "The whole town from above the roofs, under a wide quiet sky. Its windows are small points of light. Samuel's bus is parked at the stop. Beside the tree, the star still shines.",
    words: [{ text: "Who could use a little light from you?" }],
  },
];
