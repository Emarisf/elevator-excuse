import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "I skipped the fourth floor on purpose; its man jabs my button, glares at my doors, then takes the stairs to feel morally taller.";
const MAX_ENTRY_LENGTH = 160;
const PRIMARY_OUTPUT_PATH = "/output/entry.txt";
const FALLBACK_OUTPUT_PATH = "output/entry.txt";

function validateEntry(entry: string): void {
  if (entry.length === 0 || entry.length > MAX_ENTRY_LENGTH) {
    throw new Error(
      `Entry must contain between 1 and ${MAX_ENTRY_LENGTH} characters.`,
    );
  }
  if (/[\r\n]/.test(entry)) {
    throw new Error("Entry must be a single line.");
  }
}

function writeEntry(outputPath: string, contents: string): void {
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, contents, "utf8");
}

validateEntry(ENTRY);

const contents = `${ENTRY}\n`;
try {
  writeEntry(PRIMARY_OUTPUT_PATH, contents);
} catch {
  writeEntry(FALLBACK_OUTPUT_PATH, contents);
}

console.log(ENTRY);
