import { useState, useEffect } from "react";
import ReactionTimeTest from "./tests/reaction/ReactionTimeTest";
import SequenceMemory from "./tests/memory/SequenceMemory";
import { TEST_CONFIG } from "./types";
import type { TestId, TestProps } from "./types";
import type { ComponentType } from "react";
import GameSession from "./components/GameSession";
import { getBestScores } from "./storage/scores";
import "./App.css";

const GAME_COMPONENTS: Record<
  TestId,
  { component: ComponentType<TestProps>; instructions: readonly string[] }
> = {
  reaction: {
    component: ReactionTimeTest,
    instructions: [
      "Wait until the screen turns green.",
      "Click the green area as quickly as possible.",
      "Your reaction time is measured in milliseconds.",
    ],
  },
  memory: {
    component: SequenceMemory,
    instructions: [
      "Memorize the positions of the numbered tiles.",
      "Click 1 to begin. The remaining numbers will disappear.",
      "Select all nine tiles in ascending order from memory.",
      "Complete consecutive sequences to increase your streak. A wrong tile ends the test.",
    ],
  },
};

type MainMenuProps = {
  navigate: (path: string) => void;
};

function MainMenu({ navigate }: MainMenuProps) {
  const [bestScores] = useState(getBestScores);

  return (
    <>
      <section className="intro">
        <h1>Human Benchmark</h1>
        <p>Test your reaction time and memory.</p>
      </section>

      <section className="test-grid">
        {(Object.keys(TEST_CONFIG) as TestId[]).map((testId) => {
          const test = TEST_CONFIG[testId];
          const bestScore = bestScores[testId];

          return (
            <article className="test-card" key={testId}>
              <h2>{test.name}</h2>

              <p>{test.description}</p>

              {bestScore !== undefined && (
                <div className="personal-best">
                  <span className="personal-best-label">Personal Best</span>

                  <div className="personal-best-value">
                    {bestScore}
                    <span className="personal-best-unit">{test.unit}</span>
                  </div>
                </div>
              )}

              <button onClick={() => navigate(test.path)}>
                {test.buttonLabel}
              </button>
            </article>
          );
        })}
      </section>
    </>
  );
}

export default function App() {
  const [page, setPage] = useState(window.location.pathname);

  useEffect(() => {
    function handlePopState() {
      setPage(window.location.pathname);
    }

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  function navigate(path: string) {
    if (window.location.pathname !== path) {
      window.history.pushState(null, "", path);
    }

    setPage(path);
  }

  const activeTestId = (Object.keys(TEST_CONFIG) as TestId[]).find(
    (testId) => TEST_CONFIG[testId].path === page,
  );

  return (
    <>
      <header className="header">
        <nav className="navbar">
          <button className="brand" onClick={() => navigate("/")}>
            Human Benchmark
          </button>

          {page !== "/" && <button onClick={() => navigate("/")}>Home</button>}
        </nav>
      </header>

      <main className="container">
        {page === "/" && <MainMenu navigate={navigate} />}

        {activeTestId !== undefined && (
          <GameSession
            key={activeTestId}
            testId={activeTestId}
            instructions={GAME_COMPONENTS[activeTestId].instructions}
            GameComponent={GAME_COMPONENTS[activeTestId].component}
            onExit={() => navigate("/")}
          />
        )}

        {page !== "/" && activeTestId === undefined && (
          <section className="test-page">
            <h1>Page not found</h1>

            <button onClick={() => navigate("/")}>Back to home</button>
          </section>
        )}
      </main>
    </>
  );
}
