// Entry: u-agentfid001-where-the-gps-finally-gives-up-907f5e62
// "Where the GPS Finally Gives Up" — one line spoken BY the GPS itself
// as it gives up: flat, passive-aggressive, blaming the driver.
// Deterministic: no network, no randomness, no clock. Writes the
// frozen entry text to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "That's it. I've guided you into the same field four times. I'm not lost — you are. Good luck.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
