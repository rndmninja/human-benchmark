import type { TestId, BestScores } from "../types";

export const STORAGE_KEY = "human-benchmark-scores";

// Tarkistaa jos Score on kelvollinen (positiivinen numero)
function isValidScore(score: unknown): score is number {
  return (
    typeof score === "number" &&
    Number.isFinite(score) &&
    score >= 0
  );
}

// Hakee parhaat pisteet localStoragesta ja palauttaa ne BestScores-objektina
export function getBestScores(): BestScores {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (stored === null) {
      return {};
    }

    const parsed = JSON.parse(stored);

    if (typeof parsed !== "object" || parsed === null) {
      return {};
    }

    const scores: BestScores = {};

    if (isValidScore(parsed.reaction)) {
      scores.reaction = parsed.reaction;
    }

    if (isValidScore(parsed.memory)) {
      scores.memory = parsed.memory;
    }

    return scores;
  } catch {
    return {};
  }
}

export function getBest(testId: TestId): number | undefined {
  return getBestScores()[testId];
}

// Tallentaa uuden parhaan pistemäärän localStorageen, jos se on parempi kuin aiempi paras
export function saveScore(
  testId: TestId,
  score: number
): BestScores {
  const scores = getBestScores();

  if (!isValidScore(score)) {
    return scores;
  }

  const previousBest = scores[testId];

  const isNewBest =
    previousBest === undefined ||
    (testId === "reaction"
      ? score < previousBest
      : score > previousBest);

  if (isNewBest) {
    scores[testId] = score;

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(scores)
    );
  }

  return scores;
}
