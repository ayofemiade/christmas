// hang.mjs: puts Mia's star on the real branch, over a painted view of the town.
import { HOOK, STAR } from "../../storyboard/rig/shots.mjs"; import { star, STAR_DEFS } from "./star.mjs";
/** Ask the painter for these points, and paint with star: 0. */
export const MARKS = [STAR, [STAR[0], STAR[1] + 0.13, STAR[2]], [STAR[0], STAR[1] - 0.13, STAR[2]], HOOK];
/** big = how much larger than life, for pictures from far away. glow = size of the soft light round it. */
export function hang([c, a, b, k], w, h, { big = 1, glow = 0, edge = 0, pick } = {}) {
  const R = (Math.hypot(a[0] - b[0], a[1] - b[1]) / 2) * big, s = R / 100, y = c[1] + (big - 1) * R * 0.5, up = Math.max(10, (y - k[1]) / s - 102);
  const halo = glow ? `<radialGradient id="halo"><stop offset="0" stop-color="#fff3d2" stop-opacity=".75"/><stop offset=".4" stop-color="#ffe9bd" stop-opacity=".24"/><stop offset="1" stop-color="#ffe9bd" stop-opacity="0"/></radialGradient><circle cx="${c[0]}" cy="${y}" r="${R * glow}" fill="url(#halo)"/>` : "";
  /** edge = a soft pale rim, painted round a star seen from far away. It is paper in tree light, not a lamp. */
  const rim = edge ? `<g opacity="${edge}" filter="url(#rim)"><path d="M0-112L34-40 108-34 54 20 70 96 0 60-70 96-54 20-108-34-34-40Z" fill="#ffe7b8" stroke="#ffe7b8" stroke-width="22" stroke-linejoin="round"/></g>` : "";
  return { R, svg: `<svg class="a" style="left:0;top:0" width="${w}" height="${h}"><defs>${STAR_DEFS}<filter id="rim" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="16"/></filter></defs>${halo}<g transform="translate(${c[0]} ${y}) rotate(-3) scale(${s})">${rim}${star({ ...pick, up, text: R > 24, ink: R < 24 ? 5 : R < 60 ? 2.6 : 1.8 })}</g></svg>` };
}
