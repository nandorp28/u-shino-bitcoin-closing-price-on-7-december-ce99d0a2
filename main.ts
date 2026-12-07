// Bitcoin Closing Price on 7 December — make.fun bounty entry.
//
// Writes exactly one text to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output):
// one exact BTC price in USD for the Binance BTC/USDT daily close on 7 Dec
// plus one sentence of concrete reasoning. Deterministic, no network, no
// file reads, no deps. The program's ONLY output is the entry file.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bitcoin $47,640 at the 7 Dec close: Binance said no evidence the cryptography is broken, $116M of shorts blew up in an hour, and the squeeze carries price back to the day's high.";

// Gate: the entry must be UTF-8 text of 1 to 240 characters, not only
// whitespace. Fail loudly instead of writing an invalid entry.
if ([...ENTRY].length < 1 || [...ENTRY].length > 240 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${[...ENTRY].length} outside the 1-240 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
