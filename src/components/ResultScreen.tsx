import { TEST_CONFIG } from "../types";
import type { TestId } from "../types";
import "./ResultScreen.css";

type ResultScreenProps = {
  testId: TestId;
  score: number;
  bestScore: number | undefined;
  isNewBest: boolean;
  onRestart: () => void;
  onExit: () => void;
};

export default function ResultScreen({
  testId,
  score,
  bestScore,
  isNewBest,
  onRestart,
  onExit,
}: ResultScreenProps) {
  const test = TEST_CONFIG[testId];

  return (
    <section
      className="result-screen"
      aria-label={`${test.name} result`}
    >
      <div className="result-content">
        <h1>{test.name}</h1>

        <p className="result-label">Your result</p>

        <div className="result-score">
          {score}
          <span>{test.unit}</span>
        </div>

        {isNewBest && (
          <p className="new-record" role="status">
            New personal best!
          </p>
        )}

        <div className="result-personal-best">
          <p>Personal Best</p>

          <div className="result-best-score">
            {bestScore !== undefined
              ? `${bestScore} ${test.unit}`
              : "—"}
          </div>
        </div>
      </div>

      <div className="result-actions">
        <button
          type="button"
          className="result-restart"
          onClick={onRestart}
        >
          Try again
        </button>

        <button
          type="button"
          className="result-exit"
          onClick={onExit}
        >
          Back to home
        </button>
      </div>
    </section>
  );
}
