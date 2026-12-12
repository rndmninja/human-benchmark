import { useState, useEffect } from "react";
import ReactionTimeTest from "./tests/reaction/ReactionTimeTest";
import { TEST_CONFIG } from "./types";
import type { TestId } from "./types";
import { getBestScores } from "./storage/scores";
import "./App.css";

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

        {page === TEST_CONFIG.reaction.path && (
          <section className="test-page">
            <ReactionTimeTest />
          </section>
        )}

        {page === TEST_CONFIG.memory.path && (
          <section className="test-page">
            <h1>Sequence Memory</h1>
            <p>This test is not available yet.</p>

            <button onClick={() => navigate("/")}>Back to home</button>
          </section>
        )}

        {!["/", TEST_CONFIG.reaction.path, TEST_CONFIG.memory.path].includes(
          page,
        ) && (
          <section className="test-page">
            <h1>Page not found</h1>

            <button onClick={() => navigate("/")}>Back to home</button>
          </section>
        )}
      </main>
    </>
  );
}
