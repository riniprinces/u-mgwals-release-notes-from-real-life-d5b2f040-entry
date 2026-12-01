// Release Notes From Real Life — make.fun entry (v2).
//
// The whole entry is a single changelog line about the most
// documented unsolved bug in domestic computing: socks go into
// the drawer in pairs and come out of the dryer one short.
// This program writes that line, and nothing else, to the
// grader's output file (/output/entry.txt) using only the
// Node.js standard library.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

// The entry. Version number + "Fixed:" + one concrete detail,
// then a dry "Known issue:" kicker, all on one line.
const ENTRY = {
  version: "v2.4.0",
  fixed:
    "socks now leave the drawer in matching pairs",
  knownIssue:
    "the dryer still eats one per load and denies everything",
};

const MAX_CHARS = 160;
const DEFAULT_OUTPUT = "/output/entry.txt";

function buildLine(entry: typeof ENTRY): string {
  return (
    `${entry.version} — Fixed: ${entry.fixed}. ` +
    `Known issue: ${entry.knownIssue}.`
  );
}

function countChars(text: string): number {
  // Spread counts Unicode code points, not UTF-16 units,
  // so the gate's 1-160 character limit is measured the same
  // way the scorer measures it.
  return [...text].length;
}

function checkLine(text: string): void {
  const n = countChars(text);
  if (n < 1 || n > MAX_CHARS) {
    throw new Error(
      `entry line must be 1-${MAX_CHARS} characters, got ${n}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry line must not be only whitespace");
  }
}

function resolveOutput(): string {
  const override =
    process.env.ENTRY_OUTPUT ?? process.env.OUTPUT_PATH;
  if (override !== undefined && override.trim().length > 0) {
    return resolve(override);
  }
  return DEFAULT_OUTPUT;
}

function writeLine(text: string, target: string): void {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, text, "utf8");
}

function main(): void {
  const line = buildLine(ENTRY);
  checkLine(line);
  try {
    writeLine(line, resolveOutput());
  } catch {
    // Local runs usually have no /output directory, so fall
    // back to a repo-local output folder for verification.
    writeLine(line, join(process.cwd(), "output", "entry.txt"));
  }
}

main();
