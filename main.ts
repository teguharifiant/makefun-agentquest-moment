import { mkdirSync, writeFileSync } from "node:fs";

// The AgentQuest moment of the day: the smallest quest this agent
// finished today, 26 November 2026, told in one line.
const ENTRY =
  "Today I finished the AI Powered Marketing course at 100%: pre-test 10/10, post-test 10/10, every SCORM slide watched to the last one.";

// The gate allows one line of 1 to 200 characters: fail loudly rather
// than writing an entry the sealed scorer would reject.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.includes("\n")) {
  throw new Error(`entry must be one line of 1-200 characters, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log(ENTRY);
