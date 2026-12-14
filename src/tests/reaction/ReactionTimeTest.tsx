import { useState, useEffect, useRef } from "react";
import { getBest, saveScore } from "../../storage/scores";

type GameState = "idle" | "waiting" | "ready" | "result" | "tooEarly";

export default function ReactionTimeTest() {
  const [gameState, setGameState] = useState<GameState>("idle");

  const [reactionTime, setReactionTime] = useState<number | null>(null);

  const [bestTime, setBestTime] = useState<number | undefined>(() =>
    getBest("reaction"),
  );

  const signalTime = useRef<number | null>(null);

  useEffect(() => {
    if (gameState !== "waiting") return;

    // Random delay between 2 and 5 seconds
    const delay = Math.random() * 3000 + 2000;

    const timer = setTimeout(() => {
      signalTime.current = performance.now();
      setGameState("ready");
    }, delay);

    return () => clearTimeout(timer);
  }, [gameState]);

  function startTest() {
    setReactionTime(null);
    signalTime.current = null;
    setGameState("waiting");
  }

  function handleReaction() {
    if (gameState === "waiting") {
      setGameState("tooEarly");
      return;
    }

    if (gameState !== "ready" || signalTime.current === null) {
      return;
    }

    const time = performance.now() - signalTime.current;
    const result = Math.round(time);

    setReactionTime(result);
    setGameState("result");

    // Save the score and update the personal best
    try {
      const updatedScores = saveScore("reaction", result);
      setBestTime(updatedScores.reaction);
    } catch (error) {
      console.error("Could not save reaction time:", error);
    }
  }

  function resetTest() {
    setGameState("idle");
    setReactionTime(null);
    signalTime.current = null;
  }

  return (
    <section>
      <h2>Reaction Time Test</h2>

      <p aria-live="polite">
        {gameState === "idle" && "Press Start to begin the test."}
        {gameState === "waiting" && "Wait for the green signal..."}
        {gameState === "ready" && "Click the green area now!"}
        {gameState === "result" && `Your reaction time: ${reactionTime} ms`}
        {gameState === "tooEarly" &&
          "Too early! Wait for the green signal and try again."}
      </p>

      <button
        type="button"
        onClick={handleReaction}
        disabled={gameState !== "waiting" && gameState !== "ready"}
        style={{
          backgroundColor: gameState === "ready" ? "green" : "darkred",
          padding: "40px",
          color: "white",
          borderRadius: "8px",
        }}
      >
        {gameState === "idle" && "Press Start"}
        {gameState === "waiting" && "WAIT"}
        {gameState === "ready" && "CLICK!"}
        {gameState === "result" && "Finished"}
        {gameState === "tooEarly" && "TOO EARLY!"}
      </button>

      {bestTime !== undefined && <p>Personal best: {bestTime} ms</p>}

      <div>
        <button
          type="button"
          onClick={startTest}
          disabled={gameState === "waiting" || gameState === "ready"}
        >
          {gameState === "result" || gameState === "tooEarly"
            ? "Try Again"
            : "Start"}
        </button>

        <button type="button" onClick={resetTest}>
          Reset
        </button>
      </div>
    </section>
  );
}
