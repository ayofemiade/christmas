import type { Style } from "./rules";

/**
 * Each picture is one the story already painted. The letter around it never changes: only the picture,
 * and the few words under it that say what it shows.
 */
export const LOOKS: Record<Style, { name: string; about: string; alt: string; caption: string }> = {
  calm: {
    name: "Calm",
    about: "The whole town, every window lit",
    alt: "The snowy town at night from above the roofs, its windows lit.",
    caption: "Every window lit",
  },
  joyful: {
    name: "Joyful",
    about: "The square and its lit tree",
    alt: "The town square at night, with a tall lit Christmas tree.",
    caption: "The tree in the square",
  },
  tender: {
    name: "Tender",
    about: "A paper star on the branch",
    alt: "A paper star hanging from a branch of the tree, an old man standing near it.",
    caption: "A paper star on the branch",
  },
};
export const picture = (
  style: Style,
  shape: "wide" | "phone" | "small",
  kind: "avif" | "webp" = "webp",
) => `/pictures/send/${style}-${shape}.${shape === "small" ? "webp" : kind}`;
