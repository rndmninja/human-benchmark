export type TestId = "reaction" | "memory";
{/* mmäärittelee testien tunnisteet */}

export type TestProps = {
  onFinish: (score: number) => void;
  onExit: () => void;
};
{/* onFinish vvälittää tuloksen ja onExit-funktio palauttaa käyttäjän päävalikkoon */}
export type BestScores = Partial<Record<TestId, number>>;
{/* mmäärittelee parhaat tulokset testien perusteella */}