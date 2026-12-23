import { useEffect } from 'react';

interface Props {
  message: string;
  onDismiss: () => void;
  autoDismissMs?: number;
}

export function GentleCelebration({ message, onDismiss, autoDismissMs = 2400 }: Props) {
  useEffect(() => {
    const id = window.setTimeout(onDismiss, autoDismissMs);
    return () => clearTimeout(id);
  }, [autoDismissMs, onDismiss]);

  return (
    <div className="gentle-celebration" role="status">
      <p>{message}</p>
      <button type="button" className="btn btn-soft btn-skip" onClick={onDismiss}>
        OK
      </button>
    </div>
  );
}