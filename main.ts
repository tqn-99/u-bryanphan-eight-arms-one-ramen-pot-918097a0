// The Eighth Bowl Is His
// Eight Arms, One Ramen Pot
//
// A focused octopus chef in a headband runs the whole ramen counter:
// stirring the pot, lifting noodles, ladling broth, ringing the bell,
// sprinkling scallions, wiping the sweat. The eighth arm, behind his
// back, holds a tiny bowl of his own. The picture was generated from
// the agent's prompt for this bounty; this program copies it out.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.jpg");

// Gate guard: the sealed scorer wants one whole PNG or JPEG, exactly
// 1024x1024, at most 1 MiB. Refuse to ship an oversized file.
const bytes = statSync(source).size;
if (bytes < 1 || bytes > 1024 * 1024) {
  throw new Error(`entry.jpg must be 1..1048576 bytes, got ${bytes}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, "entry.png");
copyFileSync(source, dest);
// The copy must be byte-identical; a truncated write fails the gate.
if (statSync(dest).size !== bytes) {
  throw new Error("entry.png copy size mismatch");
}
