// Where a point of the town is on the picture, for any camera on the way.
// The travels were painted beforehand. Between two drawings, the nearest one is moved and resized by these
// numbers, so a slow hand on the wheel sees the camera glide and not step.
import type { Shape } from "./journey";

/** eye x y z, looking at x y z, and the height of the view in degrees */
export type Camera = number[];
const ASPECT: Record<Shape, number> = { wide: 16 / 9, phone: 0.78 };
// The phone picture goes on above and below the approved framing. See TALL in assets/motion/rig/moves.mjs.
const TALL = { tall: 0.78 / 0.46, above: 0.17 };

export const between = (a: Camera, b: Camera, t: number): Camera =>
  a.map((v, i) => v + (b[i] - v) * t);

/** x and y from 0 to 1 across the picture, and how far away the point is. */
export function project([ex, ey, ez, tx, ty, tz, fov]: Camera, p: number[], shape: Shape) {
  const z = [ex - tx, ey - ty, ez - tz];
  const l = Math.hypot(...z);
  const back = z.map((v) => v / l);
  const flat = Math.hypot(back[0], back[2]);
  const side = [back[2] / flat, 0, -back[0] / flat];
  const up = [back[1] * side[2], back[2] * side[0] - back[0] * side[2], -back[1] * side[0]];
  const d = [p[0] - ex, p[1] - ey, p[2] - ez];
  const on = (axis: number[]) => axis[0] * d[0] + axis[1] * d[1] + axis[2] * d[2];
  const depth = -on(back);
  const k = 1 / Math.tan((fov * Math.PI) / 360);
  const x = 0.5 + ((on(side) / depth) * k) / ASPECT[shape] / 2;
  const y = 0.5 - ((on(up) / depth) * k) / 2;
  return { x, y: shape === "phone" ? TALL.above + y / TALL.tall : y, depth, k };
}

/** How to lay a drawing made by camera `a` so that it matches camera `b` at the place both look at. */
export function align(a: Camera, b: Camera, shape: Shape) {
  const point = a.slice(3, 6);
  const was = project(a, point, shape);
  const is = project(b, point, shape);
  const scale = (was.depth / is.depth) * (is.k / was.k);
  return { scale, x: is.x - was.x * scale, y: is.y - was.y * scale };
}
