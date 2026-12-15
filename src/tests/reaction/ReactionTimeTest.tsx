import { useState, useEffect, useRef } from "react";
import type { TestProps } from "../../types";

type GameState = "waiting" | "ready" | "tooEarly";

export default function ReactionTimeTest({ onFinish }: TestProps) {
  const [gameState, setGameState] =
    useState<GameState>("waiting");

  const signalTime = useRef<number | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(
    null
  );

  useEffect(() => {
    if (gameState !== "waiting") {
      return;
    }

    // Random delay between 2 and 5 seconds
    const delay = Math.random() * 3000 + 2000;

    timerRef.current = setTimeout(() => {
      signalTime.current = performance.now();
      setGameState("ready");
    }, delay);

    return () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [gameState]);

  function handleReaction() {
    if (gameState === "waiting") {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }

      signalTime.current = null;
      setGameState("tooEarly");
      return;
    }

    if (
      gameState !== "ready" ||
      signalTime.current === null
    ) {
      return;
    }

    const time = performance.now() - signalTime.current;

    onFinish(Math.round(time));
  }

  function restartTest() {
    signalTime.current = null;
    setGameState("waiting");
  }

  return (
    <section>
      <h2>Reaction Time Test</h2>

      <p aria-live="polite">
        {gameState === "waiting" &&
          "Wait for the green signal..."}

        {gameState === "ready" &&
          "Click the green area now!"}

        {gameState === "tooEarly" &&
          "Too early! Wait for the green signal and try again."}
      </p>

      <button
        type="button"
        onClick={handleReaction}
        disabled={gameState === "tooEarly"}
        style={{
          backgroundColor:
            gameState === "ready" ? "green" : "darkred",
          padding: "40px",
          color: "white",
          borderRadius: "16px",
        }}
      >
        {gameState === "waiting" && "WAIT"}
        {gameState === "ready" && "CLICK!"}
        {gameState === "tooEarly" && "TOO EARLY!"}
      </button>

      {gameState === "tooEarly" && (
        <button
          type="button"
          onClick={restartTest}
        >
          Try Again
        </button>
      )}
    </section>
  );
}
