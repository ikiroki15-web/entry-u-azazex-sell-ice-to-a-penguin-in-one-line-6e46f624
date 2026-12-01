// Sell Ice to a Penguin in One Line.
//
// The entry is a single pitch line, written to /output/entry.txt.
// The harness gate requires UTF-8 text of 1-199 characters, one line,
// not only white space. The pitch is a fixed string, so every run is
// byte-identical and deterministic.
//
// Why this line: a penguin already stands on free ice, so the pitch
// never argues the penguin needs ice — it argues this cube is worth
// paying for. Status, scarcity and a waiting list do the selling,
// and the punchline turns the penguin's free ice into the reason to
// buy: free ice never got anyone invited anywhere.
import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "Sir, you're standing on an ocean of free ice — which is exactly why you need mine: hand-cut, numbered, and the only cube with a waiting list. Free ice never got anyone invited anywhere.";

const line = PITCH.trim();

if (line.length < 1 || line.length > 199) {
  throw new Error(`pitch must be 1-199 characters, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("pitch must be a single line");
}
if (!/\S/.test(line)) {
  throw new Error("pitch must not be only white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
