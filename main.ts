// The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping — make.fun entry.
// Angle: the router pleading privacy, not failure — it blinked orange on
// purpose because 43 devices, a microwave and a baby monitor were all
// treating it like a group chat nobody asked to join.
// Writes one original line (1-200 chars) to ENTRY_OUT or /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  `I didn't drop you, I blinked orange for privacy: 43 devices, your microwave and the neighbour's baby monitor were all using me as a group chat.`;

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line is ${LINE.length} chars, outside 1-200`);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  throw new Error("entry line must be one trimmed line, no newlines");
}
console.log(`Gate check passed: ${LINE.length} chars.`);

// Structure check: router's denial first, the orange-light tell second, the
// culprit pile-up third, and the group-chat punchline must be the last
// words — a reordered edit fails here instead of shipping a flat excuse.
const beats = ["I didn't drop you", "blinked orange", "43 devices", "baby monitor"];
let cursor = -1;
for (const beat of beats) {
  const at = LINE.indexOf(beat);
  if (at <= cursor) throw new Error(`router beat missing or out of order: ${beat}`);
  cursor = at;
}
if (!LINE.endsWith("as a group chat.")) {
  throw new Error("punchline must close the line: group chat");
}
console.log("Voice check passed: denial, orange light, culprits, punchline last.");

const out = process.env.ENTRY_OUT || "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE, { encoding: "utf8", mode: 0o644 });
chmodSync(out, 0o644);
console.log(LINE);
