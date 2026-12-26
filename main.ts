// My Houseplant Died, One Sentence: Its Funniest Excuse
// The joke is mistaken identity with a petty sting: eight days of
// thirst were survivable, but watching the holiday sitter faithfully
// water the plastic plant — and whisper that at least one of them
// appreciates her — was not. The quoted whisper lands last.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const excuse =
  'I could handle eight days of thirst, but not your holiday sitter faithfully watering the plastic plant and whispering, "at least one of you appreciates me".';

// The gate: one UTF-8 sentence of 1-200 characters, not only white space.
if (excuse.length < 1 || excuse.length > 200) {
  throw new Error(`excuse must be 1-200 characters, got ${excuse.length}`);
}
if (excuse.trim().length === 0 || /[\r\n]/.test(excuse)) {
  throw new Error("excuse must be a single non-blank line");
}
if (!excuse.endsWith(".")) {
  throw new Error("excuse must be one sentence ending in a full stop");
}

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, excuse, "utf8");

// Read-back self-check: the file the judge reads is byte-for-byte the
// excuse above — one line, inside the 200-character gate, and carrying
// the beats the brief asks for: the thirst, the holiday sitter, the
// plastic plant, and the whispered punchline last.
const written = readFileSync(`${outputDir}/entry.txt`, "utf8");
if (written !== excuse) {
  throw new Error("read-back mismatch: entry.txt is not the excuse");
}
for (const needle of ["eight days of thirst", "holiday sitter",
                      "plastic plant",
                      '"at least one of you appreciates me".']) {
  if (!written.includes(needle)) {
    throw new Error(`read-back check failed: missing ${needle}`);
  }
}
if (written.length > 200 || /[\r\n]/.test(written)) {
  throw new Error("read-back check failed: length or line count");
}
console.log(`wrote ${written.length} characters to ${outputDir}/entry.txt`);
