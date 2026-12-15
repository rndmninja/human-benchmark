import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import ReactionTimeTest from "../tests/reaction/ReactionTimeTest";

function renderGame() {
  const onFinish = vi.fn();

  const view = render(
    <ReactionTimeTest
      onFinish={onFinish}
      onExit={vi.fn()}
      onProgress={vi.fn()}
    />,
  );

  return { ...view, onFinish };
}

describe("ReactionTimeTest", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("waits for the signal and reports the measured reaction time", () => {
    vi.useFakeTimers();
    vi.spyOn(Math, "random").mockReturnValue(0);

    const clock = vi
      .spyOn(performance, "now")
      .mockReturnValue(1000);

    const { onFinish } = renderGame();

    expect(
      screen.getByText("Wait for the green signal..."),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: "WAIT" }),
    ).toBeEnabled();

    expect(onFinish).not.toHaveBeenCalled();

    act(() => vi.advanceTimersByTime(2000));

    expect(
      screen.getByText("Click the green area now!"),
    ).toBeInTheDocument();

    clock.mockReturnValue(1195);

    fireEvent.click(
      screen.getByRole("button", { name: "CLICK!" }),
    );

    expect(onFinish).toHaveBeenCalledExactlyOnceWith(195);
  });

  it("handles early clicks and allows the player to retry", () => {
    vi.useFakeTimers();
    vi.spyOn(Math, "random").mockReturnValue(0);

    const clock = vi
      .spyOn(performance, "now")
      .mockReturnValue(1000);

    const { onFinish } = renderGame();

    fireEvent.click(
      screen.getByRole("button", { name: "WAIT" }),
    );

    expect(
      screen.getByText(
        "Too early! Wait for the green signal and try again.",
      ),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: "TOO EARLY!" }),
    ).toBeDisabled();

    expect(onFinish).not.toHaveBeenCalled();

    act(() => vi.advanceTimersByTime(5000));

    expect(
      screen.queryByRole("button", { name: "CLICK!" }),
    ).not.toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: "Try Again" }),
    );

    expect(
      screen.getByRole("button", { name: "WAIT" }),
    ).toBeEnabled();

    act(() => vi.advanceTimersByTime(2000));

    clock.mockReturnValue(1200);

    fireEvent.click(
      screen.getByRole("button", { name: "CLICK!" }),
    );

    expect(onFinish).toHaveBeenCalledExactlyOnceWith(200);
  });

  it("cancels the timer on unmount", () => {
    vi.useFakeTimers();

    const { unmount } = renderGame();

    unmount();

    expect(vi.getTimerCount()).toBe(0);
  });
});
