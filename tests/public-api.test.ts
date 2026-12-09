import { describe, expect, it } from "vitest";

import * as SDK from "../src/index.js";

describe("Public SDK API", () => {
  it("should export the Mpesa client", () => {
    expect(SDK.Mpesa).toBeDefined();
  });

  it("should export authentication utilities", () => {
    expect(SDK.validateCredentials).toBeTypeOf("function");
    expect(SDK.normalizePublicKey).toBeTypeOf("function");
    expect(SDK.encryptApiKey).toBeTypeOf("function");
    expect(SDK.createAuthHeaders).toBeTypeOf("function");
  });
});
