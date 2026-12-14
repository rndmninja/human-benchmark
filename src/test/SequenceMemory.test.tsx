import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import SequenceMemory from "../tests/SequenceMemory";

describe("SequenceMemory", () => {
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
});
