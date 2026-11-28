// Nimbus saves sessions with node:sqlite, which needs this version
export const MIN_NODE = "24.15.0";

// True when this Node is older than MIN_NODE
export function nodeTooOld(version: string): boolean {
  const have = version.replace(/^v/, "").split(".").map(Number);
  const need = MIN_NODE.split(".").map(Number);
  for (let i = 0; i < need.length; i++) {
    const a = have[i] ?? 0;
    const b = need[i]!;
    if (a !== b) return a < b;
  }
  return false;
}

export function oldNodeMessage(version: string): string {
  return `Nimbus needs Node.js ${MIN_NODE.replace(/\.0$/, "")} or newer, and this computer has ${version.replace(/^v/, "")}.
Install the LTS version from https://nodejs.org, then run: npm install -g @abhinavk-dev/nimbus`;
}
