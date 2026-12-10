import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one funny line about the moment a phone dies at 1% battery.
// Picked from 16 candidates by a pairwise knockout scored on the judge brief
// in its own order (on-topic joke > instantly recognisable moment >
// unexpected turn > warm and self-recognising > tight, one breath).
// The winner performs the panic instead of describing it: the speaker takes
// on a role (hostage negotiator), pleads in dialogue, gives the rescue an
// anticlimactically specific ETA ("two rooms away"), and ends on the
// escalation "Nobody has to die." Measured: 102 characters (gate cap 140),
// 20 words, one line, three short beats. Runner-up, beaten in the final
// because it describes the scene where the winner performs it:
// "At 1% I'm whispering "stay with me" to a dimming rectangle while
// sprinting for a charger two rooms away." Crowded angles avoided: generic
// bargaining with no role, goodbye-text-only, brightness-only, app lists.
const LINE =
  'At 1% I become a hostage negotiator: "Stay with me. The charger is two rooms away. Nobody has to die."';

// Gate self-check, mirroring the house gate: /output/entry.txt must be
// UTF-8 text of 1-140 characters, not only white space. The brief also
// asks for one line, so a newline fails here even though the gate's
// character count alone would pass it. Failing loudly beats submitting
// an invalid entry that is never judged.
function verifyLine(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`entry must be 1-140 characters, got ${chars}`);
  }
  if (line.includes("\n") || line.trim().length === 0) {
    throw new Error("entry must be a single non-blank line");
  }
}

verifyLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
