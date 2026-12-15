import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import SequenceMemory from "../tests/memory/SequenceMemory";
import { getBest, saveScore } from "../storage/scores";

function renderGame() {
  const onFinish = vi.fn();
  const onProgress = vi.fn((score: number) => saveScore("memory", score).memory);
  render(<SequenceMemory onFinish={onFinish} onProgress={onProgress} onExit={vi.fn()} />);
  return { onFinish, onProgress };
}

function completeSequence() {
  const tiles = Array.from({ length: 9 }, (_, i) =>
    screen.getByRole("button", { name: `Tile ${i + 1}` }),
  );
  tiles.forEach((tile) => fireEvent.click(tile));
}

describe("SequenceMemory", () => {
  beforeEach(() => localStorage.clear());

  it("starts the sequence and accepts tile 1", () => {
    renderGame();
    expect(screen.getByText("Memorize the numbers, then click 1 to begin.")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Tile 1" }));
    expect(screen.getByText("Now click 2.")).toBeInTheDocument();
  });

  it("reports zero when the first tile is incorrect", () => {
    const { onFinish } = renderGame();
    fireEvent.click(screen.getByRole("button", { name: "Tile 2" }));
    expect(onFinish).toHaveBeenCalledExactlyOnceWith(0);
  });

  it("tracks consecutive completions and reports the streak on a mistake", () => {
    const { onFinish, onProgress } = renderGame();
    completeSequence();
    expect(screen.getByText("Current completion streak: 1")).toBeInTheDocument();
    expect(screen.getByText("Best completion streak: 1")).toBeInTheDocument();
    expect(onProgress).toHaveBeenCalledWith(1);
    fireEvent.click(screen.getByRole("button", { name: "Next sequence" }));
    completeSequence();
    expect(getBest("memory")).toBe(2);
    fireEvent.click(screen.getByRole("button", { name: "Next sequence" }));
    fireEvent.click(screen.getByRole("button", { name: "Tile 2" }));
    expect(onFinish).toHaveBeenCalledExactlyOnceWith(2);
  });

  it("can finish after a successful sequence", () => {
    const { onFinish } = renderGame();
    completeSequence();
    fireEvent.click(screen.getByRole("button", { name: "Finish test" }));
    expect(onFinish).toHaveBeenCalledExactlyOnceWith(1);
  });
});
