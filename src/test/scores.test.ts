import { beforeEach, describe, expect, it } from "vitest";
import {
  getBest,
  getBestScores,
  saveScore,
  STORAGE_KEY,
} from "../storage/scores";

describe("score storage", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("starts with no scores", () => {
    expect(getBestScores()).toEqual({});
  });

  it("keeps the lowest reaction time", () => {
    saveScore("reaction", 300);
    saveScore("reaction", 250);
    saveScore("reaction", 280);

    expect(getBest("reaction")).toBe(250);
  });

  it("keeps the highest sequence memory score", () => {
    saveScore("memory", 4);
    saveScore("memory", 7);
    saveScore("memory", 6);

    expect(getBest("memory")).toBe(7);
  });

  it("ignores invalid and malformed stored scores", () => {
    expect(saveScore("reaction", -1)).toEqual({});

    localStorage.setItem(STORAGE_KEY, "{bad json");
    expect(getBestScores()).toEqual({});
  });
});
