export const TEST_CONFIG = {
  reaction: {
    name: "Reaction Time",
    description: "Measure how quickly you respond to a visual signal.",
    path: "/reaction-time",
    buttonLabel: "Start test",
    unit: "ms",
    direction: "lower",
  },
  memory: {
    name: "Sequence Memory",
    description: "Remember and repeat a sequence.",
    path: "/sequence-memory",
    buttonLabel: "Open test",
    unit: "sequences in a row",
    direction: "higher",
  },
  // lisää muita testejä tähän tarvittaessa
  // esimerkki:
  // attention: {
  //   name: "Attention Test",
  //   description: "Test your attention span.",
  //   path: "/attention",
  //   buttonLabel: "Start test",
  //   unit: "pts",
  //   direction: "higher",
  // },
} as const;

export type TestId = keyof typeof TEST_CONFIG;

export type TestProps = {
  onFinish: (score: number) => void;
  onProgress: (score: number) => number | undefined;
  onExit: () => void;
};

export type BestScores = Partial<Record<TestId, number>>;
