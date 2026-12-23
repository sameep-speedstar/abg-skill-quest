interface Props {
  title: string;
  steps: string[];
}

export function GameHowToPlay({ title, steps }: Props) {
  return (
    <details className="how-to-play details-calm">
      <summary>{title}</summary>
      <ol className="how-to-list">
        {steps.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
    </details>
  );
}