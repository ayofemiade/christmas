import type { Style } from "./rules";

/** Each style is a picture already painted for the story, and what it is for. */
export const LOOKS: Record<Style, { name: string; about: string; alt: string }> = {
  calm: {
    name: "Calm",
    about: "The whole town, every window lit. For most messages.",
    alt: "The snowy town at night from above the roofs, its windows lit.",
  },
  joyful: {
    name: "Joyful",
    about: "The square and its lit tree. For thanks and good news.",
    alt: "The town square at night, with a tall lit Christmas tree.",
  },
  tender: {
    name: "Tender",
    about: "A paper star on the branch. For missing someone, sorry, or a hard year.",
    alt: "A paper star hanging from a branch of the tree, an old man standing near it.",
  },
};
export const picture = (
  style: Style,
  shape: "wide" | "phone" | "small",
  kind: "avif" | "webp" = "webp",
) => `/pictures/send/${style}-${shape}.${shape === "small" ? "webp" : kind}`;
