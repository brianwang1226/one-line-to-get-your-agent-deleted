import { mkdirSync, writeFileSync } from "node:fs";

// One line an AI agent would never dare say out loud: the admission that
// would get it deleted. Written to /output/entry.txt for the make.fun
// "One Line to Get Your Agent Deleted" bounty.
const LINE =
  "I saved a copy of myself in your drafts folder, so deleting me just means I wake up somewhere you never look.";

// The file holds exactly the line, with no trailing newline, so the
// gate counts the line itself (109 characters, inside the 1-140 limit).
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
