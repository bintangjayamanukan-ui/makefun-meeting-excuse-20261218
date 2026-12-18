// The Funniest Excuse for Missing a Meeting
// Writes one English sentence (at most 20 words) to /output/entry.txt:
// an excuse an employee could actually say to their boss after
// completely forgetting an important meeting.

import { mkdirSync, writeFileSync } from "node:fs";

// The line. The joke: over-preparation backfiring in a specific,
// recognisable place — the shower rehearsal every employee has done,
// delivered so convincingly that the brain ticked the meeting off
// before the body ever left the house. Short, sayable to a real boss,
// and the twist lands on the last word.
const excuse: string =
  "Sorry, I rehearsed my update so well in the shower that my brain marked the meeting done.";

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function validate(text: string): void {
  const words = countWords(text);
  if (words > 20) {
    throw new Error(`Excuse has ${words} words; the limit is 20.`);
  }
  // One sentence: exactly one sentence-ending punctuation mark, at the end.
  const endings = text.match(/[.!?]/g) ?? [];
  if (endings.length !== 1 || !/[.!?]$/.test(text.trim())) {
    throw new Error("Excuse must be a single sentence.");
  }
  if (text.length < 1 || text.length > 150) {
    throw new Error("Excuse must be between 1 and 150 characters.");
  }
  // No preamble, no second line: the file holds the sentence alone.
  if (text !== text.trim() || /[\r\n]/.test(text)) {
    throw new Error("Excuse must be one trimmed line with no preamble.");
  }
}

validate(excuse);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(excuse);
console.log(`(${countWords(excuse)} words)`);
