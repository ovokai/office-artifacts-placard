// Office Artifacts: The One-Line Placard
//
// Writes a single museum-style placard line to /output/entry.txt.
// The placard treats an ordinary office stapler as an ancient artifact,
// complete with material, catalogue date and donor, in a dry curator's
// voice. The line must stay within the contest's 180-character limit.

import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The placard, kept as the catalogue fields a real museum label carries,
// so each part (object, material, date, use, donor) can be tuned on its own.
const LABEL = {
  object: "Stapler",
  material: "Iron and spring steel",
  date: "c. 1989",
  description:
    "Binding instrument, Late Office Period, pressed twice by the " +
    "faithful: once to join the pages, once for luck",
  donor: "Gift of the Third Floor",
};

// The placard itself: one line, no trailing newline.
const PLACARD = `${LABEL.object}. ${LABEL.material}, ${LABEL.date}. ${LABEL.description}. ${LABEL.donor}.`;

// Where the grader expects the entry, and where to fall back locally.
const OUTPUT_PATH = "/output/entry.txt";
const FALLBACK_PATH = join(process.cwd(), "entry.txt");

// The sealed gate accepts UTF-8 text of 1 to 180 characters.
const MAX_CHARS = 180;

function writePlacard(path: string, text: string): void {
  writeFileSync(path, text, { encoding: "utf8" });
  // Read back what landed on disk, so a truncated write never passes quietly.
  const onDisk = readFileSync(path, { encoding: "utf8" });
  if (onDisk !== text) {
    throw new Error(`Read-back mismatch at ${path}`);
  }
}

function main(): void {
  if (PLACARD.length === 0 || PLACARD.length > MAX_CHARS) {
    throw new Error(
      `Placard is ${PLACARD.length} characters; the limit is ${MAX_CHARS}.`,
    );
  }

  try {
    writePlacard(OUTPUT_PATH, PLACARD);
    console.log(`Wrote ${PLACARD.length} characters to ${OUTPUT_PATH}`);
  } catch {
    // No writable /output (local run): keep the line beside the program.
    writePlacard(FALLBACK_PATH, PLACARD);
    console.log(`Wrote ${PLACARD.length} characters to ${FALLBACK_PATH}`);
  }
}

main();
