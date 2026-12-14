import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import App from "../App";

describe("App", () => {
  beforeEach(() => {
    localStorage.clear();
    window.history.replaceState(null, "", "/");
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
      screen.getByRole("heading", { name: "Reaction Time Test" }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Home" }));

    expect(window.location.pathname).toBe("/");
  });

  it("shows a page-not-found view for unknown routes", () => {
    window.history.replaceState(null, "", "/unknown");
    render(<App />);

    expect(
      screen.getByRole("heading", { name: "Page not found" }),
    ).toBeInTheDocument();
  });
});
