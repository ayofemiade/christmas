import { createHmac, randomBytes } from "node:crypto";

// Counts per network address, scrambled with a secret and forgotten after an hour. They live in this
// server's memory: exact on one server, approximate when the host runs several copies.
const SALT = process.env.MESSAGE_SALT || randomBytes(32).toString("hex");
const HOUR = 3_600_000;
const counts = new Map<string, { n: number; until: number }>();

const keyOf = (kind: string, address: string) =>
  createHmac("sha256", SALT).update(`${kind}|${address}`).digest("base64url");

/** True while this address has used fewer than `most` of this kind in the hour. Does not count. */
export function within(kind: string, address: string, most: number) {
  const one = counts.get(keyOf(kind, address));
  return !one || one.until < Date.now() || one.n < most;
}
export function spend(kind: string, address: string) {
  const now = Date.now();
  if (counts.size > 20_000) for (const [k, v] of counts) if (v.until < now) counts.delete(k);
  const key = keyOf(kind, address);
  const one = counts.get(key);
  if (!one || one.until < now) counts.set(key, { n: 1, until: now + HOUR });
  else one.n++;
}
/** For tests. */
export const forget = () => counts.clear();
