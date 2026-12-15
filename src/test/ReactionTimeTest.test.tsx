import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import ReactionTimeTest from "../tests/reaction/ReactionTimeTest";

function renderGame() {
  const onFinish = vi.fn();
  const view = render(
    <ReactionTimeTest onFinish={onFinish} onExit={vi.fn()} onProgress={vi.fn()} />,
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
    const clock = vi.spyOn(performance, "now").mockReturnValue(1000);
    const { onFinish } = renderGame();

    expect(screen.getByText("Wait for the green signal...")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "WAIT" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "WAIT" }));
    expect(onFinish).not.toHaveBeenCalled();

    act(() => vi.advanceTimersByTime(2000));
    expect(screen.getByText("Click the green area now!")).toBeInTheDocument();
    clock.mockReturnValue(1195);
    fireEvent.click(screen.getByRole("button", { name: "CLICK!" }));
    expect(onFinish).toHaveBeenCalledExactlyOnceWith(195);
  });

  it("cancels the timer on unmount", () => {
    vi.useFakeTimers();
    const { unmount } = renderGame();
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });
});
