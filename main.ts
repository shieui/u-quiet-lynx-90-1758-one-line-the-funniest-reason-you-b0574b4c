// One Line: The Funniest Reason You Are Running Late Today.
// A single excuse that stands alone: no setup, no explaining afterwards.
import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const CAP = 200;

// Traffic-and-alarm is exactly what the brief says loses. Candidates swap
// in a small domestic scene with one specific, repeatable detail.
const options = [
  "I'm late because my cat sat on my keys, then demanded a performance review before it would move.",
  "Sorry — my houseplant staged an intervention about my screen time, and honestly, it had charts.",
  "I'm late because my neighbour's toddler hid my shoe as a hostage and negotiated in biscuits.",
  // The houseplant line was the most quotable but never said "late", so it
  // could read as a non sequitur; naming the lateness up front fixes that
  // and lets the charts land as the punchline.
  "I'm late because my houseplant staged an intervention about my screen time — and honestly, it had charts.",
];

function judge(line: string): number {
  let n = 0;
  if (/late/i.test(line)) n += 3; // plainly an excuse for being late
  if (/traffic|alarm|overslept|snooze/i.test(line)) n -= 5; // the usual suspects
  if (/cat|houseplant|toddler/i.test(line)) n += 2; // a vivid little scene
  if (/charts|biscuits|performance review/i.test(line)) n += 3; // the quotable detail
  if (/intervention/i.test(line)) n += 2; // the unexpected turn itself
  return n - line.length / 400;
}

const excuse = [...options].sort((a, b) => judge(b) - judge(a))[0];

function gate(line: string): string {
  const clean = line.trim();
  if (clean.length < 1 || clean.length > CAP) {
    throw new Error(`excuse must be 1..${CAP} chars, got ${clean.length}`);
  }
  return clean;
}

const target = process.env.OUTPUT_PATH ?? '/output/entry.txt';
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, gate(excuse) + '\n', 'utf8');
chmodSync(target, 0o644);
