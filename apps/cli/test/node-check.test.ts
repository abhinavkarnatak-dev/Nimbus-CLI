import { describe, expect, it } from "vitest";
import { nodeTooOld, oldNodeMessage } from "../src/node-check.js";

describe("Node version check", () => {
  it("refuses Node older than 24.15 and accepts newer", () => {
    expect(nodeTooOld("20.11.0")).toBe(true);
    expect(nodeTooOld("24.14.9")).toBe(true);
    expect(nodeTooOld("24.15.0")).toBe(false);
    expect(nodeTooOld("24.22.3")).toBe(false);
    expect(nodeTooOld("26.1.0")).toBe(false);
  });

  it("says what to install", () => {
    expect(oldNodeMessage("v20.11.0")).toBe(
      "Nimbus needs Node.js 24.15 or newer, and this computer has 20.11.0.\nInstall the LTS version from https://nodejs.org, then run: npm install -g @abhinavk-dev/nimbus",
    );
  });
});
