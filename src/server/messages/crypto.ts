import {
  createCipheriv,
  createDecipheriv,
  createHash,
  hkdfSync,
  randomBytes,
  timingSafeEqual,
} from "node:crypto";

// A message is kept locked with a key that only its link holds (T2). Its id comes from the link too,
// but neither the id nor the stored box can be turned back into the link.
const SALT = "the-light-we-leave-on/messages/1";
const derive = (token: string, info: "id" | "key") =>
  Buffer.from(hkdfSync("sha256", Buffer.from(token, "utf8"), SALT, info, 32));

export const idOf = (token: string) => derive(token, "id").toString("hex");

export function lock(token: string, data: unknown) {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", derive(token, "key"), iv);
  const body = Buffer.concat([cipher.update(JSON.stringify(data), "utf8"), cipher.final()]);
  return Buffer.concat([iv, body, cipher.getAuthTag()]).toString("base64url");
}

/** Undefined when the token does not fit the box. */
export function unlock<T>(token: string, box: string): T | undefined {
  try {
    const all = Buffer.from(box, "base64url");
    const decipher = createDecipheriv("aes-256-gcm", derive(token, "key"), all.subarray(0, 12));
    decipher.setAuthTag(all.subarray(all.length - 16));
    const plain = Buffer.concat([
      decipher.update(all.subarray(12, all.length - 16)),
      decipher.final(),
    ]);
    return JSON.parse(plain.toString("utf8")) as T;
  } catch {
    return undefined;
  }
}

export const hash = (text: string) => createHash("sha256").update(text, "utf8").digest("hex");
export const same = (a: string, b: string) =>
  a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));
