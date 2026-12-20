
export default function GameCell({
  isTarget,
  position,
  label,
  onClick,
  targetColor = "green",
}) {
  const cellClass = isTarget
    ? targetColor === "blue"
      ? "target-cell target-blue border-cyan"
      : "target-cell border-pulse"
    : "game-cell border-edge";

  const className =
    "grid aspect-square place-items-center rounded-[18%] border " +
    cellClass;

  const markColor =
    targetColor === "blue" ? "#174b75" : "#155c51";

  const targetMark = (
    <span
      aria-hidden="true"
      className="grid size-[52%] place-items-center rounded-full border-2"
      style={{ borderColor: markColor }}
    >
      <span
        className="grid size-[74%] place-items-center rounded-full border"
        style={{ borderColor: markColor }}
      >
        <span
          className="size-[30%] rounded-full"
          style={{ backgroundColor: markColor }}
        />
      </span>
    </span>
  );

  function handleKeyDown(event) {
    if (
      event.repeat &&
      (event.code === "Enter" || event.code === "Space")
    ) {
      event.preventDefault();
    }
  }

  if (onClick) {
    return (
      <button
        type="button"
        className={
          className +
          " cursor-pointer touch-manipulation hover:brightness-105 active:brightness-95"
        }
        style={position}
        aria-label={label}
        onClick={onClick}
        onKeyDown={handleKeyDown}
        autoFocus
      >
        {targetMark}
      </button>
    );
  }

  return (
    <div className={className} style={position}>
      {isTarget && targetMark}
    </div>
  );
}
