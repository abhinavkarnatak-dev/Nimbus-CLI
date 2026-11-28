import { readFileSync } from "node:fs";
import { defineConfig } from "tsup";

const { version } = JSON.parse(readFileSync("package.json", "utf8")) as { version: string };

export default defineConfig({
  // bin checks the Node version, then loads index as its own chunk
  entry: ["src/bin.ts"],
  format: ["esm"],
  target: "node24",
  sourcemap: true,
  clean: true,
  // The harness ships inside the CLI; its own packages stay separate
  noExternal: ["@nimbus/harness"],
  define: { __NIMBUS_VERSION__: JSON.stringify(version) },
  // Keep node:sqlite and friends as written; plain "sqlite" is not a built-in
  removeNodeProtocol: false,
  // The loaded chunk gets a readable name
  esbuildOptions(options) {
    options.chunkNames = "nimbus-[hash]";
  },
  banner: { js: "#!/usr/bin/env node" },
});
