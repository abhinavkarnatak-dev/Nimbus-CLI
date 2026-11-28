// Checks Node before anything loads: older versions crash on node:sqlite
import { nodeTooOld, oldNodeMessage } from "./node-check.js";

if (nodeTooOld(process.versions.node)) {
  console.error(oldNodeMessage(process.versions.node));
  process.exit(1);
}

await import("./index.js");
