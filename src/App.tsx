import ReactionTimeTest from "./tests/reaction/ReactionTimeTest";
export default function App() {
  return (
    <main>
      <h1>Human Benchmark</h1>

      <ul>
        <button>Reaction Time</button>
        <br></br>
        <button>Sequence Memory</button>
      </ul>
      <ReactionTimeTest />
    </main>
  );
}
