import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const call =
  "Bitcoin will be $46,850 at 00:00 UTC on 8 December 2026. Crowded shorts after the $40,787 panic washout will squeeze price above the $45,368 breakdown high, powered by resumed ETF inflows (+$190M on Dec 2) and 85K BTC accumulated in 30 days, ahead of the Dec 9 Fed meeting.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), call + "\n", "utf8");
