import * as fs from 'fs';
import * as path from 'path';

const entryText = `Daily 07:00 UTC: 1) Pull SOL + top-20 prices (Birdeye), DEX volume (DefiLlama), new pools (RugCheck), whale moves (Helius), sentiment (LunarCrush). 2) Score tokens 0-100: momentum 40%, volume change 30%, holder growth 20%, sentiment 10%; flag score >75 or volume +200% in 24h. 3) Alert via Telegram only on new flags or score crossing 80; suppress repeats 6h, mute scores <60. 4) Log runs to SQLite; on API error retry 3x with backoff, then alert FEED DOWN and reuse last good data marked stale. Cache Birdeye 5 min, max 500 calls/day.`;

const outputDir = '/output';
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

fs.writeFileSync(path.join(outputDir, 'entry.txt'), entryText, 'utf8');
console.log('Successfully wrote entry.txt');
