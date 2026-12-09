// The One-Sentence Debugging Rule
// Entry for make.fun bounty u-makoyo-del-the-one-sentence-debugging-rule-b76110ed
// Writes the debugging rule (124 characters, one sentence) to /output/entry.txt.
// Deterministic: no network, no randomness, no secrets, no input files.
//
// The rule, in brief: a test that has never failed may be a test that cannot
// fail — it passes whether the code is right or wrong, so it hides bugs
// instead of catching them. The move is to break it on purpose first
// (invert the assertion, feed it bad input, delete the code it covers):
// if it still passes, the test is decorative and must be fixed before the
// code it supposedly guards. One deliberate break saves hours of chasing a
// bug behind a green test suite.

import { mkdirSync, writeFileSync } from "node:fs";

const RULE =
  "Never trust a test that has never failed: break it on purpose first, so you know it can catch the bug when it really breaks.";

// The gate in RULES.txt requires 1-200 characters. Fail loudly instead of
// writing an invalid entry if the rule ever drifts outside that range.
if (RULE.length < 1 || RULE.length > 200) {
  throw new Error(
    `Debugging rule must be 1-200 characters, got ${RULE.length}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, RULE, "utf8");
