import { TEST_CONFIG } from "../types";
import type { TestId, BestScores } from "../types";

export const STORAGE_KEY = "human-benchmark-scores";

function isValidScore(score: unknown): score is number {
  return (
    typeof score === "number" &&
    Number.isFinite(score) &&
    score >= 0
  );
}

export function getBestScores(): BestScores {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (stored === null) {
      return {};
    }

    const parsed: unknown = JSON.parse(stored);

    if (typeof parsed !== "object" || parsed === null) {
      return {};
    }

    const data = parsed as Record<string, unknown>;
    const scores: BestScores = {};

    for (const testId of Object.keys(TEST_CONFIG) as TestId[]) {
      const score = data[testId];

      if (isValidScore(score)) {
        scores[testId] = score;
      }
    }

    return scores;
  } catch {
    return {};
  }
}

export function getBest(testId: TestId): number | undefined {
  return getBestScores()[testId];
}

export function saveScore(
  testId: TestId,
  score: number
): BestScores {
  const scores = getBestScores();

  if (!isValidScore(score)) {
    return scores;
  }

  const previousBest = scores[testId];
  const direction = TEST_CONFIG[testId].direction;

  const isNewBest =
    previousBest === undefined ||
    (direction === "lower"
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
