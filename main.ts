import { mkdirSync, writeFileSync } from "node:fs";

const line = "I spin for a living, and you still ask why I'm dizzy — try 1,200 RPM with a sock in your shoe.";

for (const dir of ["/output", "output"]) {
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/entry.txt`, `${line}\n`, "utf8");
}

console.log(line);
