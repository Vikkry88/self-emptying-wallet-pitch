// The Useless Invention Pitch Tank — one-line pitch (<=200 chars).
// Entry: the Self-Emptying Wallet. A wallet's plain job is to hold money;
// this one spends it for you, silently, in the background — the sales logic
// holds together just long enough to become ridiculous, and the line closes
// on its strongest beat: "automate regret". Spoken to the investor, straight
// face throughout, no real brand, no shock value, just the pitch.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "The Self-Emptying Wallet spends your money for you, silently, in the background, so you never feel the guilt of buying anything. We're seeking $2 million to automate regret.";

// Fail loudly instead of writing an entry the gate would refuse:
// the sealed scorer needs UTF-8 text of 1 to 200 characters, not only
// white space (173 characters here, checked every run).
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-200 and non-blank`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
