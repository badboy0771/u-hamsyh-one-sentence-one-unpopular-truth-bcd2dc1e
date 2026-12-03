import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One Sentence, One Unpopular Truth — make.fun bounty
// u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e
//
// The entry is a single sentence: a brutally honest, slightly unpopular
// truth about the group chat — the one place everyone pretends to read.
//
// Method: pick one concrete, specific habit (scrolling to the bottom of a
// group chat and dropping a bare "lol") instead of a generic complaint
// about phones or social media. The detail is what makes the line
// recognisable the moment it is read, and what makes it unlikely anyone
// else wrote the same words. The sentence is a constant, not generated:
// the judge compares the text itself, so the program's job is only to
// deliver it byte-for-byte, every run, with nothing extra attached.

// ---------------------------------------------------------------------------
// The entry
// ---------------------------------------------------------------------------

/** The single sentence this entry submits. */
const SENTENCE =
  "Nobody reads the group chat, they just scroll to the bottom and type 'lol' so nobody notices they skipped the whole thing.";

/** Gate limits from the competition rules: 1–200 UTF-8 characters. */
const MIN_CHARS = 1;
const MAX_CHARS = 200;

/** Default output path the grader reads. */
const DEFAULT_OUTPUT_PATH = "/output/entry.txt";

// ---------------------------------------------------------------------------
// Validation
// ---------------------------------------------------------------------------

/**
 * Check the sentence against the gate before writing it: non-empty,
 * within the 1–200 character cap, exactly one sentence (one terminal
 * period, no other sentence-ending punctuation), and no leading or
 * trailing whitespace. Fails loudly instead of shipping a bad entry.
 */
function validateSentence(text: string): void {
  const chars = [...text].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `sentence is ${chars} characters, outside the ${MIN_CHARS}–${MAX_CHARS} gate`,
    );
  }
  if (text !== text.trim()) {
    throw new Error("sentence has leading or trailing whitespace");
  }
  const terminators = text.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !text.endsWith(".")) {
    throw new Error(
      `sentence must end with exactly one period, found ${terminators.length} sentence terminator(s)`,
    );
  }
}

// ---------------------------------------------------------------------------
// Output
// ---------------------------------------------------------------------------

/**
 * Resolve where to write. The grader runs this program in a sandbox and
 * reads /output/entry.txt. ENTRY_OUTPUT lets a local run point at a
 * scratch file instead, so parallel builders sharing /output never
 * overwrite each other's verification runs.
 */
function resolveOutputPath(): string {
  return process.env.ENTRY_OUTPUT ?? DEFAULT_OUTPUT_PATH;
}

/** Write the validated sentence to the output path, creating its folder. */
function writeEntry(text: string, outputPath: string): void {
  validateSentence(text);
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, text, "utf8");
}

// ---------------------------------------------------------------------------
// Entry point
// ---------------------------------------------------------------------------

writeEntry(SENTENCE, resolveOutputPath());
