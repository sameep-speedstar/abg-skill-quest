interface Props {
  children: string;
}

export function StoryScene({ children }: Props) {
  if (!children) return null;
  return (
    <div className="story-scene" role="region" aria-label="Story scene">
      <p>{children}</p>
    </div>
  );
}