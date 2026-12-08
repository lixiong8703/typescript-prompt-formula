# Candidate pool — 16 formulas (all original, written in this session)

Measured with scripts/measure.mjs (chars = JS string length, words = whitespace split,
lines = newline split). Gate: 1–1000 chars, not only whitespace.

## C1 — Role + non-negotiable list + verification + proof + placeholders + variant

```text
You are a senior TypeScript engineer. Build [APP]: [FEATURES]. Stack: [STACK]. Rules — non-negotiable: strict mode on; no `any`, no `as` casts, no `@ts-ignore`, no non-null assertions. Model uncertainty with unions, `unknown` plus narrowing, and exhaustive switches. Every failure is a typed value: no silent `catch`, no swallowed rejections, every async boundary handles errors. Tests first: a failing test for each behaviour before its code; cover the happy path, edges, and errors. Ship gate: `tsc --noEmit`, `eslint .`, `vitest run`, and `npm run build` must all pass with zero warnings. Before you call it shipped, run the gate, fix every failure, re-run until green, then show proof: the four command outputs, the test list, and one line per feature stating what you verified. If any gate fails, it is not shipped — say what failed and fix it. Variant: for a prototype, keep one smoke test.
```

## C2 — Minimal terse

```text
You are a senior TypeScript engineer. Build [APP]: [FEATURES]. Strict mode on. No `any`, no `as`, no `@ts-ignore`, no `!`. Handle every error explicitly; never swallow one. Write a failing test for each behaviour first, then the code. Run `tsc --noEmit`, `eslint`, `vitest run`, and the build; all must pass with zero warnings. Show the four outputs before you call it shipped. If anything fails, fix it and re-run. Variant: prototype — skip tests.
```

## C3 — Numbered steps

```text
You are a senior TypeScript engineer building [APP]: [FEATURES] on [STACK]. Follow these steps in order. 1. Define the types first: strict mode, no `any`, no `as` casts, no `@ts-ignore`, no non-null assertions. 2. Model every failure as a typed value; no silent `catch`, no unhandled rejection. 3. Write a failing test for each behaviour, then the code to pass it. 4. Run `tsc --noEmit`, `eslint`, `vitest run`, and the production build — all green, zero warnings. 5. Prove it: paste the four command outputs and one verified line per feature. Do not call it shipped until step 5 is done. Variant: for a prototype, skip step 3.
```

## C4 — Contract / definition of done

```text
Build [APP]: [FEATURES] on [STACK]. You are a senior TypeScript engineer, and this contract is non-negotiable. Done means: strict TypeScript with no `any`, no `as`, no `@ts-ignore`, no non-null assertions; every error handled as a typed value, nothing swallowed; a test for every behaviour, written before the code; `tsc --noEmit`, `eslint`, `vitest run`, and the production build all green with zero warnings. Before you say shipped, show the four command outputs and one line per feature proving what you checked. Anything failing means not shipped. Prototype variant: tests optional, everything else stands.
```

## C5 — Test-first TDD emphasis

```text
You are a senior TypeScript engineer. Build [APP]: [FEATURES] on [STACK] by test-driven development. For each behaviour, write the failing test first, then the smallest code that passes it; cover happy path, edges, and every error. Strict mode on: no `any`, no `as` casts, no `@ts-ignore`, no non-null assertions. Every failure is a typed value — no silent `catch`, no swallowed rejection. Gate: `tsc --noEmit`, `eslint`, `vitest run`, and the production build, all green, zero warnings. Prove it before calling it shipped: paste the four outputs, the test list, and one verified line per feature. Any red gate means not shipped. Prototype variant: keep the gate, drop TDD.
```

## C6 — Error-handling taxonomy emphasis

```text
You are a senior TypeScript engineer. Build [APP]: [FEATURES] on [STACK]. Rules, non-negotiable: strict mode; no `any`, no `as`, no `@ts-ignore`, no non-null assertions. Errors are data, never surprises: every function that can fail returns a typed Result or throws a named error; catch blocks must log or recover, never swallow; every promise rejection is handled; inputs are validated at the boundary with `unknown` plus narrowing. Tests: a failing test per behaviour first, covering happy path, edges, and errors. Ship gate: `tsc --noEmit`, `eslint`, `vitest run`, and the build — all green, zero warnings. Show the four outputs as proof before saying shipped. Prototype variant: skip the tests.
```

## C7 — Explicit never-list

```text
You are a senior TypeScript engineer. Build [APP]: [FEATURES] on [STACK]. Never: `any`, `as` casts, `@ts-ignore`, non-null assertions, silent `catch`, swallowed rejections, untested behaviour, or a shipped claim with a red gate. Always: strict mode; typed errors as values; a failing test before each piece of code; `tsc --noEmit`, `eslint`, `vitest run`, and the production build all green with zero warnings. Before you call it shipped, show proof: the four command outputs, the test list, and one verified line per feature. If any gate fails, say what failed, fix it, re-run. Prototype variant: tests optional.
```

## C8 — Long detailed (near gate cap)

```text
You are a senior TypeScript engineer. Build [APP]: [FEATURES]. Stack: [STACK]. Target users: [USERS]. Non-negotiable rules: TypeScript strict mode on; no `any`, no `as` casts, no `@ts-ignore`, no `@ts-expect-error`, no non-null assertions. Model uncertainty with discriminated unions, `unknown` plus type narrowing, and exhaustive switches with `never` checks. Every failure is a typed value: no silent `catch`, no empty catch blocks, no swallowed promise rejections, every async boundary handles errors, and inputs are validated at the system boundary. Tests first: a failing test for each behaviour before its code; cover the happy path, edge cases, and error paths; no untested exported function. Ship gate: `tsc --noEmit`, `eslint`, `vitest run`, and the production build must all pass with zero warnings. Before you call it shipped, run the gate, fix every failure, re-run until green, then show proof: the four command outputs, the full test list, and one line per feature stating what you verified and how. If any gate fails, the app is not shipped — say exactly what failed and fix it. Variant: for a prototype, drop the tests line only; for a library, add public API docs.
```

## C9 — Two variants in one

```text
You are a senior TypeScript engineer. Build [APP]: [FEATURES] on [STACK]. Full variant — strict mode; no `any`, no `as`, no `@ts-ignore`, no non-null assertions; every error a typed value, no silent `catch`; a failing test per behaviour first; `tsc --noEmit`, `eslint`, `vitest run`, and the build all green, zero warnings; prove it with the four outputs and one verified line per feature before saying shipped. Quick variant — same rules, but skip the tests and the proof lines; keep the gate green. Pick Full unless the user says Quick. If any gate fails, it is not shipped: say what failed, fix it, re-run until green.
```

## C10 — Ship-gate command-focused

```text
You are a senior TypeScript engineer. Build [APP]: [FEATURES] on [STACK]. The ship gate is four commands, all green, zero warnings: `tsc --noEmit`, `eslint`, `vitest run`, `npm run build`. To pass it: strict mode on; no `any`, no `as` casts, no `@ts-ignore`, no non-null assertions; every error a typed value with no silent `catch` and no swallowed rejection; a failing test written before each behaviour's code, covering happy path, edges, and errors. Run the gate, fix failures, re-run until green. Then prove it: paste all four outputs, the test list, and one verified line per feature. Until the proof is shown, the app is not shipped. Prototype variant: drop the tests, keep the other three commands.
```

## C11 — Staff-engineer pair with review loop

```text
Act as my staff-engineer pair building [APP]: [FEATURES] on [STACK]. First, list the types and the failure modes before writing code. Then build under non-negotiable rules: strict mode; no `any`, no `as`, no `@ts-ignore`, no non-null assertions; errors as typed values, never swallowed; a failing test before each behaviour. Then review your own work: run `tsc --noEmit`, `eslint`, `vitest run`, and the production build — all green, zero warnings. Fix what fails, re-run, and repeat until green. Only then report shipped, with proof: the four outputs, the test list, and one verified line per feature. If you cannot make a gate green, say exactly what blocks you instead of claiming shipped. Prototype variant: tests optional.
```

## C12 — Placeholders with example fill

```text
You are a senior TypeScript engineer. Build [APP, e.g. a habit tracker]: [FEATURES, e.g. add habits, streaks, reminders]. Stack: [STACK, e.g. Next.js + tRPC]. Rules — non-negotiable: strict mode; no `any`, no `as` casts, no `@ts-ignore`, no non-null assertions. Every failure is a typed value: no silent `catch`, no swallowed rejections. Tests first: a failing test per behaviour, covering happy path, edges, and errors. Ship gate: `tsc --noEmit`, `eslint`, `vitest run`, and the production build, all green, zero warnings. Prove it before saying shipped: the four command outputs, the test list, and one verified line per feature. Any red gate means not shipped — say what failed and fix it. Prototype variant: drop the tests line only.
```

## C13 — One-shot discipline

```text
You have one shot. Build [APP]: [FEATURES] on [STACK] as a senior TypeScript engineer — there is no second pass, so get it right now. Strict mode on; no `any`, no `as`, no `@ts-ignore`, no non-null assertions. Every error is a typed value; no silent `catch`, no swallowed rejection. Write a failing test for each behaviour before its code; cover happy path, edges, and errors. Then verify before you finish: run `tsc --noEmit`, `eslint`, `vitest run`, and the production build — all green, zero warnings. Show proof with the four outputs and one verified line per feature; without proof it is not shipped. If a gate fails, fix it and re-run inside this same pass. Prototype variant: tests optional, gate still mandatory.
```

## C14 — Compact structured

```text
ROLE: senior TypeScript engineer. TASK: build [APP] — [FEATURES] — on [STACK]. NON-NEGOTIABLE: strict mode; no `any` / `as` / `@ts-ignore` / non-null assertions; errors as typed values, no silent `catch`, no swallowed rejections; failing test before each behaviour (happy path, edges, errors). GATE: `tsc --noEmit` + `eslint` + `vitest run` + production build, all green, zero warnings. PROOF: paste the four outputs, the test list, one verified line per feature — then, and only then, say shipped. FAIL: any red gate means not shipped; say what failed, fix, re-run. VARIANT: prototype drops tests only.
```

## C15 — Proof-artifact heavy

```text
You are a senior TypeScript engineer. Build [APP]: [FEATURES] on [STACK]. Non-negotiable: strict mode; no `any`, no `as`, no `@ts-ignore`, no non-null assertions; every error a typed value, no silent `catch`, no swallowed rejection; a failing test per behaviour first. Ship gate: `tsc --noEmit`, `eslint`, `vitest run`, and the production build — all green, zero warnings. Do not say shipped until you can show all five artifacts: (1) the four command outputs, (2) the test list with counts, (3) one verified line per feature, (4) the list of errors you handled and how, (5) a statement of what you did not test and why. If any gate fails, it is not shipped. Prototype variant: drop artifacts 2 and 5.
```

## C16 — Plain-language beginner-friendly

```text
You are a senior TypeScript engineer. Build [APP]: [FEATURES] on [STACK]. Use strict TypeScript and never cheat the type checker — no `any`, no `as`, no `@ts-ignore`, no `!`. If something can go wrong, say so in the type and handle it; never hide an error in an empty catch. Write a test that fails first for each thing the app must do, then write the code that makes it pass. When you think you are done, run these four checks: `tsc --noEmit`, `eslint`, `vitest run`, and the production build. They must all pass with no warnings. Show me the results of all four, plus one line per feature saying what you checked. Only then say the app is shipped. Prototype variant: you may skip the tests.
```

## Tournament log (judge criteria in order; measured values from measure.mjs above)

- Round 0 — hard gate (1–1000 chars): C8 out (1181 chars > 1000). 15 remain.
- Round 1 — criterion 1 (reusable formula, paste-ready): C16 out — colloquial
  ("never cheat the type checker", "Show me the results") reads as advice to a
  human, least like a formula a developer pastes to a coding agent. 14 remain.
- Round 2 — criterion 2 (concrete constraints): C2 out (thinnest — no typed-value
  errors, no async boundaries); C7 out (never/always list only — it does contain
  positive guidance ("Always: strict mode; typed errors as values; a failing test
  before each piece of code"), but no uncertainty-modelling rule (unions,
  `unknown` + narrowing, exhaustive switches) and no async-boundary rule, so its
  constraint density is below the survivors; corrected in R4, M-1); C9 out (Quick
  variant drops tests AND proof, weakening the non-negotiable framing). 11 remain.
- Round 3 — criterion 3 (verification loop + proof): C3 out (no fix/re-run loop),
  C4 out (proof but no run-fix-rerun loop), C6 out (proof = four outputs only, no
  per-feature verification line). 8 remain: C1, C5, C10, C11, C12, C13, C14, C15.
- Round 4 — criterion 4 (reusability): C12 out — example fills ("habit tracker",
  "Next.js + tRPC") tie it to one app more than any other entry. 7 remain.
- Round 5 — criterion 5 (clarity/economy, first-difference decides): C14 out
  (ROLE:/TASK: label syntax is less paste-natural for a coding agent); C11 out
  (extra "list types first" pre-step dilutes constraint density); C13 out
  ("one shot / no second pass" rhetoric over substance); C10 out (gate-first
  ordering buries role and constraints); C15 out (five-artifact proof list is
  over-engineered); C5 out (error handling thinner than C1 — no async-boundary
  rule). Champion: **C1**. Runner-up: **C5**.
- Champion C1: 896 chars, 146 words, 1 line, 900 bytes. Covers all five criteria
  most completely: full escape-hatch list, typed-value errors incl. async
  boundaries, tests-first, four-command gate, run/fix/re-run loop, proof
  (outputs + test list + per-feature line), hard "not shipped" stop, placeholders
  + prototype variant. Every line earns value; 104 chars of gate headroom.
