import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Past me, you just deleted your stop-loss — put it back: that 50x BTC revenge-long at 3:07 a.m. won't win back your $400, it'll liquidate the rent by 3:19 while you rehearse excuses for your landlord.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
