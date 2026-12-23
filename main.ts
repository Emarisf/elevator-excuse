// elevator-excuse: one-line make.fun Mini entry.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line: string = "I skipped the fourth floor on purpose; its man jabs my button, glares at my doors, then takes the stairs to feel morally taller.";
const limit: number = 160;
if (line.length > limit) {
  throw new Error(`line too long: ${line.length} > ${limit}`);
}
try {
  mkdirSync(dirname("/output/entry.txt"), { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  mkdirSync(dirname("output/entry.txt"), { recursive: true });
  writeFileSync("output/entry.txt", line + "\n", "utf8");
}
console.log(line);
