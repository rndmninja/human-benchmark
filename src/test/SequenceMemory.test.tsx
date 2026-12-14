import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import SequenceMemory from "../tests/memory/SequenceMemory";
import { getBest } from "../storage/scores";

describe("SequenceMemory", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("starts the sequence and accepts tile 1", () => {
    render(<SequenceMemory />);

    expect(
      screen.getByText("Memorize the numbers, then click 1 to begin."),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Tile 1" }));

    expect(screen.getByText("Now click 2.")).toBeInTheDocument();
  });

  it("shows an incorrect result for the wrong tile", () => {
    render(<SequenceMemory />);

    const wrongTile = screen
      .getAllByRole("button", { name: /^Tile \d$/ })
      .find((button) => button.getAttribute("aria-label") !== "Tile 1");

    if (!wrongTile) {
      throw new Error("Could not find a wrong tile");
    }

    fireEvent.click(wrongTile);

    expect(
      screen.getByText("Incorrect tile. Try the sequence again."),
    ).toBeInTheDocument();
  });

  it("can restart the game", () => {
    render(<SequenceMemory />);

    const wrongTile = screen
      .getAllByRole("button", { name: /^Tile \d$/ })
      .find((button) => button.getAttribute("aria-label") !== "Tile 1");

    if (!wrongTile) {
      throw new Error("Could not find a wrong tile");
    }

    fireEvent.click(wrongTile);
    fireEvent.click(screen.getByRole("button", { name: "Play again" }));

    expect(
      screen.getByText("Memorize the numbers, then click 1 to begin."),
    ).toBeInTheDocument();
  });

  it("tracks consecutive completions and resets the current streak on a mistake", () => {
    render(<SequenceMemory />);

    const sequenceTiles = Array.from({ length: 9 }, (_, index) =>
      screen.getByRole("button", { name: `Tile ${index + 1}` }),
    );

    for (const tile of sequenceTiles) {
      fireEvent.click(tile);
    }

    expect(screen.getByText("Current completion streak: 1")).toBeInTheDocument();
    expect(screen.getByText("Best completion streak: 1")).toBeInTheDocument();
    expect(getBest("memory")).toBe(1);

    fireEvent.click(screen.getByRole("button", { name: "Play again" }));
    fireEvent.click(screen.getByRole("button", { name: "Tile 2" }));

    expect(screen.getByText("Current completion streak: 0")).toBeInTheDocument();
    expect(screen.getByText("Best completion streak: 1")).toBeInTheDocument();
  });
});
