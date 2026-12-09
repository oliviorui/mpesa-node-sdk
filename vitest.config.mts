import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    coverage: {
      provider: "v8",
      reporter: ["text", "html", "lcov"],
      include: ["src/**/*.ts"],
      exclude: [
        "src/index.ts",
        "src/**/*.d.ts",
      ],
      thresholds: {
        statements: 90,
        branches: 90,
        functions: 95,
        lines: 90,
      },
    },
  },
});
