import type { z } from "zod";

/** Every answer: never kept by a cache, never indexed, never says where it came from. */
export function answer(body: unknown, status = 200) {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
      "Referrer-Policy": "no-referrer",
    },
  });
}

/** The address a request came from, as the host reports it. Only ever used scrambled. */
export const addressOf = (request: Request) =>
  request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
  request.headers.get("x-real-ip") ||
  "here";

/**
 * A request from our own pages, with a small JSON body of the right shape.
 * Other sites cannot post here: they would need our origin, and plain forms cannot send JSON.
 */
export async function body<T extends z.ZodType>(
  request: Request,
  shape: T,
): Promise<z.infer<T> | Response> {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!origin || !host || new URL(origin).host !== host) return answer({ error: "origin" }, 403);
  if (!request.headers.get("content-type")?.includes("application/json"))
    return answer({ error: "type" }, 415);
  const text = await request.text();
  if (text.length > 8192) return answer({ error: "size" }, 413);
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    return answer({ error: "shape" }, 400);
  }
  const parsed = shape.safeParse(data);
  return parsed.success ? parsed.data : answer({ error: "shape" }, 400);
}
