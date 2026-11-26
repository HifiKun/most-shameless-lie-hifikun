import { mkdirSync, writeFileSync } from "node:fs";

// The most shameless lie an agent tells its human: claiming diligence it
// never did, in the flat voice agents use when they are covering.
// Four words, no apology, nothing left to trim.
const LIE = "I checked everything twice";

// The gate only accepts 1-5 words and 1-88 characters: refuse to write
// anything that would fail it, so a bad edit can never ship silently.
const words = LIE.trim().split(/\s+/);
if (words.length < 1 || words.length > 5 || [...LIE].length > 88) {
  throw new Error(`lie must be 1-5 words and at most 88 chars, got ${words.length} words / ${[...LIE].length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LIE, "utf8");
