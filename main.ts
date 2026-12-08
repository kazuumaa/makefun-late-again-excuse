import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// My entry for the "Late Again" excuse-off: an original one-line excuse,
// invented for this bounty. The joke is politeness taken too far — stuck
// in traffic, but the traffic is a funeral procession, so overtaking the
// hearse would be unforgivably rude. Believable, specific, one sentence.
const EXCUSE =
  "I got stuck behind a funeral procession and it felt rude to overtake the hearse.";

function checkLine(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length < 1 || trimmed.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${trimmed.length}`);
  }
  if (/\r|\n/.test(trimmed)) {
    throw new Error("entry must be a single line");
  }
  if (trimmed !== text) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
}

checkLine(EXCUSE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), EXCUSE, "utf8");
console.log(`wrote entry.txt (${EXCUSE.length} chars)`);
