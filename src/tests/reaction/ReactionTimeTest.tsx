import { useState, useEffect } from "react";

type GameState = "idle" | "waiting" | "ready";

export default function ReactionTimeTest() {
  const [gameState, setGameState] = useState<GameState>("idle");

  useEffect(() => {
    if (gameState !== "waiting") return;

    // Random delay between 2 and 5 seconds
    const delay = Math.random() * 3000 + 2000;

    const timer = setTimeout(() => {
      setGameState("ready");
    }, delay);

    return () => clearTimeout(timer);
  }, [gameState]);

  function startTest() {
    setGameState("waiting");
  }

  function resetTest() {
    setGameState("idle");
  }

  return (
    <section>
      <h2>Reaction Time Test</h2>

      <p aria-live="polite">
        {gameState === "idle" && "Press Start to begin the test."}

        {gameState === "waiting" && "Wait for the green signal..."}

        {gameState === "ready" && "CLICK NOW!"}
      </p>

      <div
        style={{
          backgroundColor: gameState === "ready" ? "green" : "darkred",
          padding: "40px",
          color: "white",
          borderRadius: "8px",
        }}
      >
        {gameState === "ready" ? "CLICK!" : "WAIT"}
      </div>

      <button onClick={startTest} disabled={gameState !== "idle"}>
        Start
      </button>

      <button onClick={resetTest}>Reset</button>
    </section>
  );
}
