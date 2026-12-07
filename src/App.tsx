import ReactionTimeTest from "./tests/reaction/ReactionTimeTest";
import SequenceMemory from "./tests/SequenceMemory";

export default function App() {
  const pages: Record<string, string> = {
    "/reaction-time": "Reaction Time",
    "/sequence-memory": "Sequence Memory",
  };
  const pageTitle = pages[window.location.pathname];

  if (pageTitle) {
    return (
      <main>
        <h1>{pageTitle}</h1>
        {window.location.pathname === "/reaction-time" ? (
          <ReactionTimeTest />
        ) : (
          <SequenceMemory />
        )}
        <button onClick={() => window.location.assign("/")}>Home</button>
      </main>
    );
  }

  return (
    <main>
      <h1>Human Benchmark</h1>
      <button onClick={() => window.location.assign("/reaction-time")}>
        Reaction Time
      </button>
      <br />
      <button onClick={() => window.location.assign("/sequence-memory")}>
        Sequence Memory
      </button>
    </main>
  );
}
