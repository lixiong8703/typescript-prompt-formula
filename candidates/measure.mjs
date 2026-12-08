// Measure every candidate in candidates.md: chars, words, lines, UTF-8 bytes, gate check.
import { readFileSync } from "node:fs";

const src = readFileSync(new URL("../candidates/candidates.md", import.meta.url), "utf8");
const blocks = [...src.matchAll(/## (C\d+) — ([^\n]+)\n\n```text\n([\s\S]*?)\n```/g)];
for (const [, id, name, text] of blocks) {
  const chars = text.length;
  const words = text.split(/\s+/).filter(Boolean).length;
  const lines = text.split("\n").length;
  const bytes = Buffer.byteLength(text, "utf8");
  const ok = chars >= 1 && chars <= 1000 && text.trim().length > 0;
  console.log(`${id} | ${chars} chars | ${words} words | ${lines} lines | ${bytes} bytes | gate ${ok ? "PASS" : "FAIL"} | ${name}`);
}
console.log(`total candidates: ${blocks.length}`);
