export const TEST_CONFIG = {
  reaction: {
    name: "Reaction Time",
    unit: "ms",
    direction: "lower",
  },
  memory: {
    name: "Sequence Memory",
    unit: "pts",
    direction: "higher",
  },
  
  // lisää muita testejä tarvittaessa tähän.
  // esimerkki:
  // attention: {
  //   name: "Attention Test",
  //   unit: "pts",
  //   direction: "higher",
  // },
} as const;

export type TestId = keyof typeof TEST_CONFIG;

export type TestProps = {
  onFinish: (score: number) => void;
  onExit: () => void;
};

export type BestScores = Partial<Record<TestId, number>>;
