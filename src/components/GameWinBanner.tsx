interface Props {
  message: string;
  stickerLine?: string;
}

export function GameWinBanner({ message, stickerLine }: Props) {
  return (
    <div className="win-block">
      <p className="win-banner calm-win">{message}</p>
      {stickerLine && <p className="sticker-line">{stickerLine}</p>}
    </div>
  );
}