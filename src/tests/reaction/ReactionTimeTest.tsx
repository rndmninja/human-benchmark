import { useState, useEffect, useRef } from "react";
import type { TestProps } from "../../types";

type GameState = "waiting" | "ready";

export default function ReactionTimeTest({ onFinish }: TestProps) {
  const [gameState, setGameState] = useState<GameState>("waiting");
  const signalTime = useRef<number | null>(null);

  useEffect(() => {
    // Random delay between 2 and 5 seconds
    const delay = Math.random() * 3000 + 2000;

    const timer = setTimeout(() => {
      signalTime.current = performance.now();
      setGameState("ready");
    }, delay);

    return () => clearTimeout(timer);
  }, []);

  function handleReaction() {
    if (gameState !== "ready" || signalTime.current === null) {
      return;
    }

    const time = performance.now() - signalTime.current;
    onFinish(Math.round(time));
  }

  return (
    <section>
      <h2>Reaction Time Test</h2>

      <p aria-live="polite">
        {gameState === "waiting"
          ? "Wait for the green signal..."
          : "Click the green area now!"}
      </p>

      <button
        type="button"
        onClick={handleReaction}
        disabled={gameState !== "ready"}
        style={{
          backgroundColor: gameState === "ready" ? "green" : "darkred",
          padding: "40px",
          color: "white",
          borderRadius: "8px",
        }}
      >
        {gameState === "ready" ? "CLICK!" : "WAIT"}
      </button>
    </section>
  );
}
