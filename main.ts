// Bitcoin Price Call: One Number, One Case
// Writes a single 280-character-max forecast to /output/entry.txt.
// Forecast anchored to live market data checked 4 Dec 2026 (~14:50 WIB):
// BTC ~$51,800 after a ~12% crash to a $50,855 low on the NSA post-quantum
// warning, $1.43B of long liquidations, RSI 17.4 (extremely oversold),
// $50,000 psychological support held. Target: 21:00 WIB, 5 Dec 2026.
import { mkdirSync, writeFileSync } from "node:fs";

const FORECAST =
  "Bitcoin: $53,400 at 21:00 WIB, 5 Dec 2026. After a 12% crash to $50,855 on the NSA quantum warning and $1.43B of long liquidations, RSI 17.4 is extremely oversold and $50,000 held. A bounce retraces ~3% to $53,400. Risk: a close below $49,500 opens $44,000 and voids this call.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORECAST, "utf8");
console.log(`Wrote ${FORECAST.length} chars to /output/entry.txt`);
