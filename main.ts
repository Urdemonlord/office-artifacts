// Office Artifacts: The One-Line Placard Contest
// Writes a single museum placard (at most 180 characters) to /output/entry.txt.
// The placard: a communal office kettle recast as an ancient artifact,
// its limescale read as archaeological strata, donated by Facilities.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Communal kettle, steel, c. 2019. Its limescale strata record a thousand shared mornings. Gift of Facilities, who have since disowned it.";

// The gate only accepts 1 to 180 characters of non-blank UTF-8 text.
// Fail loudly here rather than shipping a placard the gate would refuse.
if (LINE.length < 1 || LINE.length > 180 || LINE.trim().length === 0) {
  throw new Error(`placard is ${LINE.length} chars, outside the 1-180 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
