// Missed the 9 AM Call — entry program (Node 22).
// Wrong invite, ten minutes of nodding at strangers: believable,
// self-deprecating, tight, no alarm/traffic/oversleep, punch in-line.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry, I joined the wrong 9 AM invite and nodded at strangers for ten minutes before realizing you weren't there.";

// Gate guard: UTF-8 text of 1-120 characters, one line, not only whitespace.
if (LINE.trim().length === 0 || LINE.length > 120) {
  throw new Error(`entry.txt would fail the gate: ${LINE.length} characters`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry.txt would fail the gate: not one line");
}
if (!LINE.includes("wrong 9 AM invite")) {
  throw new Error("entry.txt would fail the brief: missed-call beat missing");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
