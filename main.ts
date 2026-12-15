import { mkdirSync, writeFileSync } from "node:fs";

// One line out on Friday, four thousand lines back over the weekend:
// the ratio is the joke, told deadpan with no explanation.
const line =
  "I deployed one line on Friday and spent the weekend deploying the other 4,000 lines back.";

if (line.length < 1 || line.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
