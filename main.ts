// BTC Tomorrow: Sharpest Price Call Wins
// Entry program: writes one committed two-sentence BTC call for tomorrow
// (9 December 2026) to /output/entry.txt.
//
// Thesis (single, committed): BEARISH into the Fed decision. The 25bp
// rate HIKE on 9 December is already expected, so the hike itself cannot
// move the market — the new information is the dot plot: a hawkish set of
// projections signalling further tightening through 2027, which reprices
// risk assets lower and ends the relief rally from Saturday's $40,875 low.
// Call: BTC sinks back to $45,000 tomorrow. Dead if BTC closes the day
// above $50,000 (reclaim of the round-number resistance).
//
// Deterministic: no network, no clock, no randomness. Two runs produce
// byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";

const CALL =
  "Tomorrow BTC sinks back to $45,000: the Fed's expected 25bp hike arrives alongside a hawkish dot plot pointing to further tightening into 2027, killing the relief rally from Saturday's $40,875 low. Wrong if BTC closes the day above $50,000.";

function main(): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", CALL, "utf8");
  // Best-effort mirror next to the program; must never fail the run if the
  // working directory is read-only in the grading sandbox.
  try {
    mkdirSync("output", { recursive: true });
    writeFileSync("output/entry.txt", CALL, "utf8");
  } catch {
    // Ignore: /output/entry.txt is the only artifact that counts.
  }
}

main();
