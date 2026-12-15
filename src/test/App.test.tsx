import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "../App";
import { getBest, saveScore } from "../storage/scores";

describe("App", () => {
  beforeEach(() => {
    localStorage.clear();
    window.history.replaceState(null, "", "/");
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("shows the main menu", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", { name: "Human Benchmark" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Reaction Time" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Sequence Memory" }),
    ).toBeInTheDocument();
  });

  it("navigates to a test and back home", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "Start test" }));

    expect(window.location.pathname).toBe("/reaction-time");
    expect(
      screen.getByRole("heading", { name: "Reaction Time", level: 1 }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Home" }));

    expect(window.location.pathname).toBe("/");
  });

  it("saves a reaction record and updates the home card", () => {
    vi.useFakeTimers();
    vi.spyOn(Math, "random").mockReturnValue(0);
    const clock = vi.spyOn(performance, "now").mockReturnValue(1000);
    saveScore("reaction", 220);
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Start test" }));
    fireEvent.click(screen.getByRole("button", { name: "Start test" }));
    act(() => vi.advanceTimersByTime(2000));
    clock.mockReturnValue(1195);
    fireEvent.click(screen.getByRole("button", { name: "CLICK!" }));
    expect(screen.getByText("New personal best!")).toBeInTheDocument();
    expect(getBest("reaction")).toBe(195);

    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    clock.mockReturnValue(2000);
    act(() => vi.advanceTimersByTime(2000));
    clock.mockReturnValue(2300);
    fireEvent.click(screen.getByRole("button", { name: "CLICK!" }));
    expect(screen.queryByText("New personal best!")).not.toBeInTheDocument();
    expect(getBest("reaction")).toBe(195);
    fireEvent.click(screen.getByRole("button", { name: "Back to home" }));
    expect(screen.getByText("195", { exact: true })).toBeInTheDocument();
  });

  it("saves memory progress and reports the final streak", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Open test" }));
    fireEvent.click(screen.getByRole("button", { name: "Start test" }));
    const tiles = Array.from({ length: 9 }, (_, i) =>
      screen.getByRole("button", { name: `Tile ${i + 1}` }),
    );
    tiles.forEach((tile) => fireEvent.click(tile));
    expect(getBest("memory")).toBe(1);
    fireEvent.click(screen.getByRole("button", { name: "Next sequence" }));
    fireEvent.click(screen.getByRole("button", { name: "Tile 2" }));
    expect(screen.getByText("New personal best!")).toBeInTheDocument();
    expect(getBest("memory")).toBe(1);
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(screen.getByText("Current completion streak: 0")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Tile 2" }));
    expect(screen.queryByText("New personal best!")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Back to home" }));
    expect(screen.getByText("1", { exact: true })).toBeInTheDocument();
  });

  it("keeps completed memory progress when returning home without finishing", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Open test" }));
    fireEvent.click(screen.getByRole("button", { name: "Start test" }));
    const tiles = Array.from({ length: 9 }, (_, i) =>
      screen.getByRole("button", { name: `Tile ${i + 1}` }),
    );
    tiles.forEach((tile) => fireEvent.click(tile));
    fireEvent.click(screen.getByRole("button", { name: "Home" }));
    expect(getBest("memory")).toBe(1);
    expect(screen.getByText("1", { exact: true })).toBeInTheDocument();
  });

  it("shows a page-not-found view for unknown routes", () => {
    window.history.replaceState(null, "", "/unknown");
    render(<App />);

    expect(
      screen.getByRole("heading", { name: "Page not found" }),
    ).toBeInTheDocument();
  });
});
