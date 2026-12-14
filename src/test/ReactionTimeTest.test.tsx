import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import ReactionTimeTest from "../tests/reaction/ReactionTimeTest";

describe("ReactionTimeTest", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("changes from idle to ready after starting", () => {
    vi.useFakeTimers();
    vi.spyOn(Math, "random").mockReturnValue(0);

    render(<ReactionTimeTest />);

    expect(
      screen.getByText("Press Start to begin the test."),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Start" }));
    expect(
      screen.getByText("Wait for the green signal..."),
    ).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(2000);
    });

    expect(
      screen.getByText("Click the green area now!"),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "CLICK!" }),
    ).toBeEnabled();
  });

  it("resets the test", () => {
    vi.useFakeTimers();
    render(<ReactionTimeTest />);

    fireEvent.click(screen.getByRole("button", { name: "Start" }));
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));

    expect(
      screen.getByText("Press Start to begin the test."),
    ).toBeInTheDocument();
  });
});
