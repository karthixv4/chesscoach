const board = [
  ["♜", "", "♚"],
  ["", "♞", ""],
  ["♟", "", "♝"],
];

const sizes = {
  sm: "h-14 w-14 text-base",
  md: "h-[4.5rem] w-[4.5rem] text-xl",
  lg: "h-20 w-20 text-2xl",
};

export default function ChessLoadingIndicator({
  label = "Loading...",
  size = "md",
  className = "",
}) {
  return (
    <div role="status" aria-live="polite" className={`flex flex-col items-center gap-3 text-slate-400 ${className}`}>
      <div
        aria-hidden="true"
        className={`grid grid-cols-3 overflow-hidden rounded-xl border border-emerald-300/20 shadow-lg shadow-emerald-950/30 ring-1 ring-white/5 ${sizes[size] || sizes.md}`}
      >
        {board.flatMap((row, rowIndex) =>
          row.map((piece, colIndex) => {
            const isLight = (rowIndex + colIndex) % 2 === 0;
            const delay = (rowIndex * 3 + colIndex) * 110;
            return (
              <div
                key={`${rowIndex}-${colIndex}`}
                className={`flex items-center justify-center leading-none ${isLight ? "bg-slate-300/90 text-slate-800" : "bg-slate-700 text-emerald-100"}`}
              >
                {piece && (
                  <span
                    className="chess-loading-piece"
                    style={{ animationDelay: `${delay}ms` }}
                  >
                    {piece}
                  </span>
                )}
              </div>
            );
          }),
        )}
      </div>
      <span className="text-sm font-medium tracking-wide">{label}</span>
    </div>
  );
}
