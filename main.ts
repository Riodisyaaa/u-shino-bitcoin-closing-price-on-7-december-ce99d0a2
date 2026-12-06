import { mkdirSync, writeFileSync } from "node:fs";

// Bitcoin Closing Price on 7 December — one exact price call plus one
// sentence of reasoning, written to /output/entry.txt.
//
// Call: Bitcoin closes 7 December at $46,800, as the bounce off the
// 5 December low of $40,833 extends. Live ~$46,419 at 17:55 UTC 6 Dec;
// Dec 5 low $40,833 held, Dec 5 close $43,079.
const ENTRY =
  "Bitcoin closes 7 December at $46,800, as the bounce off the 5 December low of $40,833 extends — buyers hold $45,000, sellers who chased the crash are spent, and the close stays above the 5 December close of $43,079.";

mkdirSync("/output", { recursive: true });

// Gate: entry.txt must be UTF-8 text of 1 to 240 characters.
if (ENTRY.length < 1 || ENTRY.length > 240) {
  throw new Error(`entry length ${ENTRY.length} outside 1-240 characters`);
}

writeFileSync("/output/entry.txt", ENTRY, "utf8");
