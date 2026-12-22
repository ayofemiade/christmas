import { describe, expect, it } from "vitest";
import { parsePublicEnv } from "@/config/public-env";

describe("parsePublicEnv", () => {
  it("falls back to the local address when nothing is set", () => {
    expect(parsePublicEnv({}).NEXT_PUBLIC_SITE_URL).toBe("http://localhost:3000");
  });

  it("accepts an https address", () => {
    const env = parsePublicEnv({ NEXT_PUBLIC_SITE_URL: "https://example.com" });
    expect(env.NEXT_PUBLIC_SITE_URL).toBe("https://example.com");
  });

  it.each(["example.com", "javascript:alert(1)"])("rejects %s", (value) => {
    expect(() => parsePublicEnv({ NEXT_PUBLIC_SITE_URL: value })).toThrow();
  });
});
