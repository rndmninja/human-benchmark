import { useState, useRef } from "react";
import type { ComponentType } from "react";
import { TEST_CONFIG } from "../types";
import type { TestId, TestProps } from "../types";
import { saveScore, getBest } from "../storage/scores";
import InstructionsScreen from "./instructionsScreen";
import ResultScreen from "./ResultScreen";

type GameSessionProps = {
  testId: TestId;
  instructions: readonly string[];
  GameComponent: ComponentType<TestProps>;
  onExit: () => void;
};

type SessionState =
  | { phase: "instructions" }
  | { phase: "playing"; initialBest: number | undefined }
  | {
      phase: "result";
      score: number;
      bestScore: number | undefined;
      isNewBest: boolean;
      storageError: boolean;
    };

export default function GameSession({
  testId,
  instructions,
  GameComponent,
  onExit,
}: GameSessionProps) {
  const [session, setSession] = useState<SessionState>({
    phase: "instructions",
  });

  const finished = useRef(false);

  function startGame() {
    finished.current = false;

    setSession({
      phase: "playing",
      initialBest: getBest(testId),
    });
  }

  function finishGame(score: number) {
    if (
      session.phase !== "playing" ||
      finished.current ||
      !Number.isFinite(score) ||
      score < 0
    ) {
      return;
    }

    finished.current = true;

    const previousBest = session.initialBest;
    const direction = TEST_CONFIG[testId].direction;

    const improved =
      previousBest === undefined ||
      (direction === "lower"
        ? score < previousBest
        : score > previousBest);

    let bestScore = getBest(testId);
    let isNewBest = false;
    let storageError = false;

    try {
      const updatedScores = saveScore(testId, score);

      bestScore = updatedScores[testId];
      isNewBest = improved && bestScore === score;
    } catch (error) {
      console.error("Failed to save score:", error);
      storageError = true;
    }

    setSession({
      phase: "result",
      score,
      bestScore,
      isNewBest,
      storageError,
    });
  }

  function saveProgress(score: number): number | undefined {
    if (session.phase !== "playing" || finished.current) {
      return getBest(testId);
    }

    try {
      return saveScore(testId, score)[testId];
    } catch (error) {
      console.error("Failed to save progress:", error);
      return getBest(testId);
    }
  }

  if (session.phase === "instructions") {
    return (
      <InstructionsScreen
        title={TEST_CONFIG[testId].name}
        instructions={instructions}
        onStart={startGame}
        onExit={onExit}
      />
    );
  }

  if (session.phase === "result") {
    return (
      <>
        {session.storageError && (
          <p role="alert">
            Your score could not be saved.
          </p>
        )}

        <ResultScreen
          testId={testId}
          score={session.score}
          bestScore={session.bestScore}
          isNewBest={session.isNewBest}
          onRestart={startGame}
          onExit={onExit}
        />
      </>
    );
  }

  return (
    <section className="test-page game-session-playing">
      <GameComponent
        onFinish={finishGame}
        onProgress={saveProgress}
        onExit={onExit}
      />
    </section>
  );
}
