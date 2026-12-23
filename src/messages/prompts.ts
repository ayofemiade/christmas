// "Help me find the words": a few honest ways in, by what the writer wants to say.
// Words in [brackets] are theirs to fill in; inserting a suggestion selects the first of them.
// Draft wording, pending the owner.

export type Theme = {
  key: string;
  label: string;
  /** Opening lines: the writer carries on from them. */
  starts: string[];
  /** Whole notes, for someone who would rather change words than find them. */
  notes: string[];
};

export const THEMES: Theme[] = [
  {
    key: "thanks",
    label: "Thank you",
    starts: [
      "I don't think I ever properly thanked you for [what they did].",
      "You probably don't remember [the moment], but I do.",
    ],
    notes: [
      "I don't think I ever properly thanked you for [what they did]. It might have been a small thing to you, but it got me through a week I wasn't sure I'd get through.\n\nSo, thank you. I still think about it.",
      "This year you turned up when it counted. [The moment you're thinking of]. I noticed, and I haven't forgotten.\n\nThank you for being someone who does that.",
    ],
  },
  {
    key: "miss",
    label: "I miss you",
    starts: [
      "I keep thinking about [a memory of the two of you].",
      "Christmas isn't quite the same without you.",
    ],
    notes: [
      "I keep thinking about [a memory of the two of you]. It made me smile, and then it made me miss you.\n\nI'm not asking for anything. I just wanted you to know you're on my mind this Christmas.",
    ],
  },
  {
    key: "far",
    label: "Far apart",
    starts: [
      "We're far apart this year, but",
      "I wish I could be there for [something you'll miss].",
    ],
    notes: [
      "We're far apart this year, and I hate that I won't be there for [something you'll miss]. But I'll be thinking of you right at that moment.\n\nSave me a seat for next year.",
    ],
  },
  {
    key: "hard",
    label: "A hard year",
    starts: ["I know this year has been hard.", "You don't have to reply to this."],
    notes: [
      "I know this year has been hard, and I know there isn't much anyone can say to fix it. I'm not going to try.\n\nI just want you to know that I see how much you've carried, and I'm here. You don't have to reply.",
    ],
  },
  {
    key: "sorry",
    label: "I'm sorry",
    starts: ["I've been meaning to say this for a while.", "I'm sorry about [what happened]."],
    notes: [
      "I've been meaning to say this for a while: I'm sorry about [what happened]. I got it wrong, and I've thought about it more than you'd guess.\n\nI'd really like us to be all right. Whenever you're ready.",
    ],
  },
  {
    key: "remember",
    label: "Remembering someone",
    starts: [
      "I've been thinking about [their name] a lot this Christmas.",
      "Do you remember when [a memory of them]?",
    ],
    notes: [
      "I've been thinking about [their name] a lot this Christmas. I keep remembering [a small thing they used to do].\n\nI know this time of year is hard for you. I'm thinking of you both.",
    ],
  },
  {
    key: "again",
    label: "It's been too long",
    starts: [
      "It's been far too long.",
      "I saw [something that reminded me of you] and thought of you straight away.",
    ],
    notes: [
      "It's been far too long, and that's mostly my fault. I saw [something that reminded me of you] the other day and thought of you straight away.\n\nI'd love to catch up properly in the new year. No pressure, just an open door.",
    ],
  },
  {
    key: "proud",
    label: "I'm proud of you",
    starts: [
      "I don't say it enough, but I'm proud of you.",
      "I've watched you [what they've been working through] this year.",
    ],
    notes: [
      "I don't say it enough, but I'm proud of you. I've watched you [what they've been working through] this year, and you kept going even when it would have been easier not to.\n\nWhatever next year brings, I'm on your side.",
    ],
  },
  {
    key: "because",
    label: "Just because",
    starts: [
      "No reason. I just thought of you.",
      "You make [a place or a thing] better just by being there.",
    ],
    notes: [
      "No special reason for this. I thought of you today and realised I never tell you how glad I am that you're in my life.\n\nSo: I'm glad you're in my life. Happy Christmas.",
    ],
  },
];
