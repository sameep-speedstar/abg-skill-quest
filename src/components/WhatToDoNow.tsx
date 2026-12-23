interface Props {
  children: string;
}

export function WhatToDoNow({ children }: Props) {
  return (
    <p className="repair-what what-to-do-now">
      <span className="repair-what-label">What to do now:</span> {children}
    </p>
  );
}