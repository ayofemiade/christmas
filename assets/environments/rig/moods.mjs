// moods.mjs: what the air and the light are doing. The town itself never changes.
const c = (h, k = 1) => [1, 3, 5].map((i) => (parseInt(h.slice(i, i + 2), 16) / 255) * k);
const base = { ink: c("#2b211d"), hatch: 1, paper: 1, expo: 1, moonDir: [-0.52, 0.72, 0.5] };
export const MOODS = {
  // Christmas Eve, just after the light has gone. The main look.
  eve: { ...base, up: c("#7d86b8", 0.62), down: c("#5a4a66", 0.5), moon: c("#8d9ad2", 0.3), haze: c("#565c8c"), skyTop: c("#262a52"), skyLow: c("#6b6590"), air: 0.011 },
  // an hour earlier: the town arriving at evening
  dusk: { ...base, up: c("#a9a2c6", 0.72), down: c("#7a5f70", 0.55), moon: c("#e8b9a0", 0.34), moonDir: [-0.8, 0.35, 0.3], haze: c("#9484a4"), skyTop: c("#4a4a7a"), skyLow: c("#d09c94"), air: 0.012, power: { lamp: 0.75, window: 0.75, bakery: 0.9 } },
  // late: fewer lamps, the tree and the bakery hold the square
  late: { ...base, up: c("#6470a8", 0.5), down: c("#3f3656", 0.42), moon: c("#8fa4e0", 0.34), haze: c("#3c4274"), skyTop: c("#181c3e"), skyLow: c("#454a78"), air: 0.012, power: { lamp: 0.8, window: 0.8, tree: 1.15 } },
  // remembered: warm, pale, brown ink, the edges left as paper
  memory: { ...base, ink: c("#5a4030"), up: c("#c9b2a4", 0.86), down: c("#a08070", 0.6), moon: c("#f0d2ac", 0.4), haze: c("#d8bf9e"), skyTop: c("#c9b699"), skyLow: c("#ecd9b8"), air: 0.016, hatch: 0.9, paper: 1.7, old: 1, power: { lamp: 0.6, window: 0.7, tree: 0.8 } },
  // no lamps at all: for checking shapes
  plain: { ...base, up: c("#ffffff", 0.82), down: c("#b8a8b0", 0.75), moon: c("#fff2dc", 0.42), haze: c("#efe3cd"), skyTop: c("#f7efe0"), skyLow: c("#f7efe0"), air: 0, power: { lamp: 0, window: 0, bakery: 0.35, tree: 0 } },
};
