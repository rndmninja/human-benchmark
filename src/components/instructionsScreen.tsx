import "./InstructionsScreen.css";

type InstructionsScreenProps = {
  title: string;
  instructions: readonly string[];
  onStart: () => void;
  onExit: () => void;
};

export default function InstructionsScreen({
  title,
  instructions,
  onStart,
  onExit,
}: InstructionsScreenProps) {
  return (
    <section
      className="instructions-screen"
      aria-label={`${title} instructions`}
    >
      <div className="instructions-content">
        <h1>{title}</h1>

        <h2>How to play</h2>

        <ol className="instructions-list">
          {instructions.map((instruction, index) => (
            <li key={index}>{instruction}</li>
          ))}
        </ol>
      </div>

      <div className="instructions-actions">
        <button
          type="button"
          className="instructions-start"
          onClick={onStart}
        >
          Start test
        </button>

        <button
          type="button"
          className="instructions-exit"
          onClick={onExit}
        >
          Back to home
        </button>
      </div>
    </section>
  );
}
