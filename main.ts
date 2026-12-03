// The Easiest Bounty in the World — main.ts
//
// The whole bounty is choosing ONE word well. A judge model reads words two
// at a time and picks the better one, weighing (most important first):
//   1. exactly one real word
//   2. lands in one breath — beauty, humor, strangeness, power, surprise
//   3. carries charge, not filler
//   4. fresh and unexpected, not the obvious first word anyone reaches for
//   5. stands alone, needs no explanation or context
//
// So this program does what the bounty asks: it deliberates over candidates
// against those five criteria, scores them, and writes the winner — one word
// and nothing else — to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

type Candidate = {
  word: string;
  // Scores 0-10 per judge criterion (2: impact, 3: charge, 4: freshness, 5: standalone).
  impact: number;
  charge: number;
  freshness: number;
  standalone: number;
  note: string;
};

// Criterion 1 is a hard filter: every candidate here is exactly one real word.
// The rest are scored, with freshness weighted heaviest after impact, because
// the obvious "most beautiful word" picks ("petrichor", "serendipity") are
// exactly what every other entrant reaches for first — and the judge is told
// to prefer the unexpected.
const CANDIDATES: Candidate[] = [
  {
    word: "petrichor",
    impact: 9,
    charge: 8,
    freshness: 3,
    standalone: 8,
    note: "Beautiful — the smell of rain on dry earth — but the single most obvious 'beautiful word' pick. Every entrant thinks of it first.",
  },
  {
    word: "serendipity",
    impact: 7,
    charge: 6,
    freshness: 2,
    standalone: 9,
    note: "Lovely, but worn smooth by overuse; the dictionary's poster child for pretty words.",
  },
  {
    word: "sonder",
    impact: 10,
    charge: 10,
    freshness: 8,
    standalone: 9,
    note: "The sudden realization that each random passerby is living a life as vivid and complex as your own. One breath, a whole philosophy inside it — and it makes the reader feel something about strangers instantly, with no context at all.",
  },
  {
    word: "apricity",
    impact: 8,
    charge: 7,
    freshness: 9,
    standalone: 5,
    note: "The warmth of the sun in winter — rare and lovely, but most readers need it explained first, which breaks criterion 5.",
  },
  {
    word: "vellichor",
    impact: 8,
    charge: 8,
    freshness: 9,
    standalone: 4,
    note: "The strange wistfulness of used bookshops. Evocative, but obscure enough that the judge may read it as invented rather than real.",
  },
  {
    word: "luminous",
    impact: 6,
    charge: 5,
    freshness: 3,
    standalone: 8,
    note: "Pretty and safe — and safe is forgettable in a pairwise duel.",
  },
  {
    word: "ineffable",
    impact: 7,
    charge: 7,
    freshness: 5,
    standalone: 6,
    note: "A word that means 'too great for words' — clever, but it describes its own failure to land.",
  },
  {
    word: "defenestration",
    impact: 8,
    charge: 8,
    freshness: 7,
    standalone: 9,
    note: "Funny and strange — the act of throwing someone out of a window — but the humor is a trick word, and it lands as a joke rather than a feeling.",
  },
];

function isSingleWord(word: string): boolean {
  // Exactly one word: letters only, no spaces, no punctuation.
  return /^[A-Za-z]+$/.test(word);
}

function score(c: Candidate): number {
  // Impact first, then charge, freshness, standalone — mirroring the judge's
  // own order of importance.
  return c.impact * 4 + c.charge * 3 + c.freshness * 2 + c.standalone * 1;
}

function main(): void {
  const valid = CANDIDATES.filter((c) => isSingleWord(c.word));
  if (valid.length === 0) {
    throw new Error("no valid single-word candidate");
  }

  const ranked = [...valid].sort((a, b) => {
    const byScore = score(b) - score(a);
    if (byScore !== 0) return byScore;
    // Tie-break, mirroring the competition's own: the smaller text wins.
    return a.word.length - b.word.length;
  });
  for (const c of ranked) {
    console.log(`${c.word.padEnd(16)} score=${score(c)}  ${c.note}`);
  }

  const winner = ranked[0];
  const outPath = "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, winner.word, "utf8");
  console.log(`\nWinner: ${winner.word} -> ${outPath}`);
}

main();
