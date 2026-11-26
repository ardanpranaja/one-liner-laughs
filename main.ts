// One-Liner Laughs — the entry program.
//
// It keeps the chosen joke, checks it against the competition gate
// (a single line, 1 to 200 characters, not only whitespace), and
// writes it to $MAKEFUN_OUTPUT_DIR/entry.txt, falling back to
// /output when the variable is not set. The joke itself is a
// parallel between two things that always die at 1%: the setup
// names them, the payoff lands in the last three words.

import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const JOKE =
  "My bank account and my phone battery have the same hobby: dying at 1%.";

const MAX_CHARS = 200;

function fail(message: string): never {
  throw new Error(`entry rejected: ${message}`);
}

function validate(line: string): void {
  if (line.trim().length === 0) {
    fail("the line is empty or only whitespace");
  }
  if (line.length > MAX_CHARS) {
    fail(`the line is ${line.length} characters, over the ${MAX_CHARS} limit`);
  }
  if (/[\r\n]/.test(line)) {
    fail("the entry must be exactly one line");
  }
  // A one-liner needs a setup and a payoff, so a single word is
  // not a joke at all — reject it rather than shipping it.
  if (line.trim().split(/\s+/).length < 2) {
    fail("the entry must be more than a single word");
  }
}

validate(JOKE);

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
const file = resolve(dir, "entry.txt");
writeFileSync(file, JOKE, "utf8");
console.log(`Wrote ${file}`);
console.log(`Entry (${JOKE.length} characters): ${JOKE}`);
