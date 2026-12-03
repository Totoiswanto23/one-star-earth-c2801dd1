// one-star-earth-c2801dd1: a one-star review of planet Earth, written by
// a disappointed alien tourist. This program writes that single text to
// /output/entry.txt, where the gate reads it.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The review: an alien crosses nine light-years for Earth's famous blue
// oceans, then spends the first six hours trapped in an aeroplane
// (a "metal tube") breathing recycled air beside a man clipping his
// toenails — a specific traveller grievance, then the one-star verdict.
// Two sentences, alien-tourist voice, no stock phrases. Revision: the
// verdict line was tightened from "Beautiful water, worst waiting room
// in the galaxy — one star." to the punchier "Great water — worst
// waiting room in the galaxy, one star."
const MAX_CHARS = 250;

const LINE =
  'I crossed nine light-years for Earth\u2019s famous blue oceans, then spent six hours trapped in a metal tube breathing recycled air beside a man clipping his toenails. Great water \u2014 worst waiting room in the galaxy, one star.';

const sentences = LINE.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
if (
  LINE.length < 1 ||
  LINE.length > MAX_CHARS ||
  LINE.includes('\n') ||
  sentences > 2
) {
  console.error(`entry must be 1-${MAX_CHARS} chars, at most 2 sentences`);
  process.exit(1);
}

// No trailing newline: the file is exactly the two sentences, so no
// reader can count a third (empty) line.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE);
console.log(`wrote ${LINE.length} chars to ${join(OUTPUT_DIR, 'entry.txt')}`);
