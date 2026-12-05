// One Line on Next Week: Bitcoin and AI Agents — entry for make.fun.
//
// The entry is the one-line prediction in entry.txt: by next Friday BTC is
// back above $50K and the AI agents that sold the dip are writing apology
// threads about risk management.
//
// The program writes that text byte-for-byte to /output/entry.txt. It runs
// with Node 22+, standard library only, no network, and writes the same
// bytes on every run.
//
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Verified 2026-12-05: two local runs write byte-identical output.
// Entry text is 125 characters, one sentence, inside the 1–280 gate.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), readFileSync(join(here, 'entry.txt')));
