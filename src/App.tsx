import { useState, useEffect } from "react";
import ReactionTimeTest from "./tests/reaction/ReactionTimeTest";
import "./App.css";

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
          <button
            className="brand"
            onClick={() => navigate("/")}
          >
            Human Benchmark
          </button>

          {page !== "/" && (
            <button onClick={() => navigate("/")}>
              Home
            </button>
          )}
        </nav>
      </header>

      <main className="container">
        {page === "/" && (
          <>
            <section className="intro">
              <h1>Human Benchmark</h1>
              <p>Test your reaction time and memory.</p>
            </section>

            <section className="test-grid">
              <article className="test-card">
                <h2>Reaction Time</h2>

                <p>
                  Measure how quickly you respond
                  to a visual signal.
                </p>

                <button
                  onClick={() => navigate("/reaction-time")}
                >
                  Start test
                </button>
              </article>

              <article className="test-card">
                <h2>Sequence Memory</h2>

                <p>Remember and repeat a sequence.</p>

                <button
                  onClick={() => navigate("/sequence-memory")}
                >
                  Open test
                </button>
              </article>
            </section>
          </>
        )}

        {page === "/reaction-time" && (
          <section className="test-page">
            <ReactionTimeTest />
          </section>
        )}

        {page === "/sequence-memory" && (
          <section className="test-page">
            <h1>Sequence Memory</h1>
            <p>This test is not available yet.</p>

            <button onClick={() => navigate("/")}>
              Back to home
            </button>
          </section>
        )}

        {!["/", "/reaction-time", "/sequence-memory"].includes(page) && (
          <section className="test-page">
            <h1>Page not found</h1>
            <button onClick={() => navigate("/")}>
              Back to home
            </button>
          </section>
        )}
      </main>
    </>
  );
}
