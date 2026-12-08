import ReactionTimeTest from "./tests/reaction/ReactionTimeTest";
export default function App() {
  const pages: Record<string, { title: string; description: string }> = {
    "/reaction-time": {
      title: "Reaction Time",
      description: "Reaction test page.",
    },
    "/sequence-memory": {
      title: "Sequence Memory",
      description: "Sequence memory page.",
    },
  };
  const page = pages[window.location.pathname];

  if (page) {
    return (
      <main>
        <h1>{page.title}</h1>
        {window.location.pathname === "/reaction-time" ? (
          <ReactionTimeTest />
        ) : (
          <p>{page.description}</p>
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
