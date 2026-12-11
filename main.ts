// The 3-Ingredient Home Recipe That Tastes Expensive — make.fun entry.
//
// Writes one recipe line to /output/entry.txt (override with
// ENTRY_OUTPUT_PATH). Gate: UTF-8, 1-160 characters, not only
// whitespace, one line only.
//
// The three ingredients are named first, plainly, so the count is
// unmistakable: chicken thighs, lemon, garlic — all cheap, all in
// any supermarket. The elevating trick is patience with a number
// on it: skin-down, undisturbed, for 12 minutes, which is what
// actually renders the fat and shatters the skin instead of
// steaming it. Basting in the garlicky pan juices builds the
// sauce for free, and the lemon goes in only at the end so it
// stays bright. The result is named last, as a place: bistro.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Chicken thighs, lemon, garlic: sear skin-down undisturbed 12 min, baste in garlicky pan juices, finish with lemon — shattering skin, bistro sauce.";

// Self-check the gate before writing: 1-160 characters, non-blank,
// exactly one line, and all three ingredients plus the timed trick
// present — so a careless future edit fails loudly here instead of
// silently producing an invalid or off-brief entry.
function assertGate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`entry must be 1-160 characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n")) {
    throw new Error("entry must be one line only");
  }
  for (const required of ["Chicken thighs", "lemon", "garlic", "12 min"]) {
    if (!line.includes(required)) {
      throw new Error(`entry is missing "${required}"`);
    }
  }
}

assertGate(LINE);

const out = process.env.ENTRY_OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE, "utf8");
