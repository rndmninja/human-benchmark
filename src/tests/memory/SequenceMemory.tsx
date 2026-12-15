import { useState } from "react";
import { getBest } from "../../storage/scores";
import type { TestProps } from "../../types";

const GRID_SIZE = 3;
const TILE_COUNT = GRID_SIZE * GRID_SIZE;

type GameStatus = "preview" | "playing" | "won";

function createShuffledTiles(): number[] {
  const numbers = Array.from({ length: TILE_COUNT }, (_, index) => index + 1);

  for (let index = numbers.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [numbers[index], numbers[randomIndex]] = [
      numbers[randomIndex],
      numbers[index],
    ];
  }

  return numbers;
}

export default function SequenceMemory({ onFinish, onProgress }: TestProps) {
  const [tiles, setTiles] = useState<number[]>(createShuffledTiles);
  const [status, setStatus] = useState<GameStatus>("preview");
  const [nextNumber, setNextNumber] = useState(1);
  const [clickedTiles, setClickedTiles] = useState<Set<number>>(
    () => new Set(),
  );
  const [completionStreak, setCompletionStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(
    () => getBest("memory") ?? 0,
  );

  const showNumbers = status === "preview";

  function handleTileClick(index: number) {
    if (status !== "preview" && status !== "playing") {
      return;
    }

    if (tiles[index] !== nextNumber) {
      onFinish(completionStreak);
      return;
    }

    setClickedTiles((previous) => new Set(previous).add(index));

    if (nextNumber === TILE_COUNT) {
      const newStreak = completionStreak + 1;
      const best = onProgress(newStreak);
      setCompletionStreak(newStreak);
      setBestStreak(best ?? bestStreak);
      setStatus("won");
      return;
    }

    setNextNumber(nextNumber + 1);
    setStatus("playing");
  }

  function startAgain() {
    setTiles(createShuffledTiles());
    setStatus("preview");
    setNextNumber(1);
    setClickedTiles(new Set());
  }

  let statusMessage = "Memorize the numbers, then click 1 to begin.";
  if (status === "playing") {
    statusMessage = `Now click ${nextNumber}.`;
  } else if (status === "won") {
    statusMessage = "You completed the sequence.";
  }

  return (
    <section className="sequence-memory">
      <p className="sequence-memory_status" aria-live="polite">
        {statusMessage}
      </p>
      <div className="sequence-memory_scores">
        <p>Current completion streak: {completionStreak}</p>
        <p>Best completion streak: {bestStreak}</p>
      </div>
      <div
        className="sequence-memory_grid"
        role="group"
        aria-label="Sequence memory tiles"
      >
        {tiles.map((number, index) => {
          const isCorrect = clickedTiles.has(index);
          const classNames = [
            "sequence-memory_tile",
            isCorrect && "sequence-memory_tile--correct",
          ]
            .filter(Boolean)
            .join(" ");

          return (
            <button
              key={number}
              type="button"
              className={classNames}
              aria-label={
                showNumbers
                  ? `Tile ${number}`
                  : isCorrect
                    ? "Correct tile"
                    : `Tile ${index + 1}`
              }
              disabled={
                status === "won" || isCorrect
              }
              onClick={() => handleTileClick(index)}
            >
              {showNumbers ? number : isCorrect ? "✓" : ""}
            </button>
          );
        })}
      </div>
      {status === "won" && (
        <div className="sequence-memory_scores">
          <button type="button" onClick={startAgain}>
            Next sequence
          </button>
          <button type="button" onClick={() => onFinish(completionStreak)}>
            Finish test
          </button>
        </div>
      )}
    </section>
  );
}
