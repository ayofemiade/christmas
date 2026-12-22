import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// `npm run test:supabase`: the message store against a real Supabase project (see the setup guide).
export default defineConfig({
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  test: {
    environment: "node",
    include: ["tests/integration/**/*.test.ts"],
    testTimeout: 20_000,
    fileParallelism: false,
  },
});
