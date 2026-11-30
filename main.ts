// Pets Complain: One Line, One Laugh — make.fun entry
// One line in a cat's voice, airing a grievance about its human.
// The line is written exactly, byte for byte, to entry.txt.
// Gate: entry.txt must be UTF-8, 1-140 chars, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The vet calls me 'spicy.' One bite, one time, and now it's my whole personality.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
