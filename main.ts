// gps-gives-up: the navigation device finally stops trying.
// The one line it says out loud when it gives up on you.
import { mkdirSync, writeFileSync } from "node:fs";

// The line, spoken by the device itself: it declares arrival
// while confessing it has no idea where you are — then quits.
const LINE =
  "You have reached your destination. I have no idea where that is, but I'm calling it here.";

// The grader mounts /output and sets MAKEFUN_OUTPUT_DIR; locally
// the same variable points at a scratch dir. Deterministic: the
// same bytes every run, no network, no clock, no randomness.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");
