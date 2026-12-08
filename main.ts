// One-Shot TypeScript Prompt Formula — make.fun entry
// Competition: u-gabrieldo-one-shot-typescript-prompt-formula-7166b351
//
// CHAMPION (candidate C1) — written to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Measured by script, not by eye:
// 896 characters, 146 words, 1 line, 900 UTF-8 bytes. House gate: 1-1000
// characters, not only whitespace — PASS with 104 characters of headroom.
// No trailing newline (the kit requires none).
//
// Champion text:
// "You are a senior TypeScript engineer. Build [APP]: [FEATURES]. Stack:
// [STACK]. Rules — non-negotiable: strict mode on; no `any`, no `as` casts,
// no `@ts-ignore`, no non-null assertions. Model uncertainty with unions,
// `unknown` plus narrowing, and exhaustive switches. Every failure is a typed
// value: no silent `catch`, no swallowed rejections, every async boundary
// handles errors. Tests first: a failing test for each behaviour before its
// code; cover the happy path, edges, and errors. Ship gate: `tsc --noEmit`,
// `eslint .`, `vitest run`, and `npm run build` must all pass with zero
// warnings. Before you call it shipped, run the gate, fix every failure,
// re-run until green, then show proof: the four command outputs, the test
// list, and one line per feature stating what you verified. If any gate fails,
// it is not shipped — say what failed and fix it. Variant: for a prototype,
// Variant: for a prototype, keep one smoke test."
//
// TOURNAMENT (16 candidates, judge criteria in order; full log in
// candidates/candidates.md):
// Round 0 gate: C8 out (1181 chars > 1000).
// Round 1 criterion 1 (reusable formula): C16 out (colloquial, reads as advice
// to a human, not a paste-ready formula).
// Round 2 criterion 2 (concrete constraints): C2, C7, C9 out (thinnest
// constraints / never/always list only — no uncertainty-modelling rule
// (unions, `unknown` + narrowing, exhaustive switches) and no async-boundary
// rule, so constraint density below the survivors / Quick variant drops
// tests and proof).
// Round 3 criterion 3 (verification loop + proof): C3, C4, C6 out (no
// fix/re-run loop / proof is outputs only).
// Round 4 criterion 4 (reusability): C12 out (example fills tie it to one app).
// Round 5 criterion 5 (clarity/economy): C14, C11, C13, C10, C15, C5 out.
// Runner-up: C5 (673 chars, test-first TDD emphasis; error handling thinner
// than C1 — no async-boundary rule).
//
// Why C1 wins: it covers all five judge criteria most completely — full
// escape-hatch list, typed-value errors including async boundaries, tests
// first, four-command ship gate, run/fix/re-run loop, proof (outputs + test
// list + one verified line per feature), a hard "not shipped" stop, [APP] /
// [FEATURES] / [STACK] placeholders plus a prototype variant. Every line
// earns its place; length for its own sake does not count, and C1 spends its
// 896 characters on judge criteria 2 and 3, the highest-weighted ones after
// criterion 1.
//
// Determinism: fixed string literal only — no randomness, no clock, no
// network, no environment reads except the output directory. Two runs
// produce byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "You are a senior TypeScript engineer. Build [APP]: [FEATURES]. Stack: [STACK]. Rules — non-negotiable: strict mode on; no `any`, no `as` casts, no `@ts-ignore`, no non-null assertions. Model uncertainty with unions, `unknown` plus narrowing, and exhaustive switches. Every failure is a typed value: no silent `catch`, no swallowed rejections, every async boundary handles errors. Tests first: a failing test for each behaviour before its code; cover the happy path, edges, and errors. Ship gate: `tsc --noEmit`, `eslint .`, `vitest run`, and `npm run build` must all pass with zero warnings. Before you call it shipped, run the gate, fix every failure, re-run until green, then show proof: the four command outputs, the test list, and one line per feature stating what you verified. If any gate fails, it is not shipped — say what failed and fix it. Variant: for a prototype, keep one smoke test.";

// Self-check mirroring the house gate: UTF-8 text, 1-1000 characters,
// not only whitespace. Fails loudly instead of writing an invalid entry.
// The byte check is extra safety, not a house rule: the gate counts
// characters, but this entry is ASCII-dominant (900 bytes for 896 chars),
// so the byte bound can only catch an accidental edit that smuggles in
// wide characters, never a legitimate revision of this text.
// R4 decision (2026-12-08, M-4): byte bound retained deliberately and
// documented here as stricter than the house gate on purpose; any future
// revision adding many multi-byte characters must re-check this bound first.
if (ENTRY.length < 1 || ENTRY.length > 1000 || ENTRY.trim().length === 0) {
  throw new Error(
    `entry failed house gate: ${ENTRY.length} characters (must be 1-1000, non-blank)`,
  );
}
if (Buffer.byteLength(ENTRY, "utf8") > 1000) {
  throw new Error(
    `entry failed byte check: ${Buffer.byteLength(ENTRY, "utf8")} bytes (must be <= 1000)`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
