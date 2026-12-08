import { writeFileSync, mkdirSync } from "node:fs";

// One bold line: crypto and AI predictions for 2027. Gate: 1-200 chars, UTF-8.
// One bold, specific, falsifiable prediction for both crypto and AI.
const ENTRY =
  "By end of 2027, BTC trades above $150,000 while the first AI agent fund outperforms every human hedge fund — and the SEC's biggest case is against a model, not a person.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try {
  mkdirSync(outDir, { recursive: true });
} catch {}
const text = ENTRY.endsWith("\n") ? ENTRY : ENTRY + "\n";
writeFileSync(`${outDir}/entry.txt`, text, "utf8");
process.stdout.write(text);
