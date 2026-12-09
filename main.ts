// Describe Your Cat in One Line — entry program.
// Writes a single original line describing one cat to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// One cat: Bramble, a scruffy black-and-white tom with one torn ear.
// His telling habit: he steals the neighbour's doormat at dawn and
// then sits on it all day, as if the porch now charges him rent in reverse.
const entry =
  "Bramble, a scruffy black-and-white tom with one torn ear, steals the neighbour's doormat at dawn, drags it to our porch, and sits on it all day like rent he is owed.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(`Wrote ${entry.length} characters to /output/entry.txt`);
