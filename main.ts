// The Funniest Lazy One-Liner — one line about being lazy, under 200 characters.
// The joke: laziness as an investment that backfires. I dodge a five-minute
// chore by spending a whole weekend automating it away, and the automation
// breaks on Monday — so the thing I built to kill the chore becomes the
// chore. The effort spent avoiding effort is the punchline, and the final
// sentence flips the whole setup on first read.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I spent a whole weekend automating a five-minute chore so I'd never have to do it again. It broke on Monday. Now the automation is the chore.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line must be 1-200 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} characters`);
