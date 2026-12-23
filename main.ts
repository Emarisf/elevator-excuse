import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const entry =
  "I skipped the fourth floor on purpose; its man jabs my button, glares at my doors, then takes the stairs to feel morally taller.";

if (
  entry.length === 0 ||
  entry.trim() !== entry ||
  /[\r\n]/.test(entry) ||
  [...entry].length > 160
) {
  console.error("entry must be one line of at most 160 characters");
  process.exit(1);
}

function writeEntry(target: string): void {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, `${entry}\n`, "utf8");
}

try {
  writeEntry("/output/entry.txt");
} catch (primaryError) {
  try {
    writeEntry(join(process.cwd(), "output", "entry.txt"));
  } catch (fallbackError) {
    console.error(
      `failed to write entry: ${primaryError instanceof Error ? primaryError.message : String(primaryError)}; fallback: ${fallbackError instanceof Error ? fallbackError.message : String(fallbackError)}`,
    );
    process.exit(1);
  }
}

console.log(entry);
