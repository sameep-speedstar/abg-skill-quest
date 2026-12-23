interface Props {
  hook: string;
}

/** 1–2 sentence story hook — visible on first puzzle screen */
export function GameOpeningHook({ hook }: Props) {
  return (
    <p className="game-opening-hook" role="doc-subtitle">
      {hook}
    </p>
  );
}