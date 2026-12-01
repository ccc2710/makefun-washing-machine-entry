import { mkdirSync, writeFileSync } from "node:fs";

const entryLine =
  "I spin for a living, and you still ask why I'm dizzy — try 1,200 RPM with a sock in your shoe.";

const targets = ["/output/entry.txt", "output/entry.txt"];

for (const target of targets) {
  const folder = target.slice(0, target.lastIndexOf("/")) || ".";
  mkdirSync(folder, { recursive: true });
  writeFileSync(target, entryLine + "\n", "utf8");
}

console.log(entryLine);
console.log(`Wrote the entry to ${targets.length} places.`);
