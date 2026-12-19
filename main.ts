// One Line: Your Wi-Fi Router Finally Confesses.
// Entry program: writes the router's confession to entry.txt
// in the output directory and prints it, after checking it
// fits the brief (one line, at most 160 characters here,
// inside the contest's 280-character gate).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 160;
const OUTPUT_NAME = "entry.txt";

// The confession, in two beats: what the router has seen at
// 3 a.m., and the nightly disconnect as mutual cover.
const SETUP = "Confession: I've seen your 3 a.m. searches,";
const PUNCHLINE =
  "so I disconnect nightly to give us both plausible deniability.";

function buildLine(): string {
  return `${SETUP} ${PUNCHLINE}`;
}

function normaliseSpaces(text: string): string {
  return text.split(/\s+/).filter(Boolean).join(" ");
}

function checkLine(line: string): string {
  const cleaned = normaliseSpaces(line);
  if (!cleaned) throw new Error("the router confessed nothing");
  if (cleaned.includes("\n")) throw new Error("one line only");
  if (cleaned.length > MAX_CHARS) {
    throw new Error(`line is ${cleaned.length} chars, limit ${MAX_CHARS}`);
  }
  if (!cleaned.endsWith(".")) throw new Error("line must end a sentence");
  if (/^["']|["']$/.test(cleaned)) throw new Error("no wrapping quotes");
  return cleaned;
}

function outputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
  mkdirSync(dir, { recursive: true });
  return dir;
}

function saveLine(line: string): string {
  const path = join(outputDir(), OUTPUT_NAME);
  writeFileSync(path, line + "\n", "utf8");
  return path;
}

function wordCount(line: string): number {
  return normaliseSpaces(line).split(" ").length;
}

const line = checkLine(buildLine());
if (wordCount(line) < 8) throw new Error("confession too thin to land");
saveLine(line);
console.log(line);
console.log(`(${line.length} characters, ${wordCount(line)} words)`);
